/*
	OBJETIVO - quando clicarmos no botão temos que mostrar a imagem de fundo correspondente
	- passo 1 - dar um jeito de pegar o elemento HTML dos botões
	- passo 2 - dar um jeito de identificar o clique do usuário no botão
	- passo 3 - desmarcar o botão selecionado anterior
	- passo 4 - marcar o botão clicado como se estivesse selecionado
	- passo 5 - esconder a imagem anteriormente selecionada
	- passo 6 - fazer aparecer a imagem correspondente ao botão clicado
	- passo 7 - esconder a informação do dragão anteriormente selecionado
	- passo 8 - mostrar a informação do dragão referente ao botão clicado

	EXTRA - trocar de dragão com as setas do teclado e arrastando o dedo no celular
*/

// - passo 1 - dar um jeito de pegar o elemento HTML dos botões
const botoesCarrossel = document.querySelectorAll(".botao");
const imagens = document.querySelectorAll(".imagem");
const informacoes = document.querySelectorAll(".informacoes");

let indiceAtual = 0;

// - passo 2 - dar um jeito de identificar o clique do usuário no botão
botoesCarrossel.forEach((botao, indice) => {
  botao.addEventListener("click", () => {
    mostrarDragao(indice);
  });
});

function mostrarDragao(indice) {
  if (indice === indiceAtual) return;

  // - passo 3 - desmarcar o botão selecionado anterior
  desativarBotaoSelecionado();

  // - passo 4 - marcar o botão clicado como se estivesse selecionado
  marcarBotaoSelecionado(botoesCarrossel[indice]);

  // - passo 5 - esconder a imagem anteriormente selecionada
  esconderImagemAtiva();

  // - passo 6 - fazer aparecer a imagem correspondente ao botão clicado
  mostrarImagemDeFundo(indice);

  // - passo 7 - esconder a informação do dragão anteriormente selecionado
  esconderInformacoesAtivas();

  // - passo 8 - mostrar a informação do dragão referente ao botão clicado
  mostrarInformacoes(indice);

  indiceAtual = indice;
}

function marcarBotaoSelecionado(botao) {
  botao.classList.add("selecionado");
  botao.setAttribute("aria-pressed", "true");
}

function desativarBotaoSelecionado() {
  const botaoSelecionado = document.querySelector(".botao.selecionado");
  botaoSelecionado.classList.remove("selecionado");
  botaoSelecionado.setAttribute("aria-pressed", "false");
}

function mostrarImagemDeFundo(indice) {
  imagens[indice].classList.add("ativa");
}

function esconderImagemAtiva() {
  const imagemAtiva = document.querySelector(".imagem.ativa");
  imagemAtiva.classList.remove("ativa");
}

function mostrarInformacoes(indice) {
  informacoes[indice].classList.add("ativa");
}

function esconderInformacoesAtivas() {
  const informacoesAtiva = document.querySelector(".informacoes.ativa");
  informacoesAtiva.classList.remove("ativa");
}

// EXTRA - ir para o próximo ou para o anterior (volta ao começo no fim da lista)
function passarDragao(direcao) {
  const total = botoesCarrossel.length;
  mostrarDragao((indiceAtual + direcao + total) % total);
}

document.addEventListener("keydown", (evento) => {
  if (evento.key === "ArrowRight") passarDragao(1);
  if (evento.key === "ArrowLeft") passarDragao(-1);
});

let inicioToque = null;

document.addEventListener("touchstart", (evento) => {
  inicioToque = evento.changedTouches[0].clientX;
}, { passive: true });

document.addEventListener("touchend", (evento) => {
  if (inicioToque === null) return;
  const distancia = evento.changedTouches[0].clientX - inicioToque;
  inicioToque = null;

  if (Math.abs(distancia) < 50) return;
  passarDragao(distancia < 0 ? 1 : -1);
});
