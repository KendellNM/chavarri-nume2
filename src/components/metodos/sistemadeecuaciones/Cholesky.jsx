import React, { useState, useCallback } from 'react';
import Matriz from '../../matriz/matriz';
import StepCard from './StepCard';
import { solveCholesky } from './utilidades/choleskyUtils';

function Cholesky() {
  const [size, setSize] = useState(2);
  const [customSize, setCustomSize] = useState('');
  const [matrix, setMatrix] = useState(Array(2).fill().map(() => Array(3).fill(0)));
  const [solution, setSolution] = useState(null);
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState('');
  const MAX_EQUATIONS = 15;

  const handleSizeChange = (e) => {
    const value = e.target.value;
    setCustomSize(value);
    const newSize = parseInt(value);
    if (!isNaN(newSize) && newSize >= 2) {
      const capped = Math.min(newSize, MAX_EQUATIONS);
      if (newSize > MAX_EQUATIONS) setError(`Máximo permitido: ${MAX_EQUATIONS} ecuaciones.`);
      else setError('');
      setSize(capped);
      setMatrix(Array(capped).fill().map(() => Array(capped + 1).fill(0)));
      setSolution(null);
      setSteps([]);
    }
  };

  const handleMatrixChange = useCallback((newMatrix) => {
    setMatrix(newMatrix);
    setError('');
  }, []);

  const handleSolve = () => {
    try {
      setError('');
      const { solution, steps } = solveCholesky(matrix);
      setSolution(solution);
      setSteps(steps);
    } catch (err) {
      setError(err.message);
      setSolution(null);
      setSteps([]);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      <h1 className="text-3xl font-extrabold mb-6 tracking-tight">Método de Cholesky</h1>

      <div className="mb-6">
        <div className="flex items-end flex-wrap gap-6">
          <div>
            <label className="block text-sm font-medium mb-1">Número de ecuaciones (mínimo 2):</label>
            <input type="number" value={customSize} onChange={handleSizeChange} min="2" className="w-28 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ej: 3" />
          </div>
          <div className="text-sm text-gray-600">{size} ecuación{size !== 1 ? 'es' : ''} con {size} incógnita{size !== 1 ? 's' : ''}</div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm font-medium mb-2">Ingrese la matriz aumentada (coeficientes y términos independientes):</p>
        <Matriz rows={size} cols={size + 1} onChange={handleMatrixChange} initialData={matrix} className="mb-4" />
        {error && (<div className="text-red-700 bg-red-50 border border-red-200 p-2 rounded text-sm mt-2">{error}</div>)}
      </div>

      <div className="flex gap-3 mb-6">
        <button onClick={handleSolve} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Resolver</button>
        <button onClick={() => { setMatrix(Array(size).fill().map(() => Array(size + 1).fill(0))); setSolution(null); setSteps([]); setError(''); }} className="px-4 py-2 bg-gray-100 text-gray-800 rounded hover:bg-gray-200">Limpiar</button>
      </div>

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
            {steps.map((step, i) => (<StepCard key={i} step={step} index={i} />))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Cholesky;