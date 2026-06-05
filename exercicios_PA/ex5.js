function contarOcorrencias(array) {
    let contador = {};

    for (let item of array) {
        contador[item] = (contador[item] || 0) + 1;
    }

    return contador;
}

console.log(contarOcorrencias(["a", "b", "a", "c", "b", "a"]));