const Results = ({ prediction, type }) => {
  if (!prediction) return null

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return "text-health-success"
    if (confidence >= 0.6) return "text-health-warning"
    return "text-health-error"
  }

  const getConfidenceIcon = (confidence) => {
    if (confidence >= 0.8) {
      return (
        <svg className="w-5 h-5 text-health-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      )
    }
    if (confidence >= 0.6) {
      return (
        <svg className="w-5 h-5 text-health-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      )
    }
    return (
      <svg className="w-5 h-5 text-health-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    )
  }

  const renderIndividualResult = () => (
    <div className="result-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-800">Resultado de la Predicción</h3>
        <span className="text-sm text-gray-500">{formatTimestamp(prediction.timestamp)}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Predicción principal */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-6 border-l-4 border-l-medical-primary">
            <h4 className="font-semibold text-gray-800 mb-3">Diagnóstico Predicho</h4>
            <div className="text-3xl font-bold text-medical-primary mb-2">{prediction.prediction}</div>
            <div className="flex items-center space-x-2">
              {getConfidenceIcon(prediction.confidence)}
              <span className={`font-medium ${getConfidenceColor(prediction.confidence)}`}>
                Confianza: {(prediction.confidence * 100).toFixed(1)}%
              </span>
            </div>
          </div>

          {/* Descripción del diagnóstico */}
          {prediction.description && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h5 className="font-medium text-gray-800 mb-2">Descripción</h5>
              <p className="text-gray-600 text-sm">{prediction.description}</p>
            </div>
          )}

          {/* Información médica adicional basada en el diagnóstico */}
          {prediction.prediction && (
            <div className="bg-blue-50 rounded-lg p-4">
              <h5 className="font-medium text-gray-800 mb-2">Información Médica</h5>
              <div className="text-sm text-gray-700">
                {prediction.prediction === "Dengue" && (
                  <div>
                    <p className="mb-2">
                      <strong>Dengue:</strong> Enfermedad viral transmitida por mosquitos Aedes aegypti.
                    </p>
                    <p className="mb-1">
                      <strong>Síntomas comunes:</strong> Fiebre alta, dolor de cabeza, dolor muscular, erupción cutánea.
                    </p>
                    <p>
                      <strong>Recomendación:</strong> Consulte inmediatamente con un médico para confirmación y
                      tratamiento.
                    </p>
                  </div>
                )}
                {prediction.prediction === "Malaria" && (
                  <div>
                    <p className="mb-2">
                      <strong>Malaria:</strong> Enfermedad parasitaria transmitida por mosquitos Anopheles.
                    </p>
                    <p className="mb-1">
                      <strong>Síntomas comunes:</strong> Fiebre, escalofríos, sudoración, dolor de cabeza, náuseas.
                    </p>
                    <p>
                      <strong>Recomendación:</strong> Requiere atención médica urgente para diagnóstico y tratamiento
                      específico.
                    </p>
                  </div>
                )}
                {prediction.prediction === "Leptospirosis" && (
                  <div>
                    <p className="mb-2">
                      <strong>Leptospirosis:</strong> Enfermedad bacteriana transmitida por contacto con agua o suelo
                      contaminado.
                    </p>
                    <p className="mb-1">
                      <strong>Síntomas comunes:</strong> Fiebre, dolor de cabeza, ictericia, dolor muscular,
                      insuficiencia renal.
                    </p>
                    <p>
                      <strong>Recomendación:</strong> Busque atención médica inmediata. Requiere tratamiento antibiótico
                      específico.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Probabilidades por clase */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-800">Probabilidades por Diagnóstico</h4>
          <div className="space-y-3">
            {prediction.probabilities &&
              Object.entries(prediction.probabilities).map(([diagnosis, prob]) => (
                <div key={diagnosis} className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-800">{diagnosis}</span>
                    <span className="text-sm font-semibold text-medical-primary">{(prob * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-medical-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${prob * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Métricas del modelo */}
      {prediction.model_info && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="font-semibold text-gray-800 mb-4">Información del Modelo</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="metric-card">
              <div className="text-2xl font-bold text-medical-primary">{prediction.model_info.accuracy}%</div>
              <div className="text-sm text-gray-600">Precisión</div>
            </div>
            <div className="metric-card">
              <div className="text-2xl font-bold text-medical-secondary">{prediction.model_info.features}</div>
              <div className="text-sm text-gray-600">Características</div>
            </div>
            <div className="metric-card">
              <div className="text-2xl font-bold text-gray-700">{prediction.model_info.samples}</div>
              <div className="text-sm text-gray-600">Muestras</div>
            </div>
            <div className="metric-card">
              <div className="text-2xl font-bold text-gray-700">RF</div>
              <div className="text-sm text-gray-600">Algoritmo</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  const renderBatchResult = () => (
    <div className="result-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-800">Resultados del Procesamiento por Lotes</h3>
        <span className="text-sm text-gray-500">{formatTimestamp(prediction.timestamp)}</span>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="metric-card">
          <div className="text-3xl font-bold text-medical-primary">{prediction.total_processed || 0}</div>
          <div className="text-sm text-gray-600">Pacientes Procesados</div>
        </div>
        <div className="metric-card">
          <div className="text-3xl font-bold text-health-success">{prediction.successful || 0}</div>
          <div className="text-sm text-gray-600">Exitosos</div>
        </div>
        <div className="metric-card">
          <div className="text-3xl font-bold text-health-error">{prediction.errors || 0}</div>
          <div className="text-sm text-gray-600">Errores</div>
        </div>
      </div>

      {/* Tabla de resultados */}
      {prediction.results && prediction.results.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h4 className="font-semibold text-gray-800">Resultados Detallados</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Paciente
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Predicción
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Confianza
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {prediction.results.slice(0, 10).map((result, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Paciente {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {result.prediction || "Error"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {result.confidence ? `${(result.confidence * 100).toFixed(1)}%` : "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          result.error ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
                        }`}
                      >
                        {result.error ? "Error" : "Exitoso"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {prediction.results.length > 10 && (
            <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-center">
              <span className="text-sm text-gray-500">Mostrando 10 de {prediction.results.length} resultados</span>
            </div>
          )}
        </div>
      )}
    </div>
  )

  return <div className="mt-8">{type === "individual" ? renderIndividualResult() : renderBatchResult()}</div>
}

export default Results
