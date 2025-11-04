"use client"

import { useState } from "react"
import Header from "./components/Header"
import TabNavigation from "./components/TabNavigation"
import IndividualPrediction from "./components/IndividualPrediction"
import BatchPrediction from "./components/BatchPrediction"
import AboutProject from "./components/AboutProject"
import "./index.css"

function App() {
  const [activeTab, setActiveTab] = useState("individual")
  const [selectedModel, setSelectedModel] = useState("logistic_regression")

  const handleModelChange = (model) => {
    setSelectedModel(model)
  }

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header selectedModel={selectedModel} onModelChange={handleModelChange} />

      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} />
        </div>
      </nav>

      <main className="py-8">
        {activeTab === "individual" && <IndividualPrediction selectedModel={selectedModel} />}
        {activeTab === "batch" && <BatchPrediction selectedModel={selectedModel} />}
        {activeTab === "about" && <AboutProject />}
      </main>

      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* About Section */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-[#00A3A3] to-[#00C9C9]">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold">MedAI Diagnóstico</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Sistema de predicción de enfermedades desarrollado para la Universidad Cooperativa de Colombia, utilizando inteligencia artificial y machine learning.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={() => setActiveTab("individual")}
                    className="text-gray-400 hover:text-[#00C9C9] text-sm transition-colors cursor-pointer text-left"
                  >
                    Predicción Individual
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab("batch")}
                    className="text-gray-400 hover:text-[#00C9C9] text-sm transition-colors cursor-pointer text-left"
                  >
                    Predicción por Lotes
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab("about")}
                    className="text-gray-400 hover:text-[#00C9C9] text-sm transition-colors cursor-pointer text-left"
                  >
                    Acerca del Proyecto
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-white mb-4">Información</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-[#00C9C9] mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  <span className="text-gray-400 text-sm">Universidad Cooperativa de Colombia</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-[#00C9C9] mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <span className="text-gray-400 text-sm">Datos protegidos y confidenciales</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-[#00C9C9] mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-gray-400 text-sm">Powered by React & Machine Learning</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-700">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">© 2025 MedAI Diagnóstico. Todos los derechos reservados.</p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Privacidad
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Términos
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Soporte
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
