# MedAI Diagnóstico - Sistema de Predicción Médica

Un sistema web moderno desarrollado con React para realizar predicciones médicas individuales y por lotes utilizando algoritmos de Machine Learning. El proyecto simula un sistema de diagnóstico médico con interfaz intuitiva y análisis completo de resultados.

## 🚀 Características

- **Predicción Individual**: Introduce manualmente los valores de las variables médicas y obtén una predicción instantánea
- **Predicción por Lotes**: Carga archivos CSV o XLSX con múltiples registros para procesar en lote
- **Múltiples Algoritmos**: Soporte para Random Forest, SVM y Redes Neuronales
- **Métricas Completas**: Visualiza accuracy, precision, recall y F1-score
- **Matriz de Confusión**: Representación visual de los resultados de clasificación
- **Interfaz Moderna**: Diseño responsive con React y Tailwind CSS
- **Navegación Intuitiva**: Sistema de pestañas y enlaces rápidos
- **Información del Proyecto**: Sección "Acerca del Proyecto" con detalles académicos

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 19.2.0** - Biblioteca principal para la interfaz de usuario
- **Vite 7.1.12** - Herramienta de construcción y desarrollo
- **Tailwind CSS 3.4.18** - Framework de CSS para estilos
- **Lucide React** - Biblioteca de iconos
- **TypeScript** - Tipado estático para JavaScript

### Herramientas de Desarrollo
- **PostCSS** - Procesamiento de CSS
- **Autoprefixer** - Prefijos automáticos para CSS
- **ESLint** - Linting de código
- **Vite Plugin React** - Integración de React con Vite

## 📋 Prerrequisitos

- Node.js 18.0 o superior
- npm o yarn como gestor de paquetes

## 🔧 Instalación

1. **Clona el repositorio**
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd code
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Ejecuta el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Accede a la aplicación**
   Abre tu navegador y ve a: `http://localhost:5173`

## 📖 Uso del Sistema

### Predicción Individual

1. Selecciona la pestaña "Predicción Individual"
2. Completa el formulario con los 55 campos médicos requeridos
3. Selecciona el algoritmo de predicción (Random Forest, SVM, o Red Neuronal)
4. Haz clic en "Realizar Predicción"
5. Visualiza el resultado, nivel de confianza y probabilidades

### Predicción por Lotes

1. Selecciona la pestaña "Predicción por Lotes"
2. Haz clic en "Seleccionar Archivo" y elige un archivo CSV o XLSX
3. Selecciona el algoritmo de predicción
4. Haz clic en "Procesar Lote"
5. Visualiza:
   - Métricas del modelo (accuracy, precision, recall, F1-score)
   - Matriz de confusión
   - Tabla detallada con todas las predicciones

### Formato de Archivos para Lotes

#### Archivo CSV
```csv
edad,sexo,peso,altura,temperatura,...,target
25,1,70,175,37.5,...,0
30,0,65,160,38.2,...,1
```

#### Archivo Excel (.xlsx)
Las columnas deben seguir el mismo formato que el CSV, con encabezados en la primera fila.

**Notas importantes:**
- El archivo debe contener exactamente 55 variables predictoras
- La columna `target` es opcional para calcular métricas
- Todos los valores deben ser numéricos

## 🏗️ Estructura del Proyecto

```
code/
├── src/
│   ├── components/          # Componentes React
│   │   ├── AboutProject.jsx     # Información del proyecto
│   │   ├── BatchPrediction.jsx  # Predicción por lotes
│   │   ├── Header.jsx           # Encabezado
│   │   ├── IndividualPrediction.jsx # Predicción individual
│   │   ├── Results.jsx          # Visualización de resultados
│   │   └── TabNavigation.jsx    # Navegación por pestañas
│   ├── services/
│   │   └── mockApi.js          # API simulada para predicciones
│   ├── utils/
│   │   └── formConfig.js       # Configuración de formularios
│   ├── hooks/
│   │   └── usePrediction.js    # Hook personalizado para predicciones
│   ├── App.jsx             # Componente principal
│   ├── main.jsx            # Punto de entrada
│   └── index.css           # Estilos globales
├── public/                 # Archivos estáticos
├── package.json           # Dependencias y scripts
├── vite.config.js         # Configuración de Vite
├── tailwind.config.js     # Configuración de Tailwind
└── README.md             # Documentación
```

## 🎯 Funcionalidades Implementadas

### Algoritmos de Machine Learning
- **Random Forest**: Algoritmo de ensamble para clasificación robusta
- **SVM (Support Vector Machine)**: Clasificación con márgenes óptimos
- **Red Neuronal**: Perceptrón multicapa para patrones complejos

### Métricas de Evaluación
- **Accuracy**: Precisión general del modelo
- **Precision**: Precisión por clase
- **Recall**: Sensibilidad por clase
- **F1-Score**: Media armónica de precision y recall

### Visualizaciones
- Matriz de confusión interactiva
- Gráficos de métricas por algoritmo
- Tablas de resultados detalladas

## 🚀 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Construir para producción
npm run preview  # Vista previa de la build de producción
```

## 🔧 Configuración

### Variables de Entorno
El proyecto utiliza configuración por defecto. Para personalizar:

1. Crea un archivo `.env.local`
2. Define las variables necesarias
3. Reinicia el servidor de desarrollo

### Personalización de Estilos
Los estilos se pueden personalizar editando:
- `tailwind.config.js` - Configuración de Tailwind
- `src/index.css` - Estilos globales

## 🤝 Contribuciones

Este proyecto está diseñado para fines académicos. Para contribuir:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Notas Académicas

Este proyecto fue desarrollado como parte del curso de Análisis de Datos, demostrando:

- Implementación de interfaces de usuario modernas con React
- Integración de algoritmos de Machine Learning
- Manejo de datos y visualización de resultados
- Buenas prácticas de desarrollo frontend
- Diseño responsive y accesible

## ⚠️ Disclaimer

Este sistema es únicamente para fines educativos y de demostración. No debe utilizarse para diagnósticos médicos reales. Siempre consulte con profesionales médicos calificados para cualquier decisión relacionada con la salud.

## 📄 Licencia

Este proyecto está bajo la Licencia ISC. Ver el archivo `LICENSE` para más detalles.

## 👥 Autores

Desarrollado como proyecto académico para el curso de Análisis de Datos.

---

**Versión**: 1.0.0  
**Última actualización**: Enero 2025
