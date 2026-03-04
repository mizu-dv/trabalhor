const prompt = require("prompt-sync")();
let proximoId = 1;

function menu() {
    console.log("\n===== MENU =====");
    console.log("1 - Registrar aula");
    console.log("2 - Listar aulas");
    console.log("3 - Registrar pagamento");
    console.log("4 - Aulas pendentes");
    console.log("5 - Total recebido / pendente");
    console.log("6 - Sair");

    return prompt("escolha uma opção: ");
}

function main() {
    const sair = '6';
    let op = "";
    let aulas = [];
    while (op !== '6') {
        op = menu();
        if (op === "1") {
            console.log("Você Escolheu: Registrar aula");
            registrar_aula(aulas);
        } else if (op === "2") {
            console.log("Você Escolheu: Listar aula");
            exibir_aulas(aulas)
        } else if (op === "3") {
            console.log("Você Escolheu: Registrar pagamento");
            pagar(aulas)
        } else if (op === "4") {
            console.log("Você escolheu: Aulas pendentes")
            pendente(aulas)
        } else if (op === "5") {
            console.log("Você escolheu: Pagamento total recebido/pendente")
            recebido_pendente(aulas)
        } else if (op === "6") {
            console.log("Certo: Saindo do programa...");
        } else {
            console.log("Opção inválida! Tente novamente.");
        }
    }
}
main();

function registrar_aula(aulas) {
    console.log("\n-----Resgistrar_aula-----");

    const aluno = prompt('Nome do aluno: ')
    const materiaTexto = prompt('Qual é a materia (separe com espaçamentos): ')
    const materia = materiaTexto.split(' ')
    const data = prompt('data(dd/mm/aaaa): ')
   const valor = materia.length * 60; // R$60 por matéria

    const aula = {
        id: proximoId++,   // ← ID único gerado automaticamente
        aluno: aluno,
        materia: materia,
        data: data,
        valorTotal: valor, // total a cobrar (fixo, nunca muda)
        valorPago: 0,      // começa zerado
        pago: false
    };

    aulas.push(aula);
    console.log(`Aula registrada com sucesso! ID: ${aula.id}`);
}


function exibir_aulas(aulas) {
    if ( aulas.length === 0){
        console.log("Nunhuma aula regristada.");
        return;
    }
    for (let i = 0; i < aulas.length; i++) {
        console.log(`\n[ID: ${aulas[i].id}] Alunos: ${aulas[i].aluno}`);
        console.log('Matérias:');
        for (let j = 0; j < aulas[i].materia.length; j++) {
            console.log(` ${j + 1}. ${aulas[i].materia[j]}`);
        }
         console.log(`Data: ${aulas[i].data}`);
        console.log(`Valor total: R$${aulas[i].valorTotal}`);
        console.log(`Valor pago: R$${aulas[i].valorPago}`);
        console.log(`Pago: ${aulas[i].pago ? "sim" : "não"}`);
    }
}

function pagar(aulas) {
    if (aulas.length === 0){
        console.log("Nennhuma aula registrada.");
        return;
    }
     const idBuscado = parseInt(prompt("Digite o id da aulas para pagar: "));
     const aula = aulas.find(a => a.id === idBuscado);
     if(!aula){
        console.log("ID não encontrado");
        return;
     }
     if(aula.pago){
        console.log("Essa aula já foi totalmente paga.");
        return;
     }
     const restante = aula.valorTotal - aula.valorPago;
     console.log(`valor restante: R$${restante}`);
     const pagamento = parseFloat(prompt("Quanto vai pagar agora? R$"));

     if (pagamento <= 0 || pagamento > restante){
        console.log("Valor inválido.");
        return;
     }

     aula.valorPago += pagamento; // acumula o pagamento

     if(aula.valorPago >= aula.valorTotal){
        aula.pago = true;
        console.log("Pagamento concluído! aula totalmete paga.");
     } else {
        console.log(`Pagamento resgistrado. Ainda falta: R$${aula.valorTotal - aula.valorPago}`);
     }
}

function pendente(aulas) {
    let encontrou = false;
    for (let i = 0; i < aulas.length; i++) {
        if (!aulas[i].pago) {
            encontrou = true;
            const restante = aulas[i].valorTotal - aulas[i].valorPago;
            const aulasPendentes = restante / 60;
            console.log(`\n[ID: ${aulas[i].id}] ${aulas[i].aluno} — ${aulasPendentes} aula(s) pendente(s):`);
            for (let j = 0; j < aulasPendentes; j++) {
                console.log(`  aula nº ${j + 1}: ${aulas[i].materia[j]}`);
            }
        }
    }
    if (!encontrou) console.log("Não há aulas pendentes.");
}

function recebido_pendente(aulas) {
    if(aulas.length === 0){
        console.log("Nenhuma aula registrada.");
        return;
    }
    for (let i = 0; i < aulas.length; i++) {
        const pendente = aulas[i].valorTotal - aulas[i].valorPago; // sem modificar o original
       console.log(`\n[ID: ${aulas[i].id}] ${aulas[i].aluno}`);
        console.log(`  Total a cobrar: R$${aulas[i].valorTotal}`);
        console.log(`  Total pago:     R$${aulas[i].valorPago}`);
        console.log(`  Pendente:       R$${pendente}`);
    }
}
