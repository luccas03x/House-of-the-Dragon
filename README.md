<h1 align="center">🐉 House of the Dragon</h1>

<p align="center">
  Um carrossel com os dragões de House of the Dragon: você escolhe o dragão e o fundo, o nome e a história dele mudam na hora.
</p>

<p align="center">
  <a href="https://luccas03x.github.io/House-of-the-Dragon/"><strong>Acessar o site »</strong></a>
</p>

<p align="center">
  <img alt="Prévia do site: o Caraxes no computador e a Syrax e a Vhagar no celular" src="./readme/banner.jpg" width="80%">
</p>

## 📌 Sobre

Esse é um site feito só com HTML, CSS e JavaScript, sem nenhuma biblioteca. Fiz ele em 2024, durante a **Semana do Zero ao Programador Contratado**, do canal [Dev em Dobro](https://www.youtube.com/@DevemDobro), e depois fui acrescentando coisas que não tinham na aula.

O site mostra sete dragões: **Balerion, Syrax, Arrax, Caraxes, Seasmoke, Vermax e Vhagar**.

Como usar:

- 🔘 Clique nas bolinhas da parte de baixo para trocar de dragão
- ⬅️➡️ Ou use as setas `←` e `→` do teclado
- 👆 No celular, dá para arrastar o dedo para os lados

## ✨ Funcionalidades

- **Imagem de fundo em tela cheia** para cada dragão, com uma transição suave na troca.
- **Nome e descrição** de cada dragão, trocando junto com a imagem.
- **Fonte no estilo de Game of Thrones** nos nomes dos dragões.
- **Degradê escuro** por cima da imagem, para o texto ficar legível.
- **Layout responsivo**, que se ajusta ao computador, ao tablet e ao celular.

## ➕ O que eu acrescentei

Na aula, o carrossel funcionava só clicando nas bolinhas. A partir daí, eu acrescentei:

- **Navegação pelo teclado** com as setas `←` e `→`, voltando para o começo quando chega no último dragão.
- **Gesto de arrastar** para os lados no celular.
- **Texto mais legível no celular**, com um degradê mais escuro e sombra nas letras.
- **Acessibilidade:** cada bolinha diz o nome do seu dragão para leitores de tela e mostra um contorno quando é selecionada pelo teclado.
- **Imagens mais leves:** troquei os PNGs por JPGs, e o site caiu de 5,8 MB para cerca de 2 MB.
- **Ícone** na aba do navegador.
- **Correções:** o JavaScript procurava a imagem ativa só pela classe `.ativa`, e funcionava apenas porque as imagens vinham antes dos textos no HTML. Agora ele procura `.imagem.ativa` e `.botao.selecionado`. Também corrigi alguns erros de digitação nas descrições.

## 🛠️ Tecnologias

- HTML
- CSS
- JavaScript
- Git e GitHub
- GitHub Pages (hospedagem)

## 🧠 O que eu aprendi

- Selecionar elementos da página com `querySelector` e `querySelectorAll`
- Percorrer uma lista de elementos com `forEach`, usando o **índice** para ligar cada botão à sua imagem e ao seu texto
- Mostrar e esconder elementos adicionando e removendo classes (`classList.add` e `classList.remove`)
- Separar o código em **funções** pequenas, cada uma com uma tarefa
- Usar uma **fonte própria** com `@font-face`
- Fazer uma imagem cobrir a tela inteira com `object-fit: cover`
- Criar um degradê por cima da imagem com `linear-gradient` e o pseudo-elemento `:after`
- Fazer uma **animação** simples com `@keyframes`
- Deixar o site **responsivo** com media queries
- Ouvir eventos de **teclado** e de **toque** (`keydown`, `touchstart` e `touchend`)
- Publicar um site com o GitHub Pages

## 🙏 Créditos

Projeto base criado pelo canal [**Dev em Dobro**](https://www.youtube.com/@DevemDobro), dos irmãos Ricardo e Roberto, na **Semana do Zero ao Programador Contratado**. As imagens dos dragões e a fonte também vieram do material da aula.

House of the Dragon, Game of Thrones e os nomes dos personagens pertencem à **HBO** e a **George R. R. Martin**. Esse é um projeto de estudo, sem fins comerciais.
