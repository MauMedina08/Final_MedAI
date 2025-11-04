import React from 'react'

const MetricsTable = ({ metrics }) => {
  if (!metrics || !metrics.perClass) {
    return null
  }

  const { perClass, overall } = metrics

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Métricas de Evaluación</h3>
      
      {/* Métricas por clase */}
      <div className="mb-6">
        <h4 className="text-md font-medium text-gray-700 mb-3">Métricas por Clase</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border border-gray-200">
                  Clase
                </th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 border border-gray-200">
                  Precisión
                </th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 border border-gray-200">
                  Recall
                </th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 border border-gray-200">
                  F1-Score
                </th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 border border-gray-200">
                  Exactitud
                </th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 border border-gray-200">
                  Soporte
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {Object.entries(perClass).map(([className, classMetrics]) => (
                <tr key={className} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900 border border-gray-200">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      className === 'Dengue' ? 'bg-red-100 text-red-800' :
                      className === 'Malaria' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {className}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-gray-700 border border-gray-200">
                    {(classMetrics.precision * 100).toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-gray-700 border border-gray-200">
                    {(classMetrics.recall * 100).toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-gray-700 border border-gray-200">
                    {(classMetrics.f1Score * 100).toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-gray-700 border border-gray-200">
                    {(classMetrics.accuracy * 100).toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-gray-700 border border-gray-200">
                    {classMetrics.support}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Métricas globales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Exactitud Global */}
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h5 className="text-sm font-medium text-blue-800 mb-2">Exactitud Global</h5>
          <p className="text-2xl font-bold text-blue-900">
            {(overall.accuracy * 100).toFixed(1)}%
          </p>
        </div>

        {/* Promedio Macro */}
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h5 className="text-sm font-medium text-green-800 mb-2">Promedio Macro</h5>
          <div className="space-y-1 text-sm text-green-700">
            <div className="flex justify-between">
              <span>Precisión:</span>
              <span className="font-medium">{(overall.macroAvg.precision * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span>Recall:</span>
              <span className="font-medium">{(overall.macroAvg.recall * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span>F1-Score:</span>
              <span className="font-medium">{(overall.macroAvg.f1Score * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Promedio Ponderado */}
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <h5 className="text-sm font-medium text-purple-800 mb-2">Promedio Ponderado</h5>
          <div className="space-y-1 text-sm text-purple-700">
            <div className="flex justify-between">
              <span>Precisión:</span>
              <span className="font-medium">{(overall.weightedAvg.precision * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span>Recall:</span>
              <span className="font-medium">{(overall.weightedAvg.recall * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span>F1-Score:</span>
              <span className="font-medium">{(overall.weightedAvg.f1Score * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Explicación de métricas */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="text-sm font-medium text-gray-800 mb-2">Explicación de Métricas</h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600">
          <div>
            <strong>Precisión:</strong> Proporción de predicciones positivas correctas
          </div>
          <div>
            <strong>Recall:</strong> Proporción de casos positivos reales identificados
          </div>
          <div>
            <strong>F1-Score:</strong> Media armónica entre precisión y recall
          </div>
          <div>
            <strong>Exactitud:</strong> Proporción de predicciones correctas totales
          </div>
        </div>
      </div>
    </div>
  )
}

export default MetricsTable
