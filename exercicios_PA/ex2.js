const produtos = [
    { nome: "Mouse", preco: 30 },
    { nome: "Teclado", preco: 80 },
    { nome: "Monitor", preco: 500 }
];

function filtrarProdutos(produtos) {
    return produtos.filter(produto => produto.preco > 50);
}

console.log(filtrarProdutos(produtos));