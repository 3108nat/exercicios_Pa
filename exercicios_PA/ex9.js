const conta = {
    agencia: "1234",
    numeroConta: "56789",
    senha: "123",
    saldo: 780,
    historico: []
};

function validarAcesso(agencia, contaNum, senha) {
    return (
        agencia === conta.agencia &&
        contaNum === conta.numeroConta &&
        senha === conta.senha
    );
}

function exibirSaldo() {
    console.log(`Saldo: R$ ${conta.saldo}`);
}

function realizarSaque(valor) {

    if (valor > conta.saldo) {
        console.log("Saldo insuficiente!");
        return;
    }

    conta.saldo -= valor;
    conta.historico.push(`Saque de R$ ${valor}`);

    let notas100 = Math.floor(valor / 100);
    valor %= 100;

    let notas50 = Math.floor(valor / 50);
    valor %= 50;

    let notas20 = Math.floor(valor / 20);
    valor %= 20;

    let notas10 = Math.floor(valor / 10);

    console.log("Cédulas entregues:");
    console.log(`100: ${notas100}`);
    console.log(`50: ${notas50}`);
    console.log(`20: ${notas20}`);
    console.log(`10: ${notas10}`);
}

realizarSaque(380);