import React from 'react'

const ConfusionMatrix = ({ confusionMatrix }) => {
  if (!confusionMatrix || !confusionMatrix.matrix) {
    return null
  }

  const { matrix, labels } = confusionMatrix
  const maxValue = Math.max(...matrix.flat())

  // Función para obtener el color basado en el valor
  const getCellColor = (value) => {
    const intensity = value / maxValue
    if (intensity === 0) return 'bg-gray-50'
    if (intensity < 0.3) return 'bg-blue-100'
    if (intensity < 0.6) return 'bg-blue-300'
    if (intensity < 0.8) return 'bg-blue-500'
    return 'bg-blue-700'
  }

  const getTextColor = (value) => {
    const intensity = value / maxValue
    return intensity > 0.6 ? 'text-white' : 'text-gray-800'
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Matriz de Confusión</h3>
      
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          {/* Título de columnas predichas */}
          <div className="text-center mb-2">
            <span className="text-sm font-medium text-gray-600">Predicciones</span>
          </div>
          
          <div className="flex items-center">
            {/* Título de filas reales (rotado) */}
            <div className="flex items-center justify-center w-16 h-32 mr-4">
              <span className="text-sm font-medium text-gray-600 transform -rotate-90 whitespace-nowrap">
                Valores Reales
              </span>
            </div>
            
            {/* Matriz */}
            <div className="flex-1">
              {/* Headers de columnas */}
              <div className="flex mb-2">
                <div className="w-24"></div> {/* Espacio para labels de filas */}
                {labels.map((label, index) => (
                  <div key={index} className="w-20 text-center">
                    <span className="text-xs font-medium text-gray-600 block transform -rotate-45 origin-center">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Filas de la matriz */}
              {matrix.map((row, rowIndex) => (
                <div key={rowIndex} className="flex items-center mb-1">
                  {/* Label de fila */}
                  <div className="w-24 text-right pr-2">
                    <span className="text-xs font-medium text-gray-600">
                      {labels[rowIndex]}
                    </span>
                  </div>
                  
                  {/* Celdas de la fila */}
                  {row.map((value, colIndex) => (
                    <div
                      key={colIndex}
                      className={`w-20 h-16 flex items-center justify-center border border-gray-200 ${getCellColor(value)} ${getTextColor(value)}`}
                    >
                      <div className="text-center">
                        <div className="text-lg font-bold">{value}</div>
                        <div className="text-xs opacity-75">
                          {maxValue > 0 ? Math.round((value / maxValue) * 100) : 0}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          
          {/* Leyenda */}
          <div className="mt-4 flex items-center justify-center space-x-4 text-xs text-gray-600">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-50 border border-gray-200"></div>
              <span>0</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-100 border border-gray-200"></div>
              <span>Bajo</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-300 border border-gray-200"></div>
              <span>Medio</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-500 border border-gray-200"></div>
              <span>Alto</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-700 border border-gray-200"></div>
              <span>Máximo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfusionMatrix
