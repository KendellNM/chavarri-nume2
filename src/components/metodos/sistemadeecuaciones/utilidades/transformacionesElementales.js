
export const intercambiarFilas = (matriz, fila1, fila2) => {
    if (fila1 === fila2) return matriz.map(fila => [...fila]);
    
    const nuevaMatriz = matriz.map(fila => [...fila]);
    [nuevaMatriz[fila1], nuevaMatriz[fila2]] = [nuevaMatriz[fila2], nuevaMatriz[fila1]];
    
    return nuevaMatriz;
};

export const multiplicarFila = (matriz, fila, escalar) => {
    if (escalar === 0) {
        console.log("No puede ser multiplicado por 0")
    }
    
    return matriz.map((f, i) => 
        i === fila ? f.map(elemento => elemento * escalar) : [...f]
    );
};

export const sumarMultiploFila = (matriz, filaDestino, filaFuente, escalar) => {
    if (filaDestino === filaFuente && escalar === -1) {
        console.log("Esta operación haría que la fila se anule. Usa multiplicarFila con -1 en su lugar.");
    }
    
    return matriz.map((fila, i) => 
        i === filaDestino 
            ? fila.map((elemento, j) => 
                elemento + (matriz[filaFuente][j] * escalar)
              )
            : [...fila]
    );
};

export const encontrarPivote = (matriz, columna, filaInicio = 0) => {
    for (let i = filaInicio; i < matriz.length; i++) {
        if (matriz[i][columna] !== 0) {
            return i;
        }
    }
    return -1;
};

export const estaEnFormaEscalonada = (matriz) => {
    let ultimaColumnaConPivote = -1;
    
    for (let i = 0; i < matriz.length; i++) {
        const fila = matriz[i];
        let primerElementoNoNulo = -1;  
        
        for (let j = 0; j < fila.length; j++) {
            if (fila[j] !== 0) {
                primerElementoNoNulo = j;
                break;
            }
        }
        
        if (primerElementoNoNulo !== -1) {
            if (primerElementoNoNulo <= ultimaColumnaConPivote) {
                return false;
            }
            ultimaColumnaConPivote = primerElementoNoNulo;
        }
    }
    
    return true;
};

export const esTriangularSuperiorConUnos = (matriz) => {
    const filas = matriz.length;
    if (filas === 0) return false;
    const columnas = matriz[0].length;
    if (filas !== columnas) return false;

    for (let i = 0; i < filas; i++) {
        if (matriz[i][i] !== 1) {
            return false;
        }
        
        for (let j = 0; j < i; j++) {
            if (matriz[i][j] !== 0) {
                return false;
            }
        }
    }
    
    return true;
};