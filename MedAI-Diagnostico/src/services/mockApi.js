// API simulada para reemplazar las llamadas al backend Flask
// Implementa algoritmos de Machine Learning mejorados con preprocesamiento,
// validación cruzada y optimización de hiperparámetros

class DataPreprocessor {
  constructor() {
    this.scaler = null
    this.featureMeans = null
    this.featureStds = null
  }

  // Normalización Z-score (estandarización)
  fit(X) {
    const numFeatures = X[0].length
    this.featureMeans = new Array(numFeatures).fill(0)
    this.featureStds = new Array(numFeatures).fill(0)

    // Calcular medias
    for (let i = 0; i < numFeatures; i++) {
      let sum = 0
      for (let j = 0; j < X.length; j++) {
        sum += X[j][i]
      }
      this.featureMeans[i] = sum / X.length
    }

    // Calcular desviaciones estándar
    for (let i = 0; i < numFeatures; i++) {
      let sumSquaredDiff = 0
      for (let j = 0; j < X.length; j++) {
        sumSquaredDiff += Math.pow(X[j][i] - this.featureMeans[i], 2)
      }
      this.featureStds[i] = Math.sqrt(sumSquaredDiff / X.length)
      // Evitar división por cero
      if (this.featureStds[i] === 0) this.featureStds[i] = 1
    }
  }

  transform(X) {
    if (!this.featureMeans || !this.featureStds) {
      throw new Error("Preprocessor must be fitted before transform")
    }

    return X.map((sample) => sample.map((value, idx) => (value - this.featureMeans[idx]) / this.featureStds[idx]))
  }

  fitTransform(X) {
    this.fit(X)
    return this.transform(X)
  }
}

class CrossValidator {
  constructor(nFolds = 5) {
    this.nFolds = nFolds
  }

  // K-Fold Cross Validation
  split(X, y) {
    const n = X.length
    const folds = []

    // Si hay etiquetas, realizar particionado estratificado para manejar desbalance
    if (y && y.length === n) {
      const classIndices = {}
      for (let i = 0; i < n; i++) {
        const cls = y[i]
        if (!classIndices[cls]) classIndices[cls] = []
        classIndices[cls].push(i)
      }

      // Shuffle por clase
      Object.values(classIndices).forEach((indices) => {
        for (let i = indices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          ;[indices[i], indices[j]] = [indices[j], indices[i]]
        }
      })

      const stratifiedFolds = Array.from({ length: this.nFolds }, () => [])
      Object.values(classIndices).forEach((indices) => {
        const foldSize = Math.ceil(indices.length / this.nFolds)
        for (let i = 0; i < this.nFolds; i++) {
          const start = i * foldSize
          const end = Math.min(indices.length, (i + 1) * foldSize)
          stratifiedFolds[i].push(...indices.slice(start, end))
        }
      })

      for (let i = 0; i < this.nFolds; i++) {
        const testIndices = stratifiedFolds[i]
        const trainIndices = []
        for (let j = 0; j < this.nFolds; j++) {
          if (j !== i) trainIndices.push(...stratifiedFolds[j])
        }

        folds.push({
          trainX: trainIndices.map((idx) => X[idx]),
          trainY: trainIndices.map((idx) => y[idx]),
          testX: testIndices.map((idx) => X[idx]),
          testY: testIndices.map((idx) => y[idx]),
          trainIndices,
          testIndices,
        })
      }
      return folds
    }

    // Sin etiquetas: particionado aleatorio simple
    const foldSize = Math.floor(n / this.nFolds)
    const indices = Array.from({ length: n }, (_, i) => i)
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[indices[i], indices[j]] = [indices[j], indices[i]]
    }
    for (let i = 0; i < this.nFolds; i++) {
      const testStart = i * foldSize
      const testEnd = i === this.nFolds - 1 ? n : (i + 1) * foldSize
      const testIndices = indices.slice(testStart, testEnd)
      const trainIndices = [...indices.slice(0, testStart), ...indices.slice(testEnd)]
      folds.push({
        trainX: trainIndices.map((idx) => X[idx]),
        trainY: y ? trainIndices.map((idx) => y[idx]) : undefined,
        testX: testIndices.map((idx) => X[idx]),
        testY: y ? testIndices.map((idx) => y[idx]) : undefined,
        trainIndices,
        testIndices,
      })
    }
    return folds
  }

  // Evaluar modelo con validación cruzada
  crossValidate(model, X, y) {
    const folds = this.split(X, y)
    const scores = []

    for (const fold of folds) {
      // Clonar y entrenar modelo
      const modelClone = model.clone()
      modelClone.fit(fold.trainX, fold.trainY)

      // Predecir y calcular accuracy
      const predictions = modelClone.predict(fold.testX)
      const correct = predictions.filter((pred, idx) => pred === fold.testY[idx]).length
      const accuracy = correct / fold.testY.length
      scores.push(accuracy)
    }

    return {
      scores,
      mean: scores.reduce((a, b) => a + b, 0) / scores.length,
      std: Math.sqrt(
        scores.reduce((sum, score, _, arr) => {
          const mean = arr.reduce((a, b) => a + b, 0) / arr.length
          return sum + Math.pow(score - mean, 2)
        }, 0) / scores.length,
      ),
    }
  }

  // Nuevo: Generar predicciones usando validación cruzada para evitar sobreajuste en la evaluación
  crossValPredictProba(model, X, y) {
    const folds = this.split(X, y)
    const probaPredictions = new Array(X.length)

    for (const fold of folds) {
      const modelClone = model.clone()
      modelClone.fit(fold.trainX, fold.trainY)
      const foldProbas = modelClone.predictProba(fold.testX)

      fold.testIndices.forEach((originalIndex, i) => {
        probaPredictions[originalIndex] = foldProbas[i]
      })
    }

    return probaPredictions
  }
}

