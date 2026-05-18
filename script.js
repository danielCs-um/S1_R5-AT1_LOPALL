let escolha;

do {
    // Exibe o menu e captura a opção digitada
    escolha = prompt(
        "Escolha uma opção:\n" +
        "1 - Inserir produto\n" +
        "2 - Listar produtos\n" +
        "3 - Sair"
    );

    // Verifica o que o usuário escolheu e exibe uma mensagem correspondente
    switch (escolha) {
        case "1":
            alert("Você escolheu: Inserir produto");
            break;
        case "2":
            alert("Você escolheu: Listar produtos");
            break;
        case "3":
            alert("Sistema encerrado");
            break;
        default:
            alert("Opção inválida! Tente novamente.");
            break;
    }

// Caso seja escolhido um número diferente de 1, 2 ou 3, ele fica repitindo infinitamente
} while (escolha !== "3");
alert("Sistema encerrado")
  