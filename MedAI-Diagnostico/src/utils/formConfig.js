// Configuración dinámica del formulario basada en el modelo Flask
export const formConfig = {
  "Información Demográfica": {
    collapsed: false,
    priority: "essential",
    fields: [
      { name: "age", label: "Edad", type: "number", min: 0, max: 100, step: 1, required: true },
      { name: "male", label: "Masculino", type: "binary" },
      { name: "female", label: "Femenino", type: "binary" },
    ],
  },
  Origen: {
    collapsed: false,
    priority: "important",
    fields: [
      { name: "urban_origin", label: "Origen Urbano", type: "binary" },
      { name: "rural_origin", label: "Origen Rural", type: "binary" },
    ],
  },
  Ocupación: {
    collapsed: false,
    priority: "optional",
    fields: [
      { name: "homemaker", label: "Ama de Casa", type: "binary" },
      { name: "student", label: "Estudiante", type: "binary" },
      { name: "professional", label: "Profesional", type: "binary" },
      { name: "merchant", label: "Comerciante", type: "binary" },
      { name: "agriculture_livestock", label: "Agricultura/Ganadería", type: "binary" },
      { name: "various_jobs", label: "Trabajos Varios", type: "binary" },
      { name: "unemployed", label: "Desempleado", type: "binary" },
    ],
  },
  "Signos Vitales y Hospitalización": {
    collapsed: false,
    priority: "essential",
    fields: [
      {
        name: "body_temperature",
        label: "Temperatura Corporal (°C)",
        type: "number",
        min: 35,
        max: 42,
        step: 0.1,
        required: true,
      },
      { name: "hospitalization_days", label: "Días de Hospitalización", type: "number", min: 1, max: 30, step: 1 },
    ],
  },
  "Síntomas Principales": {
    collapsed: false,
    priority: "essential",
    fields: [
      { name: "fever", label: "Fiebre", type: "binary" },
      { name: "headache", label: "Cefalea", type: "binary" },
      { name: "weakness", label: "Debilidad", type: "binary" },
      { name: "myalgias", label: "Mialgias", type: "binary" },
      { name: "arthralgias", label: "Artralgias", type: "binary" },
      { name: "chills", label: "Escalofríos", type: "binary" },
    ],
  },
  "Síntomas Adicionales": {
    collapsed: true,
    priority: "optional",
    fields: [
      { name: "dizziness", label: "Mareo", type: "binary" },
      { name: "loss_of_appetite", label: "Pérdida de Apetito", type: "binary" },
      { name: "eye_pain", label: "Dolor Ocular", type: "binary" },
      { name: "vomiting", label: "Vómito", type: "binary" },
      { name: "abdominal_pain", label: "Dolor Abdominal", type: "binary" },
      { name: "diarrhea", label: "Diarrea", type: "binary" },
      { name: "respiratory_difficulty", label: "Dificultad Respiratoria", type: "binary" },
      { name: "itching", label: "Prurito", type: "binary" },
    ],
  },
  "Signos Físicos": {
    collapsed: true,
    priority: "optional",
    fields: [
      { name: "hemorrhages", label: "Hemorragias", type: "binary" },
      { name: "hemoptysis", label: "Hemoptisis", type: "binary" },
      { name: "edema", label: "Edema", type: "binary" },
      { name: "jaundice", label: "Ictericia", type: "binary" },
      { name: "bruises", label: "Hematomas", type: "binary" },
      { name: "petechiae", label: "Petequias", type: "binary" },
      { name: "rash", label: "Erupción Cutánea", type: "binary" },
    ],
  },
  "Hemograma Completo": {
    collapsed: true,
    priority: "important",
    fields: [
      { name: "hematocrit", label: "Hematocrito (%)", type: "number", min: 0, max: 60, step: 0.1 },
      { name: "hemoglobin", label: "Hemoglobina (g/dL)", type: "number", min: 0, max: 20, step: 0.1 },
      { name: "red_blood_cells", label: "Glóbulos Rojos (millones/μL)", type: "number", min: 0, max: 7, step: 0.1 },
      { name: "white_blood_cells", label: "Glóbulos Blancos (miles/μL)", type: "number", min: 0, max: 25, step: 0.1 },
      { name: "neutrophils", label: "Neutrófilos (%)", type: "number", min: 0, max: 100, step: 0.1 },
      { name: "eosinophils", label: "Eosinófilos (%)", type: "number", min: 0, max: 100, step: 0.1 },
      { name: "basophils", label: "Basófilos (%)", type: "number", min: 0, max: 100, step: 0.1 },
      { name: "monocytes", label: "Monocitos (%)", type: "number", min: 0, max: 100, step: 0.1 },
      { name: "linphocytes", label: "Linfocitos (%)", type: "number", min: 0, max: 100, step: 0.1 },
      { name: "platelets", label: "Plaquetas (miles/μL)", type: "number", min: 0, max: 500, step: 1 },
    ],
  },
  "Química Sanguínea": {
    collapsed: true,
    priority: "important",
    fields: [
      { name: "AST", label: "AST/SGOT (U/L)", type: "number", min: 0, max: 1000, step: 1 },
      { name: "ALT", label: "ALT/SGPT (U/L)", type: "number", min: 0, max: 1000, step: 1 },
      {
        name: "ALP",
        label: "Fosfatasa Alcalina (U/L)",
        type: "number",
        min: 0,
        max: 500,
        step: 1,
      },
      { name: "total_bilirubin", label: "Bilirrubina Total (mg/dL)", type: "number", min: 0, max: 30, step: 0.1 },
      { name: "direct_bilirubin", label: "Bilirrubina Directa (mg/dL)", type: "number", min: 0, max: 15, step: 0.1 },
      {
        name: "indirect_bilirubin",
        label: "Bilirrubina Indirecta (mg/dL)",
        type: "number",
        min: 0,
        max: 15,
        step: 0.1,
      },
      { name: "total_proteins", label: "Proteínas Totales (g/dL)", type: "number", min: 0, max: 10, step: 0.1 },
      { name: "albumin", label: "Albúmina (g/dL)", type: "number", min: 0, max: 5, step: 0.1 },
      { name: "creatinine", label: "Creatinina (mg/dL)", type: "number", min: 0, max: 15, step: 0.1 },
      { name: "urea", label: "Urea (mg/dL)", type: "number", min: 0, max: 150, step: 1 },
    ],
  },
}