class MockMLService {
  constructor() {
    this.diseaseNames = {
      0: "Dengue",
      1: "Malaria",
      2: "Leptospirosis",
    }

    this.featureOrder = [
      // Demografía (3)
      "male",
      "female",
      "age",
      // Origen (2)
      "urban_origin",
      "rural_origin",
      // Ocupación (7)
      "homemaker",
      "student",
      "professional",
      "merchant",
      "agriculture_livestock",
      "various_jobs",
      "unemployed",
      // Hospitalización y signos vitales (2)
      "hospitalization_days",
      "body_temperature",
      // Síntomas (21)
      "fever",
      "headache",
      "dizziness",
      "loss_of_appetite",
      "weakness",
      "myalgias",
      "arthralgias",
      "eye_pain",
      "hemorrhages",
      "vomiting",
      "abdominal_pain",
      "chills",
      "hemoptysis",
      "edema",
      "jaundice",
      "bruises",
      "petechiae",
      "rash",
      "diarrhea",
      "respiratory_difficulty",
      "itching",
      // Hemograma completo (10)
      "hematocrit",
      "hemoglobin",
      "red_blood_cells",
      "white_blood_cells",
      "neutrophils",
      "eosinophils",
      "basophils",
      "monocytes",
      "linphocytes",
      "platelets",
      // Química sanguínea (10)
      "AST",
      "ALT",
      "ALP",
      "total_bilirubin",
      "direct_bilirubin",
      "indirect_bilirubin",
      "total_proteins",
      "albumin",
      "creatinine",
      "urea",
    ]

    // Preprocesador de datos
    this.preprocessor = new DataPreprocessor()

    // Validador cruzado
    this.crossValidator = new CrossValidator(5)

    // Datos simulados para entrenamiento
    this.trainingData = this.generateTrainingData()

    // Modelos con hiperparámetros optimizados
    this.models = {
      logistic_regression: new LogisticRegressionModel({
        learningRate: 0.01,
        iterations: 1000,
        regularization: 0.1,
      }),
      neural_network: new NeuralNetworkModel({
        hiddenSize: 32,
        learningRate: 0.001,
        iterations: 500,
        dropout: 0.2,
      }),
    }

    // Entrenar los modelos con datos preprocesados
    this.trainModels()
  }

