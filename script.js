let dados =[];
let preco =0;

for(let i = 0; i< 5; i++){
    let produto;

    while(true) {
        produto= prompt("digite um produto");

        if(produto.trim() == "") {
            alert("invalido");
        }else {
            break;
        }
    }
    let valor;

    while(true) {
    valor = Number(prompt("digite o valor do produto escolhido"));
    if(isNaN(valor)){
        alert("Digite o número corretamente!");
    } else{
        break;
    }
 } 
}
 dados[i] = {
    produtoProduto: produto,
    precoProduto: preco

 }
let mensagem = "dados finais====\n\n";
for (let i = 0; i < dados.length; i++) {
   mensagem += "Produto: " + dados[i].produtoProduto + "\n";
   mensagem += "valor: " + dados[i].precoProduto + "\n";
   preco += dados[i].precoProduto;
}
mensagem += "final: R$ " + preco.toFixed(2) + "\n";
alert(mensagem);