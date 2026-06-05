const pessoas = [
    { nome: "Ana", idade: 17 },
    { nome: "Carlos", idade: 25 },
    { nome: "Maria", idade: 19 }
];

function maioresDeIdade(pessoas) {
    return pessoas.filter(pessoa => pessoa.idade > 18);
}

console.log(maioresDeIdade(pessoas));