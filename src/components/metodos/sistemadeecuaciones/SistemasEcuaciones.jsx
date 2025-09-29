import React from "react";
import { useNavigate } from "react-router-dom";

function SistemasEcuaciones() {
    const navigate = useNavigate();

    const metodos = [
        { nombre: "Método de Gauss", ruta: "/gauss" },
        { nombre: "Método de Gauss-Jordan", ruta: "/gauss-jordan" },
        { nombre: "Método de Gauss-Seidel", ruta: "/gauss-seidel" },
        { nombre: "Método de Jacobi", ruta: "/jacobi" },
        { nombre: "Descomposición LU", ruta: "/lu" },
        { nombre: "Método de Cholesky", ruta: "/cholesky" }
    ];

    const handleClick = (ruta) => {
        navigate(ruta);
    };

    return (
        <div className="py-12 px-4 sm:px-6 lg:px-8">
            <div className=" mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
                        Sistemas de Ecuaciones Lineales
                    </h1>
                    <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                        Selecciona un método para resolver sistemas de ecuaciones lineales
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {metodos.map((metodo, index) => (
                        <div 
                            key={index}
                            onClick={() => handleClick(metodo.ruta)}
                            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-200 cursor-pointer"
                        >
                            <div className="p-6 flex flex-col h-full">
                                <h2 className="text-xl font-semibold text-center text-gray-700 mb-4">
                                    {metodo.nombre}
                                </h2>
                                <div className="mt-auto text-center">
                                    <div className="inline-flex items-center text-blue-600 hover:text-blue-500">
                                        <span className="text-base font-medium">Ver método</span>
                                        <svg 
                                            className="ml-2 h-4 w-4" 
                                            xmlns="http://www.w3.org/2000/svg" 
                                            viewBox="0 0 20 20" 
                                            fill="currentColor"
                                        >
                                            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-5 text-center">
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H16a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
                        </svg>
                        Volver al inicio
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SistemasEcuaciones;
