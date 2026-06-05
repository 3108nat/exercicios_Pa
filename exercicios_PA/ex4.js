const nomes = ["Ana", "Carlos", "Maria", "João"];

function buscarNome(nome) {
    return nomes.includes(nome);
}

console.log(buscarNome("Maria"));