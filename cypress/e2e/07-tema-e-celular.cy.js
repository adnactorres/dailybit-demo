describe("Tema escuro", () => {
  beforeEach(() => cy.abrirRelatorio());

  it("alterna entre claro e escuro", () => {
    cy.get("html").should("not.have.attr", "data-theme", "dark");
    cy.get("#themeBtn").should("have.attr", "aria-label").and("contain", "Mudar para o tema escuro");
    cy.trocarTema();
    cy.get("html").should("have.attr", "data-theme", "dark");
    cy.get("#themeBtn").should("have.attr", "aria-label").and("contain", "Mudar para o tema claro");
    cy.get("#themeBtn").click();
    cy.get("html").should("not.have.attr", "data-theme", "dark");
  });

  it("lembra o tema escolhido ao recarregar", () => {
    cy.trocarTema();
    cy.get("html").should("have.attr", "data-theme", "dark");
    cy.reload();
    cy.get("html").should("have.attr", "data-theme", "dark");
  });
});

describe("No celular", () => {
  beforeEach(() => {
    cy.viewport("iphone-x");
    cy.abrirRelatorio();
  });

  it("não cria rolagem horizontal em nenhuma aba", () => {
    ["Agenda", "Diário", "Indicadores", "Tarefas", "Estágio", "Acadêmico"].forEach((aba) => {
      cy.abrirAba(aba);
      cy.document().then((doc) => {
        expect(doc.documentElement.scrollWidth, `largura na aba ${aba}`).to.be.at.most(
          doc.documentElement.clientWidth
        );
      });
    });
  });

  it("o menu abre numa gaveta pelo semicírculo e fecha ao tocar fora", () => {
    cy.get(".md-tab").should("have.attr", "aria-expanded", "false").click();
    cy.get(".sbar.md-open").should("be.visible");
    // toca na área escura à direita da gaveta. O force evita um falso "coberto":
    // quando o Cypress reduz a tela de celular dentro da janela do computador,
    // ele calcula o ponto do clique em cima da gaveta.
    cy.get(".md-scrim.on").click("right", { force: true });
    cy.get(".sbar.md-open").should("not.exist");
  });

  it("o chat do Bit cabe na tela", () => {
    cy.get("#mascotBtn").click();
    cy.get("#bitChat").should("be.visible").then(($c) => {
      const r = $c[0].getBoundingClientRect();
      const largura = $c[0].ownerDocument.documentElement.clientWidth;
      expect(r.left).to.be.at.least(0);
      expect(r.right).to.be.at.most(largura);
    });
  });
});
