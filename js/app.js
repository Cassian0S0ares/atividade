'use strict';

// Projeto 01 - você completará este arquivo ao longo dos exercícios 1, 2 e 3.

const contadorEl = document.querySelector('#contador');
const btnSomar = document.querySelector('#btn-somar');
const btnResetar = document.querySelector('#btn-resetar');
const mensagemContador = document.querySelector('#mensagem-contador');

const formOcorrencia = document.querySelector('#form-ocorrencia');
const equipamentoInput = document.querySelector('#equipamento');
const prioridadeSelect = document.querySelector('#prioridade');
const descricaoInput = document.querySelector('#descricao');
const erroForm = document.querySelector('#erro-form');

const filtroStatus = document.querySelector('#filtro-status');
const listaOcorrencias = document.querySelector('#lista-ocorrencias');
const listaVazia = document.querySelector('#lista-vazia');

let totalIntervencoes = 0;
let proximoId = 1;
const ocorrencias = [];

function atualizarContador() {

}

function registrarIntervencao() {
  // TODO EXERCÍCIO 1: incremente o estado e chame atualizarContador().
  totalIntervencoes = totalIntervencoes + 1;
  document.getElementById("contador").innerText = totalIntervencoes;
}

btnSomar.addEventListener('click', registrarIntervencao);

function resetarIntervencoes() {
  totalIntervencoes = 0;
  document.getElementById("contador").innerText = totalIntervencoes;
}
btnResetar.addEventListener('click', resetarIntervencoes);

function validarOcorrencia(equipamento, prioridade, descricao) {
  // TODO EXERCÍCIO 2: retorne uma mensagem de erro ou string vazia quando os dados forem válidos.
  
  return '';
}

function criarOcorrencia(equipamento, prioridade, descricao) {
  return {
    id: proximoId++,
    equipamento,
    prioridade,
    descricao,
    status: 'aberta'
  };
}

function renderizarOcorrencias() {
  // TODO EXERCÍCIO 2: limpe a lista, filtre os dados e crie os <li> via DOM.
  // TODO EXERCÍCIO 3: considere filtroStatus.value e inclua botão para concluir cada ocorrência.
}

function alternarStatus(id) {
  // TODO EXERCÍCIO 3: encontre a ocorrência pelo id, altere o status e renderize novamente.
}

// TODO EXERCÍCIO 1: registre listeners de click para btnSomar e btnResetar.
// TODO EXERCÍCIO 2: registre o listener submit do formulário e use event.preventDefault().
// TODO EXERCÍCIO 3: registre change no filtro e click na lista usando delegação de eventos.

mensagemContador.textContent = 'Abra js/app.js e implemente os TODOs na ordem indicada no README.';