// Mapeo de nombres técnicos a nombres legibles en español
export const fieldLabels = {
  // Demografía
  age: "Edad (años)",
  male: "Masculino",
  female: "Femenino",

  // Origen
  urban_origin: "Origen Urbano",
  rural_origin: "Origen Rural",

  // Ocupación
  homemaker: "Ama de Casa",
  student: "Estudiante",
  professional: "Profesional",
  merchant: "Comerciante",
  agriculture_livestock: "Agricultura/Ganadería",
  various_jobs: "Trabajos Varios",
  unemployed: "Desempleado",

  // Signos Vitales
  body_temperature: "Temperatura Corporal (°C)",
  hospitalization_days: "Días de Hospitalización",

  // Síntomas Principales
  fever: "Fiebre",
  headache: "Cefalea",
  weakness: "Debilidad",
  myalgias: "Mialgias",
  arthralgias: "Artralgias",
  chills: "Escalofríos",

  // Síntomas Adicionales
  dizziness: "Mareo",
  loss_of_appetite: "Pérdida de Apetito",
  eye_pain: "Dolor Ocular",
  vomiting: "Vómito",
  abdominal_pain: "Dolor Abdominal",
  diarrhea: "Diarrea",
  respiratory_difficulty: "Dificultad Respiratoria",
  itching: "Prurito",

  // Signos Físicos
  hemorrhages: "Hemorragias",
  hemoptysis: "Hemoptisis",
  edema: "Edema",
  jaundice: "Ictericia",
  bruises: "Hematomas",
  petechiae: "Petequias",
  rash: "Erupción Cutánea",

  // Hemograma Básico
  hematocrit: "Hematocrito (%)",
  hemoglobin: "Hemoglobina (g/dL)",
  white_blood_cells: "Glóbulos Blancos (×10³/μL)",
  platelets: "Plaquetas (×10³/μL)",

  // Hemograma Completo
  red_blood_cells: "Glóbulos Rojos (×10⁶/μL)",
  neutrophils: "Neutrófilos (%)",
  eosinophils: "Eosinófilos (%)",
  basophils: "Basófilos (%)",
  monocytes: "Monocitos (%)",
  linphocytes: "Linfocitos (%)",

  // Química Sanguínea Básica
  "AST": "AST/SGOT (U/L)",
  "ALT": "ALT/SGPT (U/L)",
  total_bilirubin: "Bilirrubina Total (mg/dL)",
  creatinine: "Creatinina (mg/dL)",

  // Química Sanguínea Completa
  "ALP": "Fosfatasa Alcalina (U/L)",
  direct_bilirubin: "Bilirrubina Directa (mg/dL)",
  indirect_bilirubin: "Bilirrubina Indirecta (mg/dL)",
  total_proteins: "Proteínas Totales (g/dL)",
  albumin: "Albúmina (g/dL)",
  urea: "Urea (mg/dL)",
}

