import React from 'react';
import { 
    intercambiarFilas, 
    multiplicarFila, 
    sumarMultiploFila 
} from './transformacionesElementales';

/**
 * Componente de interfaz de usuario para aplicar transformaciones elementales a una matriz
 * @param {Object} props - Propiedades del componente
 * @param {Array<Array<number>>} props.matriz - Matriz actual
 * @param {Function} props.onMatrizChange - Callback cuando la matriz cambia
 */
const TransformacionesElementales = ({ 
    matriz = [], 
    onMatrizChange 
}) => {
    const filas = matriz?.length || 0;
    const [operacion, setOperacion] = React.useState('');
    const [fila1, setFila1] = React.useState(0);
    const [fila2, setFila2] = React.useState(1);
    const [escalar, setEscalar] = React.useState(1);

    const aplicarTransformacion = () => {
        try {
            let nuevaMatriz;
            
            switch(operacion) {
                case 'intercambiar':
                    nuevaMatriz = intercambiarFilas(matriz, fila1, fila2);
                    break;
                case 'multiplicar':
                    nuevaMatriz = multiplicarFila(matriz, fila1, parseFloat(escalar));
                    break;
                case 'sumar':
                    nuevaMatriz = sumarMultiploFila(
                        matriz, 
                        fila1,
                        fila2,
                        parseFloat(escalar)
                    );
                    break;
                default:
                    return;
            }
            
            onMatrizChange(nuevaMatriz);
        } catch (error) {
            alert(`Error: ${error.message}`);
        }
    };

    return (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Transformaciones Elementales</h3>
            
            <div className="space-y-4">
                <div className="flex flex-wrap gap-4 items-center">
                    <select 
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        value={operacion}
                        onChange={(e) => setOperacion(e.target.value)}
                    >
                        <option value="">Seleccione una operación</option>
                        <option value="intercambiar">Intercambiar filas</option>
                        <option value="multiplicar">Multiplicar fila por escalar</option>
                        <option value="sumar">Sumar múltiplo de fila</option>
                    </select>
                </div>

                {operacion && (
                    <div className="space-y-4">
                        <div className="flex flex-wrap gap-4 items-center">
                            <label className="block text-sm font-medium text-gray-700">
                                Fila 1 (0-{filas-1}):
                                <input 
                                    type="number" 
                                    min="0" 
                                    max={filas-1}
                                    value={fila1}
                                    onChange={(e) => setFila1(parseInt(e.target.value) || 0)}
                                    className="ml-2 w-16 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                />
                            </label>

                            {(operacion === 'intercambiar' || operacion === 'sumar') && (
                                <label className="block text-sm font-medium text-gray-700">
                                    {operacion === 'intercambiar' ? 'Fila 2' : 'Fila fuente'} (0-{filas-1}):
                                    <input 
                                        type="number" 
                                        min="0" 
                                        max={filas-1}
                                        value={fila2}
                                        onChange={(e) => setFila2(parseInt(e.target.value) || 0)}
                                        className="ml-2 w-16 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                    />
                                </label>
                            )}

                            {(operacion === 'multiplicar' || operacion === 'sumar') && (
                                <label className="block text-sm font-medium text-gray-700">
                                    Escalar:
                                    <input 
                                        type="number" 
                                        step="0.1"
                                        value={escalar}
                                        onChange={(e) => setEscalar(e.target.value)}
                                        className="ml-2 w-24 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                    />
                                </label>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={aplicarTransformacion}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Aplicar transformación
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TransformacionesElementales;
