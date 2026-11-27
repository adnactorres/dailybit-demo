describe("Página de SQL", () => {
  beforeEach(() => {
    cy.abrirRelatorio();
    cy.abrirBastidores("SQL");
  });

  it("roda a consulta padrão e mostra os dias por cliente", () => {
    cy.get("#qRun").click();
    cy.get("#qStatus").should("have.text", "5 linhas");
    cy.get("#qOut tr").should("have.length", 6); // cabeçalho + 5 clientes
    cy.get("#qOut").should("contain", "UFVS");
  });

  it("o resultado só aparece depois de executar", () => {
    cy.get("#qOut").should("not.be.visible");
    cy.get("#qStatus").should("have.text", "");
    cy.get("#qRun").click();
    cy.get("#qOut").should("be.visible").and("have.class", "on");
  });

  it("cada consulta pronta preenche o editor e roda ao executar", () => {
    cy.get("#qPre button").should("have.length", 3).each(($b) => {
      cy.wrap($b).click();
      cy.wrap($b).should("have.attr", "aria-pressed", "true");
      cy.get("#qSql").invoke("val").should("match", /^\s*SELECT/i);
      cy.get("#qOut").should("not.be.visible");
      cy.get("#qRun").click();
      cy.get("#qStatus").invoke("text").should("match", /\d+ linhas?/);
    });
  });

  ["DELETE FROM dias", "SELEC errado", "SELECT 1; DROP TABLE dias"].forEach((sql) => {
    it(`recusa o que não é uma única consulta SELECT: "${sql}"`, () => {
      cy.get("#qSql").clear().type(sql, { parseSpecialCharSequences: false });
      cy.get("#qRun").click();
      cy.get("#qStatus").should("have.text", "Use uma única consulta SELECT.");
    });
  });
});
