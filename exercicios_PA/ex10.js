const jogadores = [
    { nome: "Ana", pontos: 150 },
    { nome: "Carlos", pontos: 300 },
    { nome: "Maria", pontos: 220 }
];

function ranking(jogadores) {
    return jogadores.sort((a, b) => b.pontos - a.pontos);
}

console.log(ranking(jogadores));