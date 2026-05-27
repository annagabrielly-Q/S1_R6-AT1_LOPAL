
personagem = {};

while (true) {
    personagem.nome = prompt("digite o nome de algum personagem");

    if (personagem.nome.trim() == "") {
        alert("invalido, digite corretamente");
    } else {
        break;
    }
}

while (true) {

    personagem.obra = prompt("de onde ele pertence");
    if (personagem.obra.trim() == "") {
        alert("invalido, digite corretamente");
    } else {
        break;
    }
}

while (true) {

    personagem.tipo = prompt("qual o tipo da obra?")
    if (personagem.tipo.trim() == "") {
        alert("invalido, digite corretamente");
    } else {
        break;
    }
}

let mensagem = "informações:===\n"
mensagem += "personagem: " + personagem.nome + "\n";
mensagem += "obra: " + personagem.obra + "\n";
mensagem += "tipo: " + personagem.tipo + "\n";

alert(mensagem)