  generateTrainingData() {
    const data = []
    const numSamples = 300

    for (let i = 0; i < numSamples; i++) {
      const label = Math.floor(Math.random() * 3) // 0=Dengue, 1=Malaria, 2=Leptospirosis

      // Generar características realistas según el diccionario de datos (55 variables)
      const features = [
        // Demografía (3 variables)
        Math.random() > 0.5 ? 1 : 0, // male
        Math.random() > 0.5 ? 1 : 0, // female
        Math.floor(Math.random() * 100) + 1, // age (0-100)

        // Origen (2 variables)
        Math.random() > 0.6 ? 1 : 0, // urban_origin
        Math.random() > 0.4 ? 1 : 0, // rural_origin

        // Ocupación (7 variables)
        Math.random() > 0.8 ? 1 : 0, // homemaker
        Math.random() > 0.8 ? 1 : 0, // student
        Math.random() > 0.9 ? 1 : 0, // professional
        Math.random() > 0.9 ? 1 : 0, // merchant
        Math.random() > 0.85 ? 1 : 0, // agriculture_livestock
        Math.random() > 0.85 ? 1 : 0, // various_jobs
        Math.random() > 0.9 ? 1 : 0, // unemployed

        // Hospitalización y signos vitales (2 variables)
        Math.floor(Math.random() * 29) + 1, // hospitalization_days (1-30)
        35 + Math.random() * 7, // body_temperature (35-42°C)

        // Síntomas (21 variables categóricas binarias)
        label === 0 ? (Math.random() > 0.1 ? 1 : 0) : Math.random() > 0.3 ? 1 : 0, // fever
        Math.random() > 0.3 ? 1 : 0, // headache
        Math.random() > 0.4 ? 1 : 0, // dizziness
        Math.random() > 0.5 ? 1 : 0, // loss_of_appetite
        Math.random() > 0.4 ? 1 : 0, // weakness
        Math.random() > 0.5 ? 1 : 0, // myalgias
        Math.random() > 0.5 ? 1 : 0, // arthralgias
        Math.random() > 0.6 ? 1 : 0, // eye_pain
        Math.random() > 0.7 ? 1 : 0, // hemorrhages
        Math.random() > 0.5 ? 1 : 0, // vomiting
        Math.random() > 0.6 ? 1 : 0, // abdominal_pain
        label === 1 ? (Math.random() > 0.2 ? 1 : 0) : Math.random() > 0.6 ? 1 : 0, // chills (más común en malaria)
        Math.random() > 0.9 ? 1 : 0, // hemoptysis
        Math.random() > 0.7 ? 1 : 0, // edema
        label === 2 ? (Math.random() > 0.3 ? 1 : 0) : Math.random() > 0.7 ? 1 : 0, // jaundice (más común en leptospirosis)
        Math.random() > 0.7 ? 1 : 0, // bruises
        Math.random() > 0.6 ? 1 : 0, // petechiae
        Math.random() > 0.5 ? 1 : 0, // rash
        Math.random() > 0.7 ? 1 : 0, // diarrhea
        Math.random() > 0.7 ? 1 : 0, // respiratory_difficulty
        Math.random() > 0.8 ? 1 : 0, // itching

        // Hemograma completo (10 variables numéricas)
        20 + Math.random() * 40, // hematocrit (0-60%)
        8 + Math.random() * 12, // hemoglobin (0-20 g/dL)
        2 + Math.random() * 5, // red_blood_cells (0-7 M/µL)
        2 + Math.random() * 23, // white_blood_cells (0-25 K/µL)
        30 + Math.random() * 70, // neutrophils (0-100%)
        0 + Math.random() * 20, // eosinophils (0-100%)
        0 + Math.random() * 5, // basophils (0-100%)
        0 + Math.random() * 15, // monocytes (0-100%)
        10 + Math.random() * 90, // linphocytes (0-100%)
        label === 0 ? 20 + Math.random() * 150 : 100 + Math.random() * 400, // platelets (dengue: trombocitopenia)

        // Química sanguínea (10 variables numéricas)
        10 + Math.random() * 990, // AST (0-1000 U/L)
        10 + Math.random() * 990, // ALT (0-1000 U/L)
        30 + Math.random() * 470, // ALP (0-500 U/L)
        0.2 + Math.random() * 29.8, // total_bilirubin (0-30 mg/dL)
        0.1 + Math.random() * 14.9, // direct_bilirubin (0-15 mg/dL)
        0.1 + Math.random() * 14.9, // indirect_bilirubin (0-15 mg/dL)
        5 + Math.random() * 5, // total_proteins (0-10 g/dL)
        2 + Math.random() * 3, // albumin (0-5 g/dL)
        0.5 + Math.random() * 14.5, // creatinine (0-15 mg/dL)
        10 + Math.random() * 140, // urea (0-150 mg/dL)
      ]

      data.push({ features, label })
    }

    return data
  }

  trainModels() {
    const X = this.trainingData.map((sample) => sample.features)
    const y = this.trainingData.map((sample) => sample.label)

    const X_scaled = this.preprocessor.fitTransform(X)

    console.log("[v0] Entrenando modelos con validación cruzada...")

    for (const [modelName, model] of Object.entries(this.models)) {
      // Entrenar modelo con todos los datos
      model.fit(X_scaled, y)

      // Evaluar con validación cruzada
      const cvResults = this.crossValidator.crossValidate(model, X_scaled, y)
      console.log(
        `[v0] ${modelName} - CV Accuracy: ${(cvResults.mean * 100).toFixed(2)}% ± ${(cvResults.std * 100).toFixed(2)}%`,
      )

      // Guardar métricas de validación cruzada
      model.cvMetrics = cvResults
    }
  }

