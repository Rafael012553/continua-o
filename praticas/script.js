let numeroSecreto; // o número que o jogador precisa adivinhar
let contadorDechances = 1; // Começa na primeira chance 
const MAX_CHANCES = 10; // Número máximo de chances

const campoPalpite = document.querySelector('#campoPalpite');
const botaoEnviarPalpite = document.querySelector('#botaoEnviarPalpite');
const botaoReiniciar = document.querySelector('#botaoReiniciar');

const mensagemElemente = document.querySelector('.mensagem');
const palpitesAnterioresElement = document.querySelector('.palpites-anteriores');
const dicaElement = document.querySelector('.dica');
const chancesRestantesElemente = document.querySelector('#chancesRestanates');

let listaDePalpites = []; // Array para guarda os palpites que o jogador já deu

function iniciarJogo() {
   // Gerar um novo número secreto (entre 1 e 100)
  // Math.random() gera um número entre 0 (inclusive) e 1 (exclusive)
 // Multiplicamos por 100 para ter entre 0 e 99.99...
//
}