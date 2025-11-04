import React from 'react'

const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'individual',
      label: 'Predicción Individual',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      description: 'Análisis individual de paciente'
    },
    {
      id: 'batch',
      label: 'Predicción por Lotes',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      description: 'Procesamiento masivo de datos'
    },
    {
      id: 'about',
      label: 'Acerca del Proyecto',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description: 'Información del sistema'
    }
  ]

  return (
    <div className="border-b border-gray-200">
      <nav className="flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              medical-tab flex items-center space-x-2 py-4 px-2
              ${activeTab === tab.id ? 'medical-tab-active' : ''}
            `}
          >
            {tab.icon}
            <div className="text-left">
              <div className="font-medium">{tab.label}</div>
              <div className="text-xs text-gray-500">{tab.description}</div>
            </div>
          </button>
        ))}
      </nav>
    </div>
  )
}

export default TabNavigation
