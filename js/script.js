// ========== MENU DO CELULAR ==========
const botaoMenu = document.getElementById("botao-menu");
const menu = document.querySelector(".menu");

botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto");
});

// fecha o menu quando clica em um link
menu.addEventListener("click", function () {
  menu.classList.remove("aberto");
});


// ========== FILTRO DE PROJETOS ==========
const botoesFiltro = document.querySelectorAll(".filtros button");
const projetos = document.querySelectorAll(".projeto");

botoesFiltro.forEach(function (botao) {
  botao.addEventListener("click", function () {
    // deixa só o botão clicado verde
    botoesFiltro.forEach(function (b) {
      b.classList.remove("ativo");
    });
    botao.classList.add("ativo");

    const escolha = botao.textContent;

    // mostra ou esconde cada projeto
    projetos.forEach(function (projeto) {
      const tecnologias = projeto.dataset.tecnologias.split(" ");
      const mostrar = escolha === "Todos" || tecnologias.includes(escolha);
      projeto.hidden = !mostrar;
    });
  });
});


// ========== TEMA CLARO / ESCURO ==========
const botaoTema = document.getElementById("botao-tema");

botaoTema.addEventListener("click", function () {
  const html = document.documentElement;
  const novoTema = html.dataset.tema === "escuro" ? "claro" : "escuro";

  html.dataset.tema = novoTema;
  localStorage.setItem("tema", novoTema); // lembra a escolha na próxima visita
});
