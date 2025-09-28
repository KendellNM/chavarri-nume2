import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Inicio from '../components/inicio';
import GaussSeidel from '../components/metodos/sistemadeecuaciones/GaussSeidel';
import Jacobi from '../components/metodos/sistemadeecuaciones/Jacobi';
import Cholesky from '../components/metodos/sistemadeecuaciones/Cholesky';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Inicio />
      },
      {
        path: "/sistemas/gauss-seidel",
        element: <GaussSeidel />
      },
      {
        path: "/sistemas/jacobi",
        element: <Jacobi />
      },
      {
        path: "/sistemas/cholesky",
        element: <Cholesky />
      }
    ]
  }
]);

export default router;