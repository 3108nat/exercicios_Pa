const carrinho = [
    { nome: "Caderno", quantidade: 2, preco: 15 },
    { nome: "Caneta", quantidade: 5, preco: 3 }
];

function totalCarrinho(carrinho) {
    let total = 0;

    for (let item of carrinho) {
        total += item.quantidade * item.preco;
    }

    return total;
}

console.log(totalCarrinho(carrinho));