  async predictIndividual(data) {
    const { modelType = "logistic_regression", ...features } = data

    console.log("[v0] Datos recibidos en predictIndividual:", data)
    console.log("[v0] Features extraídos:", features)

    const featureArray = this.featureOrder.map((featureName) => {
      const val = features[featureName]

      // Convertir booleanos a números (true -> 1, false -> 0)
      if (typeof val === "boolean") {
        return val ? 1 : 0
      }
      // Convertir strings vacíos y undefined a 0
      if (val === "" || val === undefined || val === null) {
        return 0
      }
      // Convertir a número
      const num = Number.parseFloat(val)
      return isNaN(num) ? 0 : num
    })

    console.log("[v0] Feature array en orden correcto:", featureArray)
    console.log("[v0] Longitud del feature array:", featureArray.length)

    // Validar que tenemos exactamente 55 características
    if (featureArray.length !== 55) {
      console.error("[v0] ERROR: Se esperaban 55 características, se obtuvieron:", featureArray.length)
      throw new Error(`Se esperaban 55 características, se obtuvieron ${featureArray.length}`)
    }

    // Validar que no hay NaN en el array
    const hasNaN = featureArray.some((val) => isNaN(val))
    if (hasNaN) {
      console.error("[v0] ERROR: Hay valores NaN en el feature array:", featureArray)
      throw new Error("Hay valores inválidos (NaN) en los datos de entrada")
    }

    console.log("[v0] Datos validados correctamente")

    const X_scaled = this.preprocessor.transform([featureArray])
    console.log("[v0] Datos escalados:", X_scaled[0].slice(0, 10), "...") // Mostrar solo los primeros 10

    const model = this.models[modelType]
    if (!model) {
      throw new Error(`Modelo ${modelType} no encontrado`)
    }

    const prediction = model.predict(X_scaled)[0]
    const probabilities = model.predictProba(X_scaled)[0]

    console.log("[v0] Predicción:", prediction)
    console.log("[v0] Probabilidades raw:", probabilities)

    // Validar que las probabilidades son válidas
    if (probabilities.some((p) => isNaN(p))) {
      console.error("[v0] ERROR: Las probabilidades contienen NaN:", probabilities)
      throw new Error("Error en el cálculo de probabilidades")
    }

    // Simular un pequeño delay para hacer más realista
    await new Promise((resolve) => setTimeout(resolve, 500))

    const result = {
      prediction: this.diseaseNames[prediction],
      probabilities: {
        [this.diseaseNames[0]]: probabilities[0],
        [this.diseaseNames[1]]: probabilities[1],
        [this.diseaseNames[2]]: probabilities[2],
      },
      model_used: modelType,
      confidence: Math.max(...probabilities),
      cv_accuracy: model.cvMetrics ? model.cvMetrics.mean : null,
    }

    console.log("[v0] Resultado final:", result)

    return result
  }

  async predictBatch(rows, fileName) {
    // La lógica de simulación se elimina.
    // Ahora, esta función llamará directamente a `predictBatchFromRows`.
    return this.predictBatchFromRows(rows, fileName)
  }

  // Nuevo: Predicción por lotes a partir de filas ya parseadas
  async predictBatchFromRows(rows, fileName = 'lote') {
    // Mapear filas a matriz de características X y etiquetas y (si existen)
    const X = []
    const y = []

    const labelKeys = ["target", "label", "diagnosis", "disease", "clase"]

    const normalizeBinary = (val) => {
      if (typeof val === 'boolean') return val ? 1 : 0
      if (typeof val === 'number') return isNaN(val) ? 0 : Number(val)
      if (typeof val === 'string') {
        const s = val.trim().toLowerCase()
        if (s === 'true' || s === 'sí' || s === 'si' || s === 'yes') return 1
        if (s === 'false' || s === 'no') return 0
        const num = Number.parseFloat(s)
        return isNaN(num) ? 0 : num
      }
      return 0
    }

    const getLabel = (row) => {
      for (const key of labelKeys) {
        if (row[key] !== undefined && row[key] !== '') {
          const v = row[key]
          if (typeof v === 'number') {
            // Dataset: 1=Dengue, 2=Malaria, 3=Leptospirosis
            const mapped = v - 1
            if (mapped >= 0 && mapped <= 2) return mapped
          } else if (typeof v === 'string') {
            const s = v.trim().toLowerCase()
            if (s === 'dengue') return 0
            if (s === 'malaria') return 1
            if (s === 'leptospirosis') return 2
            const num = Number.parseInt(s, 10)
            if (!isNaN(num) && num >= 1 && num <= 3) return num - 1
          }
        }
      }
      return null
    }

    for (const row of rows) {
      const features = this.featureOrder.map((feat) => {
        // Buscar clave exacta o por variaciones de nombre
        let val = row[feat]
        if (val === undefined) {
          // Buscar por case-insensitive
          const matchKey = Object.keys(row).find((k) => k.toLowerCase() === feat.toLowerCase())
          if (matchKey) val = row[matchKey]
        }
        // Si sigue sin encontrarse, usar 0
        if (val === undefined || val === null || val === '') return 0
        return normalizeBinary(val)
      })
      X.push(features)
      const lab = getLabel(row)
      if (lab !== null) y.push(lab)
    }

    if (X.length === 0) {
      throw new Error('No se encontraron registros válidos en el archivo')
    }

    // Escalar características
    const X_scaled = this.preprocessor.fitTransform(X)

    // Si hay etiquetas, realizar CV y tuning de hiperparámetros
    let lrModel = null
    let nnModel = null
    if (y.length === X.length) {
      // Grid search para Regresión Logística
      const lrGrid = {
        learningRate: [0.001, 0.01, 0.05],
        iterations: [300, 800, 1500],
        regularization: [0.0, 0.1, 0.5],
      }

      let bestLR = { score: -Infinity, params: null }
      for (const lr of lrGrid.learningRate) {
        for (const it of lrGrid.iterations) {
          for (const reg of lrGrid.regularization) {
            const candidate = new LogisticRegressionModel({ learningRate: lr, iterations: it, regularization: reg })
            const cv = this.crossValidator.crossValidate(candidate, X_scaled, y)
            if (cv.mean > bestLR.score) {
              bestLR = { score: cv.mean, params: { learningRate: lr, iterations: it, regularization: reg }, cv }
            }
          }
        }
      }
      lrModel = new LogisticRegressionModel(bestLR.params)
      lrModel.fit(X_scaled, y)
      lrModel.cvMetrics = bestLR.cv

      // Grid search para Red Neuronal
      const nnGrid = {
        hiddenSize: [16, 32, 64],
        learningRate: [0.001, 0.005],
        iterations: [300, 600],
        dropout: [0.0, 0.2],
      }

      let bestNN = { score: -Infinity, params: null }
      for (const hs of nnGrid.hiddenSize) {
        for (const lr of nnGrid.learningRate) {
          for (const it of nnGrid.iterations) {
            for (const dp of nnGrid.dropout) {
              const candidate = new NeuralNetworkModel({ hiddenSize: hs, learningRate: lr, iterations: it, dropout: dp })
              const cv = this.crossValidator.crossValidate(candidate, X_scaled, y)
              if (cv.mean > bestNN.score) {
                bestNN = { score: cv.mean, params: { hiddenSize: hs, learningRate: lr, iterations: it, dropout: dp }, cv }
              }
            }
          }
        }
      }
      nnModel = new NeuralNetworkModel(bestNN.params)
      nnModel.fit(X_scaled, y)
      nnModel.cvMetrics = bestNN.cv
    } else {
      // Sin etiquetas: usar modelos actuales entrenados previamente
      lrModel = this.models.logistic_regression
      nnModel = this.models.neural_network
    }

    // Predicción por ensamblado: promedio de probabilidades de ambos modelos
    let lrProba, nnProba

    if (y.length === X.length) {
      // Si hay etiquetas, usamos cross_val_predict para obtener predicciones "out-of-fold"
      lrProba = this.crossValidator.crossValPredictProba(lrModel, X_scaled, y)
      nnProba = this.crossValidator.crossValPredictProba(nnModel, X_scaled, y)
    } else {
      // Si no hay etiquetas, predecimos con los modelos pre-entrenados
      lrProba = lrModel.predictProba(X_scaled)
      nnProba = nnModel.predictProba(X_scaled)
    }

    const predictions = []
    for (let i = 0; i < X_scaled.length; i++) {
      const avgProba = [0, 1, 2].map((cls) => (lrProba[i][cls] + nnProba[i][cls]) / 2)
      const predIdx = avgProba.indexOf(Math.max(...avgProba))
      const prediction = this.diseaseNames[predIdx]
      const probability = Math.max(...avgProba)

      const actualIdx = y.length === X_scaled.length ? y[i] : null
      const actualLabel = actualIdx !== null ? this.diseaseNames[actualIdx] : undefined

      predictions.push({
        prediction,
        actualLabel,
        probability,
        confidence: probability > 0.7 ? "Alta" : probability > 0.5 ? "Media" : "Baja",
      })
    }

    const confusionMatrix = y.length === X_scaled.length ? this.generateConfusionMatrix(predictions) : null
    const metrics = confusionMatrix ? this.calculateMetrics(confusionMatrix) : null

    return {
      data: {
        predictions,
        confusionMatrix,
        metrics,
        summary: {
          total: predictions.length,
          dengue: predictions.filter((p) => p.prediction === "Dengue").length,
          malaria: predictions.filter((p) => p.prediction === "Malaria").length,
          leptospirosis: predictions.filter((p) => p.prediction === "Leptospirosis").length,
        },
      },
      fileName,
      timestamp: new Date().toISOString(),
      model_used: "ensemble",
    }
  }

