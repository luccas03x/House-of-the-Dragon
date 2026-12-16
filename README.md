<h1 align="center">House of the Dragon</h1>
<p align="center"><i>Um carrossel com os dragões de House of the Dragon, feito com HTML, CSS e JavaScript puro</i></p>

<p align="center">
  <img src="readme/banner.jpg" alt="Telas do site: o Caraxes no computador e a Syrax e a Vhagar no celular" width="100%">
</p>

<p align="center">
  <a href="https://luccas03x.github.io/House-of-the-Dragon/"><b>🔗 Acessar o site no navegador</b></a>
</p>

---

## 📌 Sobre o projeto

Este site apresenta sete dragões do universo de **House of the Dragon**: **Balerion, Syrax, Arrax, Caraxes, Seasmoke, Vermax e Vhagar**. Cada um tem uma imagem de fundo em tela cheia, o nome escrito com a fonte da série e uma pequena descrição sobre quem o montou e o que ele fez.

Ele foi feito em **2024**, durante a **Semana do Zero ao Programador Contratado**, do **Dev em Dobro**, para praticar a manipulação do DOM com JavaScript.

O site tem:

- **Carrossel** com os 7 dragões, trocados pelos botões na parte de baixo da tela
- **Imagem de fundo em tela cheia** com transição suave e um degradê para o texto ficar legível
- **Fonte no estilo de Game of Thrones** nos nomes dos dragões
- **Navegação pelo teclado**, com as setas ← e →
- **Gesto de arrastar** para os lados no celular
- **Layout responsivo**, pensado também para o celular

## ⚙️ Como funciona

O JavaScript segue a mesma lógica em todos os cliques:

1. Pega os botões, as imagens e os textos da página.
2. Identifica em qual botão a pessoa clicou.
3. Desmarca o botão que estava selecionado e marca o novo.
4. Esconde a imagem e o texto do dragão anterior.
5. Mostra a imagem e o texto do dragão escolhido.

Como os botões, as imagens e os textos estão na mesma ordem no HTML, a posição do botão clicado já diz qual imagem e qual texto mostrar.

## 🛠️ Tecnologias

- **HTML5**
- **CSS3** (Flexbox, `@font-face`, animações e media queries)
- **JavaScript** puro
- **Google Fonts** (Poppins)
- **GitHub Pages** para a publicação

## ▶️ Como executar

### No navegador

É só abrir o [link do site](https://luccas03x.github.io/House-of-the-Dragon/).

### No computador

Baixe o repositório (botão **Code → Download ZIP**), extraia a pasta e abra o arquivo `index.html` no navegador. Não precisa instalar nada.

## 📁 Organização das pastas

| Pasta | O que tem |
|---|---|
| `index.html` | Estrutura da página, com as imagens, os textos e os botões |
| `src/css/` | Reset, estilos da página e regras do layout responsivo |
| `src/js/` | Lógica do carrossel |
| `src/imagens/` | Imagens de fundo de cada dragão |
| `src/fontes/` | Fonte no estilo de Game of Thrones |
| `readme/` | Banner deste README |

## 📄 Aviso

Projeto de estudo, sem fins comerciais. House of the Dragon, Game of Thrones e os nomes dos personagens pertencem à HBO e a George R. R. Martin, e foram usados apenas para fins educacionais.
