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

export const solveCholesky = (aug) => {
  validateAug(aug);
  const n = aug.length;
  // Extraer A y b
  const A = aug.map(r => r.slice(0, n));
  const b = aug.map(r => r[n]);
  // Verificación básica de simetría (suave)
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (Math.abs(A[i][j] - A[j][i]) > 1e-9) {
        throw new Error('La matriz A debe ser simétrica (requerida para Cholesky)');
      }
    }
  }

  const L = Array.from({ length: n }, () => Array(n).fill(0));
  const steps = [];

  // Descomposición A = L * L^T
  for (let i = 0; i < n; i++) {
    for (let j = 0; j <= i; j++) {
      let sum = 0;
      for (let k = 0; k < j; k++) sum += L[i][k] * L[j][k];
      if (i === j) {
        const val = A[i][i] - sum;
        if (val <= 0) throw new Error('La matriz no es definida positiva (Cholesky)');
        L[i][j] = Math.sqrt(val);
      } else {
        L[i][j] = (A[i][j] - sum) / L[j][j];
      }
      const snapshot = Array.from({ length: n }, (_, r) => [...A[r], b[r]]);
      steps.push({ type: 'cholesky_decomp', matrix: snapshot, L: deepClone(L) });
    }
  }

  // Forward: L y = b
  const y = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let k = 0; k < i; k++) sum += L[i][k] * y[k];
    y[i] = (b[i] - sum) / L[i][i];
    const snapshot = Array.from({ length: n }, (_, r) => [...A[r], r === i ? y[i] : b[r]]);
    steps.push({ type: 'forward_chol', matrix: snapshot });
  }

  // Backward: L^T x = y
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let k = i + 1; k < n; k++) sum += L[k][i] * x[k];
    x[i] = (y[i] - sum) / L[i][i];
    const snapshot = Array.from({ length: n }, (_, r) => [...A[r], r === i ? x[i] : y[r]]);
    steps.push({ type: 'backward_chol', matrix: snapshot });
  }

  return { solution: x, steps, L };
};
