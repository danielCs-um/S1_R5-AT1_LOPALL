
let soma = 0;
let contador = 0;
let numero;


do {
    
    numero = Number(prompt("Digite um número (ou 0 para parar):"));

    
    if (numero !== 0) {
        soma = soma + numero; 
        contador++;           
    }

} while (numero !== 0); 


let media = contador > 0 ? soma / contador : 0;


alert(
    `Resultados:\n\n` +
    ` Total de números inseridos: ${contador}\n` +
    ` Soma total: ${soma}\n` +
    ` Média: ${media}`
);
  