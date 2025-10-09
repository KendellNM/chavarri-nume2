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

const computeError = (xNew, xOld) => {
  let maxErr = 0;
  for (let i = 0; i < xNew.length; i++) {
    maxErr = Math.max(maxErr, Math.abs(xNew[i] - xOld[i]));
  }
  return maxErr;
};

export const solveJacobiIter = (aug, { tol = 1e-6, maxIter = 100 } = {}) => {
  validateAug(aug);
  const n = aug.length;
  const A = aug.map(r => r.slice(0, n));
  const b = aug.map(r => r[n]);

  const xOld = new Array(n).fill(0);
  const steps = [];

  for (let iter = 1; iter <= maxIter; iter++) {
    const xNew = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        if (j !== i) sum += A[i][j] * xOld[j];
      }
      if (Math.abs(A[i][i]) < 1e-12) throw new Error('Cero en la diagonal (Jacobi)');
      xNew[i] = (b[i] - sum) / A[i][i];
    }
    const err = computeError(xNew, xOld);
    const snapshot = aug.map((r, idx) => [...r.slice(0, n), xNew[idx]]);
    steps.push({ type: 'jacobi_iter', iter, error: err, matrix: deepClone(snapshot) });
    if (err < tol) return { solution: xNew, steps };
    for (let i = 0; i < n; i++) xOld[i] = xNew[i];
  }

  return { solution: xOld, steps };
};

export const solveGaussSeidelIter = (aug, { tol = 1e-6, maxIter = 100 } = {}) => {
  validateAug(aug);
  const n = aug.length;
  const A = aug.map(r => r.slice(0, n));
  const b = aug.map(r => r[n]);

  const x = new Array(n).fill(0);
  const steps = [];

  for (let iter = 1; iter <= maxIter; iter++) {
    const xPrev = [...x];
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        if (j !== i) sum += A[i][j] * x[j];
      }
      if (Math.abs(A[i][i]) < 1e-12) throw new Error('Cero en la diagonal (Gauss-Seidel)');
      x[i] = (b[i] - sum) / A[i][i];
    }
    const err = computeError(x, xPrev);
    const snapshot = aug.map((r, idx) => [...r.slice(0, n), x[idx]]);
    steps.push({ type: 'seidel_iter', iter, error: err, matrix: deepClone(snapshot) });
    if (err < tol) return { solution: x, steps };
  }

  return { solution: x, steps };
};
