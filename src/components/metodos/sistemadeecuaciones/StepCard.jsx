import React from 'react';

const numberToFixed = (value, digits = 4) => {
  if (typeof value !== 'number' || !isFinite(value)) return String(value);
  return Number(value).toFixed(digits);
};

const StepCard = ({ step, index }) => {
  const title = (() => {
    switch (step.type) {
      case 'swap':
        return `Intercambiando fila ${step.row1 + 1} con fila ${step.row2 + 1}`;
      case 'scale':
        return `Normalizando fila ${step.row + 1} multiplicando por ${numberToFixed(step.factor, 4)}`;
      case 'eliminate':
        return `Eliminando fila ${step.targetRow + 1} usando fila ${step.pivotRow + 1} con factor ${numberToFixed(step.factor, 4)}`;
      case 'eliminateUp':
        return `Eliminación hacia arriba en fila ${step.targetRow + 1} usando fila ${step.pivotRow + 1} con factor ${numberToFixed(step.factor, 4)}`;
      case 'echelonCheck':
        return `Comprobación de forma escalonada: ${step.isEchelon ? 'Correcta' : 'No cumple'}`;
      case 'lu_step':
        return 'Actualización de L y U (paso LU)';
      case 'forward':
        return 'Sustitución hacia adelante';
      case 'backward':
        return 'Sustitución hacia atrás';
      case 'jacobi_iter':
        return `Iteración Jacobi #${step.iter}`;
      case 'seidel_iter':
        return `Iteración Gauss-Seidel #${step.iter}`;
      case 'cholesky_decomp':
        return 'Actualización de matriz L (Cholesky)';
      case 'forward_chol':
        return 'Sustitución hacia adelante (Cholesky)';
      case 'backward_chol':
        return 'Sustitución hacia atrás (Cholesky)';
      default:
        return 'Paso';
    }
  })();

  return (
    <div className="mb-4 p-4 border rounded-lg bg-white shadow-sm">
      <div className="text-sm font-medium mb-3 text-gray-800">Paso {index + 1}: {title}</div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-separate border-spacing-0">
          <tbody>
            {step.matrix.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className="px-3 py-1.5 border-b border-gray-200 text-right font-mono tabular-nums text-gray-800"
                  >
                    {numberToFixed(cell, 4)}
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

export default StepCard;
