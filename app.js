// Crear array vacío
let lista = [];

// Solicitar 3 números
for (let i = 0; i < 3; i++) {

    let num = parseFloat(prompt(`Ingrese el número ${i + 1}:`));

    lista.push(num);
}

// Mostrar array original
console.log("Array original:", lista);

// Ordenamiento Burbuja
let n;

do {

    n = 0;

    for (let i = 0; i < lista.length - 1; i++) {

        if (lista[i] > lista[i + 1]) {

            let aux = lista[i];

            lista[i] = lista[i + 1];

            lista[i + 1] = aux;

            n++;
        }
    }

} while (n != 0);

// Mostrar array ordenado
console.log("Array ordenado:", lista);

// Obtener menor y mayor
let menor = lista[0];

let mayor = lista[lista.length - 1];

// Validar si todos son iguales
if (menor === mayor) {

    alert("Los tres números son iguales");

    console.log("Los tres números son iguales");

} else {

    alert(`Menor: ${menor} | Mayor: ${mayor}`);

    console.log(`Menor: ${menor}`);

    console.log(`Mayor: ${mayor}`);
}