"use client"

const Header = ({ selectedModel, onModelChange }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#00A3A3] to-[#00C9C9] shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-tight">MedAI Diagnóstico</h1>
              <p className="text-sm text-gray-600">Sistema de Predicción de enfermedades</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">Sistema Activo</span>
            </div>

            <div className="h-8 w-px bg-gray-200"></div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Modelo:</label>
              <select
                value={selectedModel}
                onChange={(e) => onModelChange(e.target.value)}
                className="text-sm font-semibold text-[#00A3A3] bg-white border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00A3A3]/20 focus:border-[#00A3A3] transition-all cursor-pointer hover:border-[#00A3A3]"
              >
                <option value="logistic_regression">Regresión Logística</option>
                <option value="neural_network">Red Neuronal</option>
              </select>
            </div>
          </div>

          <button className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <div className="lg:hidden pb-4 flex items-center gap-3 overflow-x-auto">
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg whitespace-nowrap">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs font-medium text-gray-700">Activo</span>
          </div>
          <select
            value={selectedModel}
            onChange={(e) => onModelChange(e.target.value)}
            className="text-xs font-semibold text-[#00A3A3] bg-white border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00A3A3]/20"
          >
            <option value="logistic_regression">Regresión Logística</option>
            <option value="neural_network">Red Neuronal</option>
          </select>
        </div>
      </div>
    </header>
  )
}

export default Header