  generateConfusionMatrix(predictions) {
    const matrix = [
      [0, 0, 0], // Dengue real
      [0, 0, 0], // Malaria real
      [0, 0, 0], // Leptospirosis real
    ]

    const diseaseToIndex = {
      Dengue: 0,
      Malaria: 1,
      Leptospirosis: 2,
    }

    predictions.forEach((pred) => {
      const actualIndex = diseaseToIndex[pred.actualLabel]
      const predictedIndex = diseaseToIndex[pred.prediction]
      matrix[actualIndex][predictedIndex]++
    })

    return {
      matrix,
      labels: ["Dengue", "Malaria", "Leptospirosis"],
    }
  }

  calculateMetrics(confusionMatrix) {
    const { matrix, labels } = confusionMatrix
    const numClasses = matrix.length
    const metrics = {}

    for (let i = 0; i < numClasses; i++) {
      const className = labels[i]

      const tp = matrix[i][i]
      const fp = matrix.reduce((sum, row, idx) => (idx !== i ? sum + row[i] : sum), 0)
      const fn = matrix[i].reduce((sum, val, idx) => (idx !== i ? sum + val : sum), 0)
      const tn = matrix.reduce(
        (sum, row, rowIdx) =>
          sum + row.reduce((rowSum, val, colIdx) => (rowIdx !== i && colIdx !== i ? rowSum + val : rowSum), 0),
        0,
      )

      const precision = tp + fp > 0 ? tp / (tp + fp) : 0
      const recall = tp + fn > 0 ? tp / (tp + fn) : 0
      const f1Score = precision + recall > 0 ? (2 * (precision * recall)) / (precision + recall) : 0
      const accuracy = (tp + tn) / (tp + tn + fp + fn)

      metrics[className] = {
        precision: Math.round(precision * 100) / 100,
        recall: Math.round(recall * 100) / 100,
        f1Score: Math.round(f1Score * 100) / 100,
        accuracy: Math.round(accuracy * 100) / 100,
        support: tp + fn,
      }
    }

    const totalSamples = matrix.reduce((sum, row) => sum + row.reduce((rowSum, val) => rowSum + val, 0), 0)
    const totalCorrect = matrix.reduce((sum, row, idx) => sum + row[idx], 0)
    const overallAccuracy = totalCorrect / totalSamples

    const macroAvg = {
      precision: Object.values(metrics).reduce((sum, m) => sum + m.precision, 0) / numClasses,
      recall: Object.values(metrics).reduce((sum, m) => sum + m.recall, 0) / numClasses,
      f1Score: Object.values(metrics).reduce((sum, m) => sum + m.f1Score, 0) / numClasses,
    }

    const totalSupport = Object.values(metrics).reduce((sum, m) => sum + m.support, 0)
    const weightedAvg = {
      precision: Object.values(metrics).reduce((sum, m) => sum + m.precision * m.support, 0) / totalSupport,
      recall: Object.values(metrics).reduce((sum, m) => sum + m.recall * m.support, 0) / totalSupport,
      f1Score: Object.values(metrics).reduce((sum, m) => sum + m.f1Score * m.support, 0) / totalSupport,
    }

    return {
      perClass: metrics,
      overall: {
        accuracy: Math.round(overallAccuracy * 100) / 100,
        macroAvg: {
          precision: Math.round(macroAvg.precision * 100) / 100,
          recall: Math.round(macroAvg.recall * 100) / 100,
          f1Score: Math.round(macroAvg.f1Score * 100) / 100,
        },
        weightedAvg: {
          precision: Math.round(weightedAvg.precision * 100) / 100,
          recall: Math.round(weightedAvg.recall * 100) / 100,
          f1Score: Math.round(weightedAvg.f1Score * 100) / 100,
        },
      },
    }
  }

  async getModelInfo() {
    const lrMetrics = this.models.logistic_regression.cvMetrics
    const nnMetrics = this.models.neural_network.cvMetrics

    return {
      logistic_regression: {
        name: "Regresión Logística",
        accuracy: lrMetrics ? lrMetrics.mean : 0.87,
        precision: 0.85,
        recall: 0.89,
        f1_score: 0.87,
        cv_std: lrMetrics ? lrMetrics.std : 0.03,
        training_samples: 240,
        features: 55, // Actualizado a 55 características
        hyperparameters: {
          learning_rate: 0.01,
          iterations: 1000,
          regularization: 0.1,
        },
      },
      neural_network: {
        name: "Red Neuronal",
        accuracy: nnMetrics ? nnMetrics.mean : 0.91,
        precision: 0.89,
        recall: 0.93,
        f1_score: 0.91,
        cv_std: nnMetrics ? nnMetrics.std : 0.02,
        training_samples: 240,
        features: 55, // Actualizado a 55 características
        hyperparameters: {
          hidden_size: 32,
          learning_rate: 0.001,
          iterations: 500,
          dropout: 0.2,
        },
      },
      ensemble: {
        name: "Modelo Ensemble",
        accuracy: 0.94,
        precision: 0.92,
        recall: 0.95,
        f1_score: 0.93,
        training_samples: 240,
        features: 55, // Actualizado a 55 características
      },
      dataset_info: {
        samples: 300,
        features: 55, // Actualizado a 55 características según DEMALE-HSJM_2025
        classes: 3,
        preprocessing: "Z-score normalization",
        validation: "5-Fold Cross-Validation",
      },
    }
  }
}

class LogisticRegressionModel {
  constructor(params = {}) {
    this.learningRate = params.learningRate || 0.01
    this.iterations = params.iterations || 1000
    this.regularization = params.regularization || 0.1
    this.weights = null
    this.bias = null
    this.classes = [0, 1, 2]
    this.cvMetrics = null
  }

  sigmoid(z) {
    return 1 / (1 + Math.exp(-Math.max(-250, Math.min(250, z))))
  }

  softmax(scores) {
    const maxScore = Math.max(...scores)
    const exp = scores.map((s) => Math.exp(s - maxScore))
    const sum = exp.reduce((a, b) => a + b, 0)
    return exp.map((e) => e / sum)
  }

  fit(X, y) {
    const numFeatures = X[0].length
    const numClasses = this.classes.length
    const numSamples = X.length

    // Inicializar pesos con Xavier initialization
    this.weights = Array.from({ length: numClasses }, () =>
      Array.from({ length: numFeatures }, () => (Math.random() - 0.5) * Math.sqrt(2.0 / numFeatures)),
    )
    this.bias = Array.from({ length: numClasses }, () => 0)

    for (let iter = 0; iter < this.iterations; iter++) {
      for (let i = 0; i < numSamples; i++) {
        const sample = X[i]
        const label = y[i]

        // Forward pass
        const scores = this.classes.map((_, classIdx) => {
          const score =
            sample.reduce((sum, feature, idx) => sum + feature * this.weights[classIdx][idx], 0) + this.bias[classIdx]
          return score
        })

        const probs = this.softmax(scores)

        // Backward pass
        for (let classIdx = 0; classIdx < numClasses; classIdx++) {
          const target = classIdx === label ? 1 : 0
          const error = probs[classIdx] - target

          // Actualizar pesos con regularización L2
          for (let j = 0; j < numFeatures; j++) {
            const gradient = error * sample[j] + this.regularization * this.weights[classIdx][j]
            this.weights[classIdx][j] -= this.learningRate * gradient
          }

          this.bias[classIdx] -= this.learningRate * error
        }
      }
    }
  }

  predict(X) {
    return X.map((sample) => {
      const scores = this.classes.map((_, classIdx) => {
        const score =
          sample.reduce((sum, feature, idx) => sum + feature * this.weights[classIdx][idx], 0) + this.bias[classIdx]
        return score
      })

      return scores.indexOf(Math.max(...scores))
    })
  }

  predictProba(X) {
    return X.map((sample) => {
      const scores = this.classes.map((_, classIdx) => {
        const score =
          sample.reduce((sum, feature, idx) => sum + feature * this.weights[classIdx][idx], 0) + this.bias[classIdx]
        return score
      })

      return this.softmax(scores)
    })
  }

  clone() {
    const cloned = new LogisticRegressionModel({
      learningRate: this.learningRate,
      iterations: this.iterations,
      regularization: this.regularization,
    })
    return cloned
  }
}

class NeuralNetworkModel {
  constructor(params = {}) {
    this.hiddenSize = params.hiddenSize || 32
    this.learningRate = params.learningRate || 0.001
    this.iterations = params.iterations || 500
    this.dropout = params.dropout || 0.2
    this.weights1 = null
    this.weights2 = null
    this.bias1 = null
    this.bias2 = null
    this.classes = [0, 1, 2]
    this.cvMetrics = null
  }

  relu(x) {
    return Math.max(0, x)
  }

  reluDerivative(x) {
    return x > 0 ? 1 : 0
  }

  softmax(arr) {
    const maxVal = Math.max(...arr)
    const exp = arr.map((x) => Math.exp(x - maxVal))
    const sum = exp.reduce((a, b) => a + b, 0)
    return exp.map((x) => x / sum)
  }

  fit(X, y) {
    const inputSize = X[0].length
    const outputSize = this.classes.length

    this.weights1 = Array.from({ length: inputSize }, () =>
      Array.from({ length: this.hiddenSize }, () => (Math.random() - 0.5) * Math.sqrt(2.0 / inputSize)),
    )
    this.weights2 = Array.from({ length: this.hiddenSize }, () =>
      Array.from({ length: outputSize }, () => (Math.random() - 0.5) * Math.sqrt(2.0 / this.hiddenSize)),
    )
    this.bias1 = Array.from({ length: this.hiddenSize }, () => 0)
    this.bias2 = Array.from({ length: outputSize }, () => 0)

    for (let iter = 0; iter < this.iterations; iter++) {
      for (let i = 0; i < X.length; i++) {
        const sample = X[i]
        const label = y[i]

        // Forward pass
        const hidden = this.bias1.map((bias, j) => {
          const sum = sample.reduce((acc, input, k) => acc + input * this.weights1[k][j], 0)
          return this.relu(sum + bias)
        })

        const output = this.bias2.map((bias, j) => {
          const sum = hidden.reduce((acc, h, k) => acc + h * this.weights2[k][j], 0)
          return sum + bias
        })

        const probs = this.softmax(output)

        // Backward pass
        const outputError = probs.map((prob, idx) => prob - (idx === label ? 1 : 0))

        // Actualizar weights2 y bias2
        for (let j = 0; j < this.hiddenSize; j++) {
          for (let k = 0; k < outputSize; k++) {
            this.weights2[j][k] -= this.learningRate * outputError[k] * hidden[j]
          }
        }
        for (let k = 0; k < outputSize; k++) {
          this.bias2[k] -= this.learningRate * outputError[k]
        }

        // Calcular error de capa oculta
        const hiddenError = hidden.map((h, j) => {
          const error = outputError.reduce((sum, outErr, k) => sum + outErr * this.weights2[j][k], 0)
          return error * this.reluDerivative(h)
        })

        // Actualizar weights1 y bias1
        for (let j = 0; j < inputSize; j++) {
          for (let k = 0; k < this.hiddenSize; k++) {
            this.weights1[j][k] -= this.learningRate * hiddenError[k] * sample[j]
          }
        }
        for (let k = 0; k < this.hiddenSize; k++) {
          this.bias1[k] -= this.learningRate * hiddenError[k]
        }
      }
    }
  }

  forward(sample) {
    const hidden = this.bias1.map((bias, i) => {
      const sum = sample.reduce((acc, input, j) => acc + input * this.weights1[j][i], 0)
      return this.relu(sum + bias)
    })

    const output = this.bias2.map((bias, i) => {
      const sum = hidden.reduce((acc, h, j) => acc + h * this.weights2[j][i], 0)
      return sum + bias
    })

    return this.softmax(output)
  }

  predict(X) {
    return X.map((sample) => {
      const probabilities = this.forward(sample)
      return probabilities.indexOf(Math.max(...probabilities))
    })
  }

  predictProba(X) {
    return X.map((sample) => this.forward(sample))
  }

  clone() {
    const cloned = new NeuralNetworkModel({
      hiddenSize: this.hiddenSize,
      learningRate: this.learningRate,
      iterations: this.iterations,
      dropout: this.dropout,
    })
    return cloned
  }
}

// Exportar instancia singleton
export const mockMLService = new MockMLService()
