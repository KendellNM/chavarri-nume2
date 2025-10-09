import { intercambiarFilas, sumarMultiploFila, multiplicarFila, encontrarPivote, estaEnFormaEscalonada } from './transformacionesElementales';

const deepClone = (m) => JSON.parse(JSON.stringify(m));

const validateMatrix = (A) => {
  if (!Array.isArray(A) || A.length === 0) throw new Error('Matriz inválida');
  const n = A.length;
  const cols = A[0].length;
  if (cols !== n + 1) throw new Error('La matriz aumentada debe tener n filas y n+1 columnas');
  for (let i = 0; i < n; i++) {
    if (!Array.isArray(A[i]) || A[i].length !== cols) throw new Error('Filas inconsistentes en la matriz');
    if (A[i].some(isNaN)) throw new Error('Por favor, complete todos los campos de la matriz');
  }
};

export const solveGauss = (inputMatrix) => {
  validateMatrix(inputMatrix);
  const n = inputMatrix.length;
  let M = inputMatrix.map(r => [...r]);
  const steps = [];

  // Eliminación hacia adelante
  for (let i = 0; i < n; i++) {
    const pivoteRow = encontrarPivote(M, i, i);
    if (pivoteRow === -1) throw new Error('El sistema no tiene solución única (columna sin pivote)');

    if (pivoteRow !== i) {
      M = intercambiarFilas(M, i, pivoteRow);
      steps.push({ type: 'swap', row1: i, row2: pivoteRow, matrix: deepClone(M) });
    }

    let pivot = M[i][i];
    if (Math.abs(pivot) < 1e-12) throw new Error('El sistema no tiene solución única (pivote nulo)');

    if (Math.abs(pivot - 1) > 1e-12) {
      const escalar = 1 / pivot;
      M = multiplicarFila(M, i, escalar);
      steps.push({ type: 'scale', row: i, factor: escalar, matrix: deepClone(M) });
    }

    for (let j = i + 1; j < n; j++) {
      const factor = M[j][i];
      if (Math.abs(factor) > 1e-12) {
        M = sumarMultiploFila(M, j, i, -factor);
      }
      steps.push({ type: 'eliminate', targetRow: j, pivotRow: i, factor, matrix: deepClone(M) });
    }
  }

  // Comprobación informativa
  steps.push({ type: 'echelonCheck', isEchelon: estaEnFormaEscalonada(M.map(r => r.slice(0, n))), matrix: deepClone(M) });

  // Sustitución hacia atrás
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) sum += M[i][j] * x[j];
    x[i] = (M[i][n] - sum) / M[i][i];
  }

  return { solution: x, steps };
};

export const solveGaussJordan = (inputMatrix) => {
  validateMatrix(inputMatrix);
  const n = inputMatrix.length;
  let M = inputMatrix.map(r => [...r]);
  const steps = [];

  // Paso 1: Forma escalonada con pivotes normalizados
  for (let i = 0; i < n; i++) {
    const pivoteRow = encontrarPivote(M, i, i);
    if (pivoteRow === -1) throw new Error('El sistema no tiene solución única (columna sin pivote)');

    if (pivoteRow !== i) {
      M = intercambiarFilas(M, i, pivoteRow);
      steps.push({ type: 'swap', row1: i, row2: pivoteRow, matrix: deepClone(M) });
    }

    let pivot = M[i][i];
    if (Math.abs(pivot) < 1e-12) throw new Error('El sistema no tiene solución única (pivote nulo)');

    if (Math.abs(pivot - 1) > 1e-12) {
      const escalar = 1 / pivot;
      M = multiplicarFila(M, i, escalar);
      steps.push({ type: 'scale', row: i, factor: escalar, matrix: deepClone(M) });
    }

    // Eliminar por debajo
    for (let j = i + 1; j < n; j++) {
      const factor = M[j][i];
      if (Math.abs(factor) > 1e-12) {
        M = sumarMultiploFila(M, j, i, -factor);
      }
      steps.push({ type: 'eliminate', targetRow: j, pivotRow: i, factor, matrix: deepClone(M) });
    }
  }

  // Paso 2: Eliminar por encima (RREF)
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i - 1; j >= 0; j--) {
      const factor = M[j][i];
      if (Math.abs(factor) > 1e-12) {
        M = sumarMultiploFila(M, j, i, -factor);
      }
      steps.push({ type: 'eliminateUp', targetRow: j, pivotRow: i, factor, matrix: deepClone(M) });
    }
  }

  // Solución directa desde RREF (identidad a la izquierda)
  const x = new Array(n).fill(0).map((_, i) => M[i][n]);

  return { solution: x, steps };
};
