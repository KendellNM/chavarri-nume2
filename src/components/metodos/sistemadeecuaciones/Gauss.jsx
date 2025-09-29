import React, { useState, useCallback } from 'react';
import { intercambiarFilas, sumarMultiploFila } from './utilidades/transformacionesElementales';
import Matriz from '../../matriz/matriz';

const Gauss = () => {
  const [size, setSize] = useState(2);
  const [customSize, setCustomSize] = useState('');
  const [matrix, setMatrix] = useState(Array(2).fill().map(() => Array(3).fill(0)));
  const MAX_EQUATIONS = 15; // Límite práctico para evitar problemas de rendimiento
  const [solution, setSolution] = useState(null);
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState('');

  const handleSizeChange = (e) => {
    const value = e.target.value;
    setCustomSize(value);
    
    const newSize = parseInt(value);
    if (!isNaN(newSize) && newSize >= 2) {
      setSize(newSize);
      setMatrix(Array(newSize).fill().map(() => Array(newSize + 1).fill(0)));
      setSolution(null);
      setSteps([]);
      setError('');
    }
  };

  const handleMatrixChange = useCallback((newMatrix) => {
    setMatrix(newMatrix);
    setError('');
  }, []);

  const gaussElimination = () => {
    try {
      setError('');
      const n = matrix.length;
      let augmentedMatrix = matrix.map(row => [...row]);
      const newSteps = [];
      
      // Validar que no haya filas vacías
      for (let i = 0; i < n; i++) {
        if (augmentedMatrix[i].some(isNaN)) {
          throw new Error('Por favor, complete todos los campos de la matriz');
        }
      }
      
      // Forward elimination
      for (let i = 0; i < n; i++) {
        // Partial pivoting
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
          if (Math.abs(augmentedMatrix[k][i]) > Math.abs(augmentedMatrix[maxRow][i])) {
            maxRow = k;
          }
        }
        
        // Swap rows if necessary
        if (maxRow !== i) {
          augmentedMatrix = intercambiarFilas(augmentedMatrix, i, maxRow);
          newSteps.push({
            type: 'swap',
            row1: i,
            row2: maxRow,
            matrix: JSON.parse(JSON.stringify(augmentedMatrix))
          });
        }

        // Check for singular matrix
        const pivot = augmentedMatrix[i][i];
        if (Math.abs(pivot) < 1e-10) {
          throw new Error('El sistema no tiene solución única (matriz singular)');
        }

        // Eliminate other rows
        for (let j = i + 1; j < n; j++) {
          const factor = augmentedMatrix[j][i] / pivot;
          // R_j = R_j - factor * R_i
          augmentedMatrix = sumarMultiploFila(augmentedMatrix, j, i, -factor);
          newSteps.push({
            type: 'eliminate',
            targetRow: j,
            pivotRow: i,
            factor: factor,
            matrix: JSON.parse(JSON.stringify(augmentedMatrix))
          });
        }
      }

      // Back substitution
      const result = new Array(n).fill(0);
      for (let i = n - 1; i >= 0; i--) {
        let sum = 0;
        for (let j = i + 1; j < n; j++) {
          sum += augmentedMatrix[i][j] * result[j];
        }
        result[i] = (augmentedMatrix[i][n] - sum) / augmentedMatrix[i][i];
      }

      setSolution(result);
      setSteps(newSteps);
    } catch (err) {
      setError(err.message);
      setSolution(null);
      setSteps([]);
    }
  };


  const renderStep = (step, index) => {
    return (
      <div key={index} className="mb-4 p-4 border rounded">
        <div className="text-sm font-medium mb-2">
          Paso {index + 1}: {step.type === 'swap' 
            ? `Intercambiando fila ${step.row1 + 1} con fila ${step.row2 + 1}` 
            : `Eliminando fila ${step.targetRow + 1} usando fila ${step.pivotRow + 1} con factor ${step.factor.toFixed(2)}`}
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <tbody>
              {step.matrix.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="p-2 border text-center">
                      {cell.toFixed(4)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      <h1 className="text-2xl font-bold mb-6">Método de Eliminación Gaussiana</h1>
      
      <div className="mb-6">
        <div className="flex items-center space-x-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Número de ecuaciones (mínimo 2):
            </label>
            <input
              type="number"
              value={customSize}
              onChange={handleSizeChange}
              min="2"
              className="w-24 p-2 border rounded"
              placeholder="Ej: 3"
            />
          </div>
          <div className="text-sm text-gray-600 mt-6">
            {size} ecuación{size !== 1 ? 'es' : ''} con {size} incógnita{size !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm font-medium mb-2">
          Ingrese la matriz aumentada (coeficientes y términos independientes):
        </p>
        <Matriz 
          rows={size}
          cols={size + 1}
          onChange={handleMatrixChange}
          initialData={matrix}
          className="mb-4"
        />
        {error && (
          <div className="text-red-600 text-sm mt-2">
            {error}
          </div>
        )}
      </div>

      <button 
        onClick={gaussElimination}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mb-6"
      >
        Resolver
      </button>

      {solution && (
        <div className="my-8">
          <h2 className="text-xl font-semibold mb-4">Solución:</h2>
          <div className="max-w-xs">
            <table className="w-full border">
              <tbody>
                {solution.map((value, i) => (
                  <tr key={i}>
                    <td className="p-2 border">X<sub>{i + 1}</sub></td>
                    <td className="p-2 border">=</td>
                    <td className="p-2 border text-right">{value.toFixed(6)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {steps.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Pasos de la solución:</h2>
          <div className="space-y-4">
            {steps.map((step, i) => renderStep(step, i))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Gauss;
