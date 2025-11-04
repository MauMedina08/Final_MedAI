"use client"

import { useState } from "react"
import { usePrediction } from "../hooks/usePrediction"
import ConfusionMatrix from "./ConfusionMatrix"
import MetricsTable from "./MetricsTable"

const BatchPrediction = ({ selectedModel }) => {
  const { loading, error, predictBatch } = usePrediction()
  const [selectedFile, setSelectedFile] = useState(null)
  const [dragActive, setDragActive] = useState(false)
  const [prediction, setPrediction] = useState(null)

  const UploadIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
      />
    </svg>
  )

  const DownloadIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  )

  const FileTextIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>
  )

  const XIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )

  const AlertCircleIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  )

  const CheckCircle2Icon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  )

  const TrendingUpIcon = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  )

  const handleFileSelect = (file) => {
    if (file && (file.name.endsWith(".csv") || file.name.endsWith(".xlsx") || file.name.endsWith(".xls"))) {
      setSelectedFile(file)
    } else {
      alert("Por favor selecciona un archivo CSV o Excel (.xlsx, .xls)")
    }
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0])
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedFile) {
      alert("Por favor selecciona un archivo")
      return
    }

    try {
      const result = await predictBatch(selectedFile)
      setPrediction(result)
    } catch (err) {
      console.error("Error en predicción por lotes:", err)
    }
  }

  const downloadResults = () => {
    if (!prediction || !prediction.data) return

    const csvContent = [
      ["Fila", "Predicción", "Probabilidad"].join(","),
      ...prediction.data.predictions.map((pred, index) =>
        [index + 1, pred.prediction, pred.probability.toFixed(4)].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `predicciones_${prediction.fileName}_${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl shadow-lg">
            <TrendingUpIcon className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
            Predicción por Lotes
          </h2>
        </div>
        <p className="text-gray-600 ml-[60px]">Procesa múltiples registros simultáneamente para análisis masivo</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-8 hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center gap-2 mb-6">
          <UploadIcon className="w-5 h-5 text-teal-600" />
          <h3 className="text-xl font-semibold text-gray-800">Subir Archivo de Datos</h3>
        </div>

        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
            dragActive
              ? "border-teal-500 bg-teal-50 scale-[1.02]"
              : "border-gray-300 hover:border-teal-400 hover:bg-gray-50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="p-4 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-full">
                <FileTextIcon className="w-12 h-12 text-teal-600" />
              </div>
            </div>
            <div>
              <p className="text-lg text-gray-700 font-medium mb-2">Arrastra y suelta tu archivo aquí</p>
              <p className="text-sm text-gray-500 mb-4">o</p>
              <label className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-3 rounded-lg hover:from-teal-700 hover:to-cyan-700 cursor-pointer transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 font-medium">
                <UploadIcon className="w-4 h-4" />
                Seleccionar archivo
                <input type="file" accept=".csv,.xlsx,.xls" onChange={handleFileChange} className="hidden" />
              </label>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <CheckCircle2Icon className="w-4 h-4 text-teal-500" />
              <span>Formatos soportados: CSV, Excel (.xlsx, .xls)</span>
            </div>
          </div>
        </div>

        {selectedFile && (
          <div className="mt-6 p-5 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl border border-teal-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  <FileTextIcon className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 flex items-center gap-2">
                    <CheckCircle2Icon className="w-4 h-4 text-green-500" />
                    Archivo seleccionado
                  </p>
                  <p className="text-sm text-gray-700 font-medium">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500 mt-1">Tamaño: {(selectedFile.size / 1024).toFixed(2)} KB</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedFile(null)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Remover archivo"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6">
          <button
            type="submit"
            disabled={loading || !selectedFile}
            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-4 px-6 rounded-xl hover:from-teal-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Procesando archivo...
              </>
            ) : (
              <>
                <TrendingUpIcon className="w-5 h-5" />
                Procesar Archivo
              </>
            )}
          </button>
        </form>
      </div>

      {error && (
        <div className="mb-6 p-5 bg-red-50 border-l-4 border-red-500 rounded-lg shadow-sm">
          <div className="flex items-start gap-3">
            <AlertCircleIcon className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-red-800">Error en el procesamiento</p>
              <p className="text-red-700 text-sm mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {prediction && prediction.data && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <TrendingUpIcon className="w-6 h-6 text-teal-600" />
                Resumen de Predicciones
              </h3>
              <button
                onClick={downloadResults}
                className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-5 py-2.5 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 font-medium"
              >
                <DownloadIcon className="w-4 h-4" />
                <span>Descargar CSV</span>
              </button>
            </div>

            <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl border border-blue-200 hover:shadow-md transition-shadow">
                <p className="text-sm text-blue-700 font-semibold mb-1">Total de registros</p>
                <p className="text-3xl font-bold text-blue-900">{prediction.data.predictions?.length || 0}</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-xl border border-green-200 hover:shadow-md transition-shadow">
                <p className="text-sm text-green-700 font-semibold mb-1">Dengue</p>
                <p className="text-3xl font-bold text-green-900">{prediction.data.summary?.dengue || 0}</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-5 rounded-xl border border-yellow-200 hover:shadow-md transition-shadow">
                <p className="text-sm text-yellow-700 font-semibold mb-1">Malaria</p>
                <p className="text-3xl font-bold text-yellow-900">{prediction.data.summary?.malaria || 0}</p>
              </div>
              <div className="bg-gradient-to-br from-red-50 to-red-100 p-5 rounded-xl border border-red-200 hover:shadow-md transition-shadow">
                <p className="text-sm text-red-700 font-semibold mb-1">Leptospirosis</p>
                <p className="text-3xl font-bold text-red-900">{prediction.data.summary?.leptospirosis || 0}</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Fila</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Predicción</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Probabilidad</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {prediction.data.predictions?.slice(0, 50).map((pred, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{index + 1}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                              pred.prediction === "Dengue"
                                ? "bg-green-100 text-green-800 border border-green-200"
                                : pred.prediction === "Malaria"
                                  ? "bg-yellow-100 text-yellow-800 border border-yellow-200"
                                  : "bg-red-100 text-red-800 border border-red-200"
                            }`}
                          >
                            {pred.prediction}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                              <div
                                className="bg-gradient-to-r from-teal-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${pred.probability * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-900 min-w-[60px]">
                              {(pred.probability * 100).toFixed(2)}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {prediction.data.predictions?.length > 50 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-center text-sm text-blue-800 font-medium">
                  Mostrando los primeros 50 resultados de {prediction.data.predictions.length} total. Descarga el
                  archivo CSV para ver todos los resultados.
                </p>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 flex items-center gap-2">
                <CheckCircle2Icon className="w-4 h-4 text-green-500" />
                Procesado el: {new Date(prediction.timestamp).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Matriz de Confusión */}
          {prediction.data.confusionMatrix && <ConfusionMatrix confusionMatrix={prediction.data.confusionMatrix} />}

          {/* Métricas de Evaluación */}
          {prediction.data.metrics && <MetricsTable metrics={prediction.data.metrics} />}
        </div>
      )}
    </div>
  )
}

export default BatchPrediction
