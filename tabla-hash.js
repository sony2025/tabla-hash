//  Implementa una tabla hash con una función hash simple que permita 
//  insertar, buscar y eliminar pares clave-valor.

class TablaHash {
    constructor(tamaño = 53) {
        this.tamaño = tamaño;
        this.tabla = new Array(tamaño);
    }

    // Función hash simple que convierte una clave en un índice
    _hash(clave) {
        let hash = 0;
        for (let i = 0; i < clave.length; i++) {
            hash += clave.charCodeAt(i);
        }
        return hash % this.tamaño;
    }

    // Inserta un par clave-valor en la tabla hash
    insertar(clave, valor) {
        const indice = this._hash(clave);
        if (!this.tabla[indice]) {
            this.tabla[indice] = [];
        }
        
        // Verificar si la clave ya existe y actualizarla
        for (let i = 0; i < this.tabla[indice].length; i++) {
            if (this.tabla[indice][i][0] === clave) {
                this.tabla[indice][i][1] = valor;
                return;
            }
        }
        
        // Si no existe, agregar nueva entrada
        this.tabla[indice].push([clave, valor]);
    }

    // Buscar un valor por su clave
    obtener(clave) {
        const indice = this._hash(clave);
        if (this.tabla[indice]) { 
            for (let i = 0; i < this.tabla[indice].length; i++) {
                if (this.tabla[indice][i][0] === clave) {
                    return this.tabla[indice][i][1];
                }
            }
        }
        return undefined;
    }

    // Eliminar un par clave-valor por su clave
    eliminar(clave) { 
        const indice = this._hash(clave);
        if (this.tabla[indice]) {
            for (let i = 0; i < this.tabla[indice].length; i++) {
                if (this.tabla[indice][i][0] === clave) {
                    this.tabla[indice].splice(i, 1);
                    return true;
                }
            }
        }
        return false;
    }
}

// Ejemplo de uso y pruebas
const tabla = new TablaHash();

// Insertar elementos
tabla.insertar("FL", "Florida");
tabla.insertar("CO", "Colorado");
tabla.insertar("WA", "Washington");
tabla.insertar("TX", "Texas");
tabla.insertar("NY", "New York");

// Probar obtener elementos
console.log("=== Pruebas de obtener ===");
console.log(tabla.obtener("FL")); // Output: Florida
console.log(tabla.obtener("CO")); // Output: Colorado
console.log(tabla.obtener("WA")); // Output: Washington
console.log(tabla.obtener("TX")); // Output: Texas
console.log(tabla.obtener("NY")); // Output: New York

// Probar actualizar elemento existente
console.log("\n=== Prueba de actualización ===");
tabla.insertar("CO", "Colorado Springs");
console.log(tabla.obtener("CO")); // Output: Colorado Springs

// Probar eliminar elemento
console.log("\n=== Pruebas de eliminar ===");
console.log("Eliminando FL:", tabla.eliminar("FL")); // Output: true
console.log(tabla.obtener("FL")); // Output: undefined
console.log("Intentando eliminar FL otra vez:", tabla.eliminar("FL")); // Output: false

// Probar elemento inexistente
console.log("\n=== Prueba de elemento inexistente ===");
console.log(tabla.obtener("XX")); // Output: undefined