// Campos que son binarios (sí/no)
export const binaryFields = [
  "male",
  "female",
  "urban_origin",
  "rural_origin",
  "homemaker",
  "student",
  "professional",
  "merchant",
  "agriculture_livestock",
  "various_jobs",
  "unemployed",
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
]

// Opciones para campos de selección
export const fieldOptions = {
  gender: [
    { value: "male", label: "Masculino" },
    { value: "female", label: "Femenino" },
  ],
  origin: [
    { value: "urban_origin", label: "Urbano" },
    { value: "rural_origin", label: "Rural" },
  ],
  occupation: [
    { value: "homemaker", label: "Ama de Casa" },
    { value: "student", label: "Estudiante" },
    { value: "professional", label: "Profesional" },
    { value: "merchant", label: "Comerciante" },
    { value: "agriculture_livestock", label: "Agricultura/Ganadería" },
    { value: "various_jobs", label: "Trabajos Varios" },
    { value: "unemployed", label: "Desempleado" },
  ],
}

// Rangos normales para validación
export const fieldRanges = {
  age: { min: 0, max: 100, step: 1 },
  body_temperature: { min: 35, max: 42, step: 0.1 },
  hospitalization_days: { min: 1, max: 30, step: 1 },

  // Hemograma
  hematocrit: { min: 0, max: 60, step: 0.1 },
  hemoglobin: { min: 0, max: 20, step: 0.1 },
  red_blood_cells: { min: 0, max: 7, step: 0.1 },
  white_blood_cells: { min: 0, max: 25, step: 0.1 },
  neutrophils: { min: 0, max: 100, step: 0.1 },
  eosinophils: { min: 0, max: 100, step: 0.1 },
  basophils: { min: 0, max: 100, step: 0.1 },
  monocytes: { min: 0, max: 100, step: 0.1 },
  linphocytes: { min: 0, max: 100, step: 0.1 },
  platelets: { min: 0, max: 500, step: 1 },

  // Química Sanguínea
  "AST (SGOT)": { min: 0, max: 1000, step: 1 },
  "ALT (SGPT)": { min: 0, max: 1000, step: 1 },
  "ALP (alkaline_phosphatase)": { min: 0, max: 500, step: 1 },
  total_bilirubin: { min: 0, max: 30, step: 0.1 },
  direct_bilirubin: { min: 0, max: 15, step: 0.1 },
  indirect_bilirubin: { min: 0, max: 15, step: 0.1 },
  total_proteins: { min: 0, max: 10, step: 0.1 },
  albumin: { min: 0, max: 5, step: 0.1 },
  creatinine: { min: 0, max: 15, step: 0.1 },
  urea: { min: 0, max: 150, step: 1 },
}

// Campos requeridos para validación
export const requiredFields = ["age", "body_temperature"]

export const mutuallyExclusiveGroups = {
  gender: ["male", "female"], // Solo uno debe estar seleccionado
  origin: ["urban_origin", "rural_origin"], // Solo uno debe estar seleccionado
}

// Grupos que requieren al menos una selección (no mutuamente excluyentes)
export const requiredGroupSelections = {
  main_symptoms: ["fever", "headache", "weakness", "myalgias", "arthralgias", "chills"], // Al menos uno debe estar seleccionado
}

// Campos requeridos para validación de grupos mutuamente excluyentes
export const requiredMutuallyExclusiveGroups = ["gender", "origin"] // Los grupos de género y origen son obligatorios

// Grupos que requieren al menos una selección
export const requiredAtLeastOneGroups = ["main_symptoms"] // Los síntomas principales requieren al menos una selección
