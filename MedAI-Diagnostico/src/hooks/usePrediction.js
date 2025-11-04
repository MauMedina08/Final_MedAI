import { useState } from 'react';
import { mockMLService } from '../services/mockApi';
// Importar parser XLSX para soportar archivos .xlsx/.xls
import * as XLSX from 'xlsx';

export const usePrediction = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const predictIndividual = async (data, modelType = 'logistic_regression') => {
    setLoading(true);
    setError(null);
    
    try {
      const requestData = {
        ...data,
        modelType
      };
      
      const result = await mockMLService.predictIndividual(requestData);
      
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message || 'Error en la predicción');
      setLoading(false);
      throw err;
    }
  };

  const predictBatch = async (file) => {
    setLoading(true);
    setError(null);

    try {
      let rows = [];
      const fileName = file.name || 'lote';

      // Parseo según extensión
      const lowerName = fileName.toLowerCase();
      if (lowerName.endsWith('.csv')) {
        const text = await readFile(file);
        rows = parseCSV(text);
      } else if (lowerName.endsWith('.xlsx') || lowerName.endsWith('.xls')) {
        const data = await file.arrayBuffer();
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        rows = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
      } else {
        throw new Error('Formato de archivo no soportado. Use CSV o XLSX.');
      }

      if (!rows || rows.length === 0) {
        throw new Error('El archivo está vacío o no se pudo leer.');
      }

      const result = await mockMLService.predictBatchFromRows(rows, fileName);
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message || 'Error en la predicción por lotes');
      setLoading(false);
      throw err;
    }
  };

  const getModelInfo = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await mockMLService.getModelInfo();
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message || 'Error obteniendo información del modelo');
      setLoading(false);
      throw err;
    }
  };

  return {
    predictIndividual,
    predictBatch,
    getModelInfo,
    loading,
    error
  };
};

// Función auxiliar para leer archivos
const readFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = (e) => reject(new Error('Error leyendo el archivo'))
    reader.readAsText(file)
  })
}

// Función auxiliar para parsear CSV
const parseCSV = (csvText) => {
  const lines = csvText.trim().split('\n')
  const headers = lines[0].split(',').map(h => h.trim())
  
  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim())
    const row = {}
    
    headers.forEach((header, index) => {
      const value = values[index]
      // Intentar convertir a número si es posible
      row[header] = isNaN(value) ? value : parseFloat(value)
    })
    
    return row
  })
}
