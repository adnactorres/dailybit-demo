// Comandos reaproveitados pelos testes.
// Os dados da demo são fictícios e as datas acompanham o dia de hoje,
// por isso os testes evitam datas fixas e leem a data da própria página.

// Abre a demo já carregada, com o tema claro e sem estado salvo.
Cypress.Commands.add("abrirRelatorio", () => {
  cy.clearLocalStorage();
  cy.visit("index.html");
  cy.get("#p-resumo").should("be.visible");
  cy.get("#agn h2").should("not.be.empty");
});

// No celular o menu fica numa gaveta lateral, aberta pelo semicírculo com os bits.
// No computador a barra lateral já está aberta e este comando não faz nada.
Cypress.Commands.add("abrirMenu", () => {
  cy.get("body").then(($b) => {
    if ($b.hasClass("md-on") && !$b.find(".sbar.md-open").length) {
      cy.get(".md-tab").click();
      cy.get(".sbar.md-open").should("be.visible");
    }
  });
});

// Clica numa aba do menu pelo texto (Agenda, Diário, ..., Como foi feito, SQL).
Cypress.Commands.add("abrirAba", (nome) => {
  cy.abrirMenu();
  cy.get("nav.tabs [role=tab]").contains(new RegExp(`^${nome}$`)).click();
  // no celular a gaveta fecha sozinha depois da escolha
  cy.get("body").then(($b) => {
    if ($b.hasClass("md-on")) cy.get(".sbar.md-open").should("not.exist");
  });
});

// As páginas de bastidores (Como foi feito, O Bit, SQL, Próximas automações) ficam no mesmo menu.
Cypress.Commands.add("abrirBastidores", (nome) => {
  cy.abrirAba(nome);
});

// Garante que só o painel indicado está visível.
Cypress.Commands.add("painelVisivel", (id) => {
  cy.get(`#p-${id}`).should("be.visible");
  cy.get(".pane:visible").should("have.length", 1);
});

// Lê o contador do Diário ("11 de 35 dias" ou "35 dias registrados") e devolve os dois números.
Cypress.Commands.add("contadorDiario", () => {
  return cy
    .get("#count")
    .invoke("text")
    .then((t) => {
      const f = t.match(/(\d+) de (\d+)/);
      if (f) return { mostrados: Number(f[1]), total: Number(f[2]) };
      const n = Number(t.match(/(\d+)/)[1]);
      return { mostrados: n, total: n };
    });
});

// Escolhe uma opção num dos filtros do Diário (Time, Cliente ou Tipo de atividade).
Cypress.Commands.add("filtrar", (filtro, opcao) => {
  cy.get("#dfPanel").then(($p) => {
    if ($p.is(":hidden")) cy.get("#dfBtn").click();
  });
  cy.get(`.df-trig[data-lab="${filtro}"]`).click();
  cy.get("#dfMenu [role=option]").contains(new RegExp(`^${opcao}$`)).click();
});

// Abre o cadastro de um dia pelo botão "+ Cadastrar" do cartão Meu reporte, na Agenda.
Cypress.Commands.add("abrirCadastro", () => {
  cy.get("#agn [data-agnnew=dia]").click();
  cy.painelVisivel("cadastrar");
});

// O botão de tema fica na barra lateral (no celular, dentro da gaveta).
Cypress.Commands.add("trocarTema", () => {
  cy.abrirMenu();
  cy.get("#themeBtn").click();
});
