import { intercambiarFilas } from './transformacionesElementales';

const deepClone = (m) => JSON.parse(JSON.stringify(m));

const validateAug = (A) => {
  if (!Array.isArray(A) || A.length === 0) throw new Error('Matriz inválida');
  const n = A.length;
  const cols = A[0].length;
  if (cols !== n + 1) throw new Error('La matriz aumentada debe tener n filas y n+1 columnas');
  for (let i = 0; i < n; i++) {
    if (!Array.isArray(A[i]) || A[i].length !== cols) throw new Error('Filas inconsistentes en la matriz');
    if (A[i].some(isNaN)) throw new Error('Por favor, complete todos los campos de la matriz');
  }
};

export const solveLU = (aug) => {
  validateAug(aug);
  const n = aug.length;
  const A = aug.map(r => r.slice(0, n));
  const b = aug.map(r => r[n]);
  const L = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  const U = Array.from({ length: n }, () => Array(n).fill(0));
  const steps = [];

  // Doolittle (sin pivoteo para simplicidad); se podría agregar pivoteo parcial si A[i][i] es cercano a 0
  for (let k = 0; k < n; k++) {
    // U[k][j]
    for (let j = k; j < n; j++) {
      let sum = 0;
      for (let s = 0; s < k; s++) sum += L[k][s] * U[s][j];
      U[k][j] = A[k][j] - sum;
    }
    if (Math.abs(U[k][k]) < 1e-12) throw new Error('Pivote nulo durante la descomposición LU');
    // L[i][k]
    for (let i = k + 1; i < n; i++) {
      let sum = 0;
      for (let s = 0; s < k; s++) sum += L[i][s] * U[s][k];
      L[i][k] = (A[i][k] - sum) / U[k][k];
    }
    const snapshot = Array.from({ length: n }, (_, i) => [...U[i], b[i]]);
    steps.push({ type: 'lu_step', matrix: snapshot, L: deepClone(L), U: deepClone(U) });
  }

  // Forward substitution Ly = b
  const y = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < i; j++) sum += L[i][j] * y[j];
    y[i] = b[i] - sum;
    const snapshot = Array.from({ length: n }, (_, r) => [...U[r], r === i ? y[i] : b[r]]);
    steps.push({ type: 'forward', matrix: snapshot });
  }

  // Back substitution Ux = y
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) sum += U[i][j] * x[j];
    x[i] = (y[i] - sum) / U[i][i];
    const snapshot = Array.from({ length: n }, (_, r) => [...U[r], r === i ? x[i] : y[r]]);
    steps.push({ type: 'backward', matrix: snapshot });
  }

  return { solution: x, steps, L, U };
};
