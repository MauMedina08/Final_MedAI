import React from 'react'

const AboutProject = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#00A3A3] to-[#00C9C9] mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Acerca del Proyecto</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            MedAI Diagnóstico es un sistema avanzado de predicción de enfermedades que utiliza modelos de machine learning
            para asistir en el diagnóstico médico de dengue, malaria y leptospirosis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Objetivo del Proyecto */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Objetivo</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Desarrollar una herramienta de apoyo diagnóstico que utilice algoritmos de machine learning 
              para predecir la probabilidad de enfermedades tropicales basándose en síntomas clínicos, 
              datos demográficos y resultados de laboratorio.
            </p>
          </div>

          {/* Tecnología */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-500">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Tecnología</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Implementado con React para la interfaz de usuario y algoritmos de machine learning 
              incluyendo Regresión Logística, Redes Neuronales, Random Forest y SVM para 
              garantizar predicciones precisas y confiables.
            </p>
          </div>
        </div>

        {/* Características del Sistema */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Características del Sistema</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#00A3A3] mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Predicción Individual</h4>
              <p className="text-gray-600 text-sm">
                Análisis personalizado basado en datos específicos del paciente
              </p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#00A3A3] mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Predicción por Lotes</h4>
              <p className="text-gray-600 text-sm">
                Procesamiento masivo de datos para análisis epidemiológicos
              </p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#00A3A3] mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2 2z" />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Múltiples Algoritmos</h4>
              <p className="text-gray-600 text-sm">
                Comparación entre diferentes modelos de machine learning
              </p>
            </div>
          </div>
        </div>

        {/* Información Académica */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Información Académica</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Institución</h4>
              <p className="text-gray-700">Universidad Cooperativa de Colombia</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Proyecto</h4>
              <p className="text-gray-700">DEMALE-HSJM_2025</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Área de Estudio</h4>
              <p className="text-gray-700">Inteligencia Artificial en Medicina</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Enfermedades</h4>
              <p className="text-gray-700">Dengue, Malaria, Leptospirosis</p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <h4 className="font-semibold text-yellow-800 mb-1">Aviso Importante</h4>
              <p className="text-yellow-700 text-sm">
                Este sistema es una herramienta de apoyo diagnóstico con fines académicos y de investigación. 
                No reemplaza el criterio médico profesional y no debe utilizarse como único medio de diagnóstico.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutProject