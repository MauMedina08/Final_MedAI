"use client"

import { useState, useEffect } from "react"
import { usePrediction } from "../hooks/usePrediction"
import {
  formConfig,
  requiredFields,
  mutuallyExclusiveGroups,
  requiredMutuallyExclusiveGroups,
  requiredGroupSelections,
  requiredAtLeastOneGroups,
} from "../utils/formConfig"
import Results from "./Results"

const IndividualPrediction = ({ selectedModel }) => {
  const { loading, error, predictIndividual, getModelInfo } = usePrediction()
  const [formData, setFormData] = useState({})
  const [modelInfo, setModelInfo] = useState(null)
  const [collapsedSections, setCollapsedSections] = useState({})
  const [prediction, setPrediction] = useState(null)
  const [validationErrors, setValidationErrors] = useState([])

  useEffect(() => {
    getModelInfo()
      .then((data) => {
        setModelInfo(data)
        const collapsed = {}
        Object.entries(formConfig).forEach(([categoryName, category]) => {
          if (category.collapsed) {
            collapsed[categoryName] = true
          }
        })
        setCollapsedSections(collapsed)
      })
      .catch((err) => console.error("Error loading model info:", err))
  }, [])

  const handleInputChange = (fieldName, value) => {
    setFormData((prev) => {
      const newData = { ...prev }
      
      // Manejar campos mutuamente excluyentes
      Object.entries(mutuallyExclusiveGroups).forEach(([groupName, groupFields]) => {
        if (groupFields.includes(fieldName) && value === true) {
          // Si se selecciona un campo del grupo, deseleccionar los otros
          groupFields.forEach((otherField) => {
            if (otherField !== fieldName) {
              newData[otherField] = false
            }
          })
        }
      })
      
      // Establecer el valor del campo actual
      newData[fieldName] = value
      
      return newData
    })
    
    // Limpiar errores de validación para este campo y su grupo
    if (validationErrors.includes(fieldName)) {
      setValidationErrors((prev) => {
        let newErrors = prev.filter((field) => field !== fieldName)
        
        // Si es un campo binario que se está seleccionando, limpiar errores de todo el grupo
        if (value === true) {
          Object.entries(mutuallyExclusiveGroups).forEach(([groupName, groupFields]) => {
            if (groupFields.includes(fieldName)) {
              newErrors = newErrors.filter((field) => !groupFields.includes(field))
            }
          })
        }
        
        return newErrors
      })
    }
  }

  const validateForm = () => {
    const errors = []
    const missingFields = []

    // Validar campos requeridos normales
    requiredFields.forEach((fieldName) => {
      const value = formData[fieldName]
      if (value === undefined || value === null || value === "" || (typeof value === 'string' && value.trim() === "")) {
        errors.push(fieldName)
        for (const [sectionName, section] of Object.entries(formConfig)) {
          const field = section.fields.find((f) => f.name === fieldName)
          if (field) {
            missingFields.push(field.label)
            break
          }
        }
      }
    })

    // Validar grupos mutuamente excluyentes requeridos
    requiredMutuallyExclusiveGroups.forEach((groupName) => {
      const groupFields = mutuallyExclusiveGroups[groupName]
      const selectedFields = groupFields.filter((fieldName) => 
        formData[fieldName] === true || formData[fieldName] === 1
      )

      if (selectedFields.length === 0) {
        // Agregar todos los campos del grupo como error para resaltarlos
        groupFields.forEach((fieldName) => {
          errors.push(fieldName)
        })

        // Agregar mensaje descriptivo
        if (groupName === "gender") {
          missingFields.push("Género (debe seleccionar Masculino o Femenino)")
        } else if (groupName === "origin") {
          missingFields.push("Origen (debe seleccionar Urbano o Rural)")
        }
      } else if (selectedFields.length > 1) {
        // Si hay más de uno seleccionado, es un error
        groupFields.forEach((fieldName) => {
          if (formData[fieldName] === true || formData[fieldName] === 1) {
            errors.push(fieldName)
          }
        })

        if (groupName === "gender") {
          missingFields.push("Género (solo puede seleccionar Masculino O Femenino, no ambos)")
        } else if (groupName === "origin") {
          missingFields.push("Origen (solo puede seleccionar Urbano O Rural, no ambos)")
        }
      }
    })

    // Validar rangos numéricos
    Object.entries(formData).forEach(([fieldName, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        for (const [sectionName, section] of Object.entries(formConfig)) {
          const field = section.fields.find((f) => f.name === fieldName)
          if (field && field.type === "number") {
            const numValue = parseFloat(value)
            if (isNaN(numValue)) {
              errors.push(fieldName)
              missingFields.push(`${field.label} (debe ser un número válido)`)
            } else if (field.min !== undefined && numValue < field.min) {
              errors.push(fieldName)
              missingFields.push(`${field.label} (mínimo: ${field.min})`)
            } else if (field.max !== undefined && numValue > field.max) {
              errors.push(fieldName)
              missingFields.push(`${field.label} (máximo: ${field.max})`)
            }
            break
          }
        }
      }
    })

    // Validar grupos que requieren al menos una selección
    requiredAtLeastOneGroups.forEach((groupName) => {
      const groupFields = requiredGroupSelections[groupName]
      const selectedFields = groupFields.filter((fieldName) => 
        formData[fieldName] === true || formData[fieldName] === 1
      )

      if (selectedFields.length === 0) {
        // Agregar todos los campos del grupo como error para resaltarlos
        groupFields.forEach((fieldName) => {
          errors.push(fieldName)
        })

        // Agregar mensaje descriptivo
        if (groupName === "main_symptoms") {
          missingFields.push("Síntomas Principales (debe seleccionar al menos un síntoma)")
        }
      }
    })

    setValidationErrors(errors)
    return { isValid: errors.length === 0, missingFields }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const { isValid, missingFields } = validateForm()

    if (!isValid) {
      // Scroll al primer error
      const firstErrorElement = document.querySelector(".field-error")
      if (firstErrorElement) {
        firstErrorElement.scrollIntoView({ behavior: "smooth", block: "center" })
      }
      
      // Mostrar resumen de errores
      const errorSummary = document.getElementById("error-summary")
      if (errorSummary) {
        errorSummary.scrollIntoView({ behavior: "smooth", block: "start" })
      }
      
      return
    }

    try {
      const result = await predictIndividual(formData, selectedModel)

      const predictionResult = {
        prediction: result.prediction,
        confidence: result.confidence,
        probabilities: result.probabilities,
        model_used: result.model_used,
        timestamp: new Date().toISOString(),
      }

      setPrediction(predictionResult)
    } catch (err) {
      console.error("Error making prediction:", err)
    }
  }

  const clearForm = () => {
    setFormData({})
    setValidationErrors([])
    setPrediction(null)
  }

  const toggleSection = (sectionName) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionName]: !prev[sectionName],
    }))
  }

  const renderField = (field) => {
    const { name, label, type, min, max, step, required } = field
    const hasError = validationErrors.includes(name)

    if (type === "binary") {
      return (
        <div
          key={name}
          className={`group relative flex items-center gap-3 p-4 rounded-xl transition-all duration-200 ${
            hasError
              ? "bg-red-50 border-2 border-red-400 field-error shadow-sm"
              : "bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-teal-300 hover:shadow-md"
          }`}
        >
          <div className="relative flex items-center">
            <input
              type="checkbox"
              id={name}
              checked={formData[name] || false}
              onChange={(e) => handleInputChange(name, e.target.checked)}
              className="w-5 h-5 text-teal-600 bg-white border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 cursor-pointer transition-all"
            />
            <div className="absolute inset-0 rounded-md bg-teal-500 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"></div>
          </div>
          <label
            htmlFor={name}
            className="flex-1 text-sm font-medium text-gray-700 cursor-pointer flex items-center gap-2"
          >
            {label}
            {(required ||
              requiredMutuallyExclusiveGroups.some((groupName) =>
                mutuallyExclusiveGroups[groupName]?.includes(name),
              )) && <span className="text-red-500 font-bold text-base">*</span>}
          </label>
        </div>
      )
    }

    return (
      <div key={name} className="space-y-2">
        <label htmlFor={name} className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
          {label}
          {(required ||
            requiredMutuallyExclusiveGroups.some((groupName) =>
              mutuallyExclusiveGroups[groupName]?.includes(name),
            )) && <span className="text-red-500 font-bold text-base">*</span>}
          {min !== undefined && max !== undefined && (
            <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
              {min} - {max}
            </span>
          )}
        </label>
        <div className="relative">
          <input
            type="number"
            id={name}
            value={formData[name] || ""}
            onChange={(e) => handleInputChange(name, e.target.value)}
            className={`w-full px-4 py-3 border-2 rounded-xl shadow-sm focus:outline-none focus:ring-2 transition-all duration-200 ${
              hasError
                ? "border-red-400 focus:ring-red-500 focus:border-red-500 bg-red-50 field-error"
                : "border-gray-200 focus:ring-teal-500 focus:border-teal-400 bg-white hover:border-gray-300"
            }`}
            placeholder={`Ingrese ${label.toLowerCase()}`}
            min={min}
            max={max}
            step={step}
          />
          {hasError && (
            <div className="absolute -bottom-6 left-0 flex items-center gap-1 text-xs text-red-600 font-medium">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              Campo obligatorio
            </div>
          )}
        </div>
      </div>
    )
  }

  const renderSection = (sectionName, section) => {
    const isCollapsed = collapsedSections[sectionName]
    const priorityConfig = {
      essential: {
        badge: "bg-gradient-to-r from-red-500 to-pink-500 text-white",
        border: "border-red-200",
        icon: "🔴",
        label: "Esencial",
      },
      important: {
        badge: "bg-gradient-to-r from-amber-500 to-orange-500 text-white",
        border: "border-amber-200",
        icon: "🟡",
        label: "Importante",
      },
      optional: {
        badge: "bg-gradient-to-r from-gray-500 to-slate-500 text-white",
        border: "border-gray-200",
        icon: "⚪",
        label: "Opcional",
      },
    }

    const config = priorityConfig[section.priority] || priorityConfig.optional

    return (
      <div
        key={sectionName}
        className={`bg-white border-2 ${config.border} rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden`}
      >
        <button
          type="button"
          onClick={() => toggleSection(sectionName)}
          className="w-full flex items-center justify-between p-6 hover:bg-gradient-to-r hover:from-gray-50 hover:to-transparent transition-all duration-200"
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white text-xl shadow-md">
              {config.icon}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-bold text-gray-900 text-lg">{sectionName}</h3>
                <span className={`text-xs font-bold px-3 py-1 rounded-full shadow-sm ${config.badge}`}>
                  {config.label}
                </span>
              </div>
              <p className="text-sm text-gray-500 font-medium">
                {section.fields.length} campo{section.fields.length !== 1 ? "s" : ""}
                {section.fields.filter((f) => f.required).length > 0 && (
                  <span className="ml-2 text-red-500">
                    • {section.fields.filter((f) => f.required).length} obligatorio
                    {section.fields.filter((f) => f.required).length !== 1 ? "s" : ""}
                  </span>
                )}
              </p>
            </div>
          </div>
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 transition-all duration-300 ${
              isCollapsed ? "" : "rotate-180 bg-teal-100"
            }`}
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </button>

        {!isCollapsed && (
          <div className="px-6 pb-6 pt-2 bg-gradient-to-b from-transparent to-gray-50/30">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.fields.map(renderField)}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-teal-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white text-3xl shadow-lg mb-4">
            📋
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-teal-800 to-cyan-800 bg-clip-text text-transparent mb-3">
            Predicción Individual
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Complete los datos del paciente para obtener una predicción médica precisa basada en modelos de machine learning
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-full">
            <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm font-medium text-amber-800">
              Los campos con <span className="text-red-500 font-bold">*</span> son obligatorios
            </span>
          </div>
        </div>

        {error && (
          <div className="bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500 rounded-xl p-5 mb-6 shadow-md">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-red-900 font-bold text-lg mb-1">Error en la predicción</h4>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {validationErrors.length > 0 && (
          <div id="error-summary" className="bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500 rounded-xl p-6 mb-6 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-red-900 font-bold text-xl mb-2">⚠️ Formulario incompleto</h4>
                <p className="text-red-700 mb-4 text-lg">
                  Se encontraron <strong>{validationErrors.length}</strong> error{validationErrors.length !== 1 ? "es" : ""} que debe{validationErrors.length !== 1 ? "n" : ""} corregir antes de continuar:
                </p>
                <div className="bg-white rounded-lg p-4 border border-red-200">
                  <h5 className="font-semibold text-red-800 mb-2">Campos que requieren atención:</h5>
                  <ul className="space-y-1">
                    {(() => {
                      const { missingFields } = validateForm()
                      return missingFields.map((field, index) => (
                        <li key={index} className="flex items-center gap-2 text-red-700">
                          <span className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></span>
                          <span>{field}</span>
                        </li>
                      ))
                    })()}
                  </ul>
                </div>
                <p className="text-red-600 text-sm mt-3 font-medium">
                  💡 Los campos marcados con <span className="text-red-500 font-bold">*</span> son obligatorios
                </p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {Object.entries(formConfig).map(([sectionName, section]) => renderSection(sectionName, section))}

          <div className="flex justify-center gap-4 pt-8 pb-4">
            <button
              type="button"
              onClick={clearForm}
              className="group relative px-8 py-4 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-semibold text-base rounded-xl focus:outline-none focus:ring-4 focus:ring-gray-300 transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-md flex items-center gap-3"
            >
              <svg
                className="w-5 h-5 group-hover:rotate-12 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              <span>Limpiar Formulario</span>
            </button>
            
            <button
              type="submit"
              disabled={loading}
              className={`group relative px-12 py-4 bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-600 bg-size-200 bg-pos-0 hover:bg-pos-100 text-white font-bold text-lg rounded-xl focus:outline-none focus:ring-4 focus:ring-teal-300 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${
                loading ? "opacity-70 cursor-not-allowed scale-100" : "shadow-xl"
              } flex items-center gap-4`}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-3 border-white border-t-transparent"></div>
                  <span>Analizando datos...</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-7 h-7 group-hover:rotate-12 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                  <span>Realizar Predicción</span>
                </>
              )}
            </button>
          </div>
        </form>

        {prediction && (
          <div className="mt-12 animate-fadeIn">
            <Results prediction={prediction} type="individual" />
          </div>
        )}
      </div>
    </div>
  )
}

export default IndividualPrediction
