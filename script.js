let numeros = [];

for (let i = 0; i < 5; i++){

    while (true) {
        numeros[i] =Number( prompt("digite um número:"));

        if (isNaN(numeros[i])) {
            alert("voce nao digitou um número")

        } else {
            break;
        }

    }

}

let mensagem = "números: \n\n";

 for (let i = 0; i < numeros.length; i++) {
    mensagem += ":" + numeros[i] + "\n";
}
alert (mensagem)