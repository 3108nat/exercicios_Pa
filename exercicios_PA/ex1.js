const aluno = {
    nome: "Natalie",
    idade: 16,
    curso: "Informática"
};

function apresentarAluno(aluno) {
    return `O aluno ${aluno.nome} tem ${aluno.idade} anos e cursa ${aluno.curso}.`;
}

console.log(apresentarAluno(aluno));