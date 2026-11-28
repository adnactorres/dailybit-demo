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

  // a demo só lê os dados: nada de JavaScript embutido, arquivos, parâmetros ou INTO
  [
    ["SELECT ``document.title`` AS t", /crases/],
    ["SELECT * FROM (SELECT ``1+1`` AS a)", /crases/],
    ["SELECT * INTO CSV('dias.csv') FROM dias", /INTO/],
    ["SELECT * FROM dias INTO dias", /INTO/],
    ["SELECT * FROM CSV('dias.csv')", /função CSV/],
    ["SELECT * FROM ?", /\?/],
    ["SELECT titulo->length FROM dias", /->/],
    // comentários não escondem nada do filtro
    [`SELECT /* ' */ "a"->constructor->name /* ' */ AS t`, /->/],
    ["SELECT /* ' */ ``1+1`` /* ' */ AS t", /crases/],
  ].forEach(([sql, msg]) => {
    it(`recusa o que não é só leitura: "${sql}"`, () => {
      cy.get("#qSql").clear().type(sql, { parseSpecialCharSequences: false });
      cy.get("#qRun").click();
      cy.get("#qStatus").should("have.class", "err").invoke("text").should("match", msg);
      cy.get("#qOut").should("be.empty");
    });
  });

  it("aceita consultas de leitura com JOIN, subconsulta e texto entre aspas", () => {
    [
      "SELECT d.dia FROM dias d JOIN validacoes v ON d.dia = v.dia",
      "SELECT * FROM dias WHERE dia IN (SELECT dia FROM validacoes)",
      "SELECT UPPER(titulo) AS t FROM dias WHERE titulo != 'a: `b`'",
      "SELECT dia FROM dias -- comentário",
      "SELECT /* comentário */ dia FROM dias WHERE titulo != '-- não é comentário'",
    ].forEach((sql) => {
      cy.get("#qSql").clear().type(sql, { parseSpecialCharSequences: false });
      cy.get("#qRun").click();
      cy.get("#qStatus").should("not.have.class", "err").invoke("text").should("match", /\d+ linhas?/);
    });
  });

  it("depois de uma recusa, o resultado anterior some", () => {
    cy.get("#qRun").click();
    cy.get("#qOut tr").should("have.length.greaterThan", 1);
    cy.get("#qSql").clear().type("DELETE FROM dias");
    cy.get("#qRun").click();
    cy.get("#qStatus").should("have.text", "Use uma única consulta SELECT.");
    cy.get("#qOut").should("be.empty").and("not.have.class", "on");
  });
});
