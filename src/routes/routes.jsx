import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Inicio from "@components/inicio";
import SistemasEcuaciones from "@components/metodos/sistemadeecuaciones/SistemasEcuaciones";

// Importaciones de métodos de sistemas de ecuaciones
import GaussSeidel from "@components/metodos/sistemadeecuaciones/GaussSeidel";
import Jacobi from "@components/metodos/sistemadeecuaciones/Jacobi";
import Cholesky from "@components/metodos/sistemadeecuaciones/Cholesky";
import Gauss from "@components/metodos/sistemadeecuaciones/Gauss";
import GaussJordan from "@components/metodos/sistemadeecuaciones/Gauss-Jordan";
import LU from "@components/metodos/sistemadeecuaciones/LU";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Inicio />,
      },
      {
        path: "/sistemas-ecuaciones",
        element: <SistemasEcuaciones />,
      },
      {
        path: "/gauss",
        element: <Gauss />,
      },
      {
        path: "/gauss-jordan",
        element: <GaussJordan />,
      },
      {
        path: "/gauss-seidel",
        element: <GaussSeidel />,
      },
      {
        path: "/jacobi",
        element: <Jacobi />,
      },
      {
        path: "/lu",
        element: <LU />,
      },
      {
        path: "/cholesky",
        element: <Cholesky />,
      },
    ],
  },
]);

export default router;
