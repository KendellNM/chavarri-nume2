import React, { useState, useCallback } from 'react';
import { solveGauss } from './utilidades/gaussUtils';
import { solveGaussJordan } from './utilidades/gaussUtils';
import Matriz from '../../matriz/matriz';
import StepCard from './StepCard';

const Gauss = () => {
  const [size, setSize] = useState(2);
  const [customSize, setCustomSize] = useState('');
  const [matrix, setMatrix] = useState(Array(2).fill().map(() => Array(3).fill(0)));
  const MAX_EQUATIONS = 15;
  const [solution, setSolution] = useState(null);
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState('');
  const [method, setMethod] = useState('gauss'); // 'gauss' | 'gauss-jordan'

  const handleSizeChange = (e) => {
    const value = e.target.value;
    setCustomSize(value);
    
    const newSize = parseInt(value);
    if (!isNaN(newSize) && newSize >= 2) {
      if (newSize > MAX_EQUATIONS) {
        setError(`Máximo permitido: ${MAX_EQUATIONS} ecuaciones.`);
        setSize(MAX_EQUATIONS);
        setMatrix(Array(MAX_EQUATIONS).fill().map(() => Array(MAX_EQUATIONS + 1).fill(0)));
      } else {
        setError('');
        setSize(newSize);
        setMatrix(Array(newSize).fill().map(() => Array(newSize + 1).fill(0)));
      }
      setSolution(null);
      setSteps([]);
    }
  };

  const handleMatrixChange = useCallback((newMatrix) => {
    setMatrix(newMatrix);
    setError('');
  }, []);

  const gaussElimination = () => {
    try {
      setError('');
      const { solution: result, steps: newSteps } =
        method === 'gauss-jordan' ? solveGaussJordan(matrix) : solveGauss(matrix);
      setSolution(result);
      setSteps(newSteps);
    } catch (err) {
      setError(err.message);
      setSolution(null);
      setSteps([]);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight">Método de Eliminación Gaussiana</h1>
        <p className="text-sm text-gray-600 mt-1">Lleva la matriz aumentada a forma escalonada y resuelve por sustitución hacia atrás. También puedes usar Gauss-Jordan (RREF).</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800 mb-3">Configuración</h2>
            <div className="flex items-end flex-wrap gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Número de ecuaciones</label>
                <input
                  type="number"
                  value={customSize}
                  onChange={handleSizeChange}
                  min="2"
                  className="w-28 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej: 3"
                />
              </div>
              <div className="text-sm text-gray-600">{size} ecuación{size !== 1 ? 'es' : ''} con {size} incógnita{size !== 1 ? 's' : ''}</div>
            </div>
            <div className="mt-3">
              <label className="block text-sm font-medium mb-1">Método</label>
              <select value={method} onChange={(e) => setMethod(e.target.value)} className="p-2 border rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="gauss">Gauss (Eliminación)</option>
                <option value="gauss-jordan">Gauss-Jordan (RREF)</option>
              </select>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={gaussElimination} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Resolver</button>
              <button onClick={() => { setMatrix(Array(size).fill().map(() => Array(size + 1).fill(0))); setSolution(null); setSteps([]); setError(''); }} className="px-4 py-2 bg-gray-100 text-gray-800 rounded hover:bg-gray-200">Limpiar</button>
            </div>
            {error && (<div className="text-red-700 bg-red-50 border border-red-200 p-2 rounded text-sm mt-4">{error}</div>)}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800 mb-3">Matriz aumentada</h2>
            <p className="text-xs text-gray-500 mb-2">Coeficientes (X1..Xn) y términos independientes (b). Se admiten decimales con punto o coma.</p>
            <Matriz rows={size} cols={size + 1} onChange={handleMatrixChange} initialData={matrix} />
          </div>
        </div>
      </div>

      {(solution || steps.length > 0) && (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {solution && (
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <h2 className="text-base font-semibold text-gray-800 mb-3">Solución</h2>
                <div className="max-w-xs">
                  <table className="w-full text-sm border-separate border-spacing-0">
                    <tbody>
                      {solution.map((value, i) => (
                        <tr key={i}>
                          <td className="px-3 py-1.5 border-b border-gray-200">X<sub>{i + 1}</sub></td>
                          <td className="px-3 py-1.5 border-b border-gray-200 text-right font-mono tabular-nums">{value.toFixed(6)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {steps.length > 0 && (
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <h2 className="text-base font-semibold text-gray-800 mb-3">Pasos de la solución</h2>
                <div className="space-y-4">
                  {steps.map((step, i) => (<StepCard key={i} step={step} index={i} />))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Gauss;
