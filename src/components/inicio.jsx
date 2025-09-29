import React from "react";
import { useNavigate } from "react-router-dom";

function Inicio() {
    const navigate = useNavigate();

    const categorias = [
        { 
            nombre: "Sistemas de Ecuaciones Lineales", 
            ruta: "/sistemas-ecuaciones",
            descripcion: "Resolución de sistemas de ecuaciones lineales mediante diferentes métodos numéricos",
            icon: "🧮"
        },
        { 
            nombre: "Optimización", 
            ruta: "/optimizacion",
            descripcion: "Métodos para encontrar valores máximos y mínimos de funciones",
            icon: "📈"
        },
        { 
            nombre: "Recta de Regresión", 
            ruta: "/regresion",
            descripcion: "Análisis de regresión lineal para encontrar patrones en conjuntos de datos",
            icon: "📊"
        },
        { 
            nombre: "Interpolación", 
            ruta: "/interpolacion",
            descripcion: "Métodos para estimar valores desconocidos dentro de un rango de datos conocidos",
            icon: "🔍"
        }
    ];

    const handleClick = (ruta) => {
        navigate(ruta);
    };

    return (
        <div className="p-6">
            <header className="text-center mb-12">
                <p className="text-lg text-gray-600">Selecciona una opción para comenzar</p>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mx-auto">
                {categorias.map((categoria, index) => (
                    <div 
                        key={index}
                        onClick={() => handleClick(categoria.ruta)}
                        className="rounded-xl shadow-md border overflow-hidden cursor-pointer transform transition-all duration-300 hover:shadow-lg hover:border-blue-200"
                    >
                        <div className="p-6 h-full flex flex-col">
                            <div className="flex items-start mb-4">
                                <span className="text-3xl mr-4">{categoria.icon}</span>
                                <div>
                                    <h2 className="text-xl font-semibold text-blue-700 mb-2">
                                        {categoria.nombre}
                                    </h2>
                                    <p className="text-gray-600">
                                        {categoria.descripcion}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t flex justify-end">
                                <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleClick(categoria.ruta);
                                    }}
                                    className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors duration-200"
                                >
                                    <span className="font-medium">Explorar</span>
                                    <svg 
                                        className="ml-2 h-4 w-4" 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        viewBox="0 0 20 20" 
                                        fill="currentColor"
                                    >
                                        <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Inicio;