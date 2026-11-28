describe("Cadastro de um dia", () => {
  beforeEach(() => {
    cy.abrirRelatorio();
    cy.abrirCadastro();
  });

  it("identifica cliente, squad e tipo pelo texto digitado", () => {
    cy.get("#f-txt").type("Validei a tarefa 3 da UFVS 15 no Squad Atlas.");
    cy.get("#f-detect")
      .should("contain", "UFVS · 15")
      .and("contain", "Squad Atlas")
      .and("contain", "Validação");
  });

  it("salva um dia novo, ele aparece no Diário e o Bit sugere as tarefas citadas", () => {
    cy.get("#f-d").invoke("val").then((data) => {
      cy.get(`#d-${data}`).should("not.exist");

      cy.get("#f-txt").type("Validei a tarefa 1 da UECV 5.");
      cy.get("#f-err").type("Botão de salvar fica ativo com campo obrigatório vazio.");
      cy.get("#saveBtn").click();
      cy.get("#saveStatus").should("have.text", "Dia salvo.");

      // o Bit lê o texto e pede confirmação antes de registrar a tarefa
      cy.get("#evSug").should("contain", "Tarefas que o Bit encontrou").and("contain", "UECV");
      cy.get("#evSug [data-tsok]").first().click();
      cy.get("#evSug").should("contain", "Confirmada");

      cy.abrirAba("Diário");
      cy.get("#count").should("have.text", "36 dias registrados");
      cy.get(`#d-${data}`).should("exist").and("contain", "Validei a tarefa 1 da UECV 5.");
    });
  });

  it("carrega um dia já registrado para edição, sem duplicar", () => {
    cy.abrirAba("Diário");
    cy.get("#list article.day").first().invoke("attr", "id").then((id) => {
      const data = id.replace("d-", "");
      cy.abrirAba("Agenda");
      cy.abrirCadastro();
      cy.get("#f-d").clear().type(data).trigger("change");
      cy.get("#saveStatus").should("have.text", "Registro deste dia carregado para edição.");
      cy.get("#f-txt").should("contain", "Validei a tarefa 5 da UFVS 15");

      cy.get("#saveBtn").click();
      cy.abrirAba("Diário");
      cy.get("#count").should("have.text", "35 dias registrados");
    });
  });

  it("não salva sem data", () => {
    cy.get("#f-d").clear();
    cy.get("#f-txt").type("Dia sem data.");
    cy.get("#saveBtn").click();
    cy.get("#f-d").then(($d) => expect($d[0].validity.valid).to.be.false);
    cy.get("#saveStatus").should("not.have.text", "Dia salvo.");
  });

  it("nada fica salvo depois de recarregar a demo", () => {
    cy.get("#f-txt").type("Registro temporário.");
    cy.get("#saveBtn").click();
    cy.get("#saveStatus").should("have.text", "Dia salvo.");
    cy.reload();
    cy.abrirAba("Diário");
    cy.get("#count").should("have.text", "35 dias registrados");
  });

  it("o rascunho não sobrevive ao recarregar", () => {
    cy.get("#f-txt").type("Rascunho que não deve voltar.");
    cy.wait(1000); // o rascunho era gravado 400 ms depois de digitar
    cy.getAllLocalStorage().then((tudo) => {
      const chaves = Object.values(tudo).flatMap((o) => Object.keys(o));
      expect(chaves.filter((k) => k.startsWith("rascunho-"))).to.have.length(0);
    });
    cy.reload();
    cy.get("#agn h2").should("not.be.empty");
    cy.abrirAba("Agenda");
    cy.abrirCadastro();
    cy.get("#f-txt").invoke("text").should("not.contain", "Rascunho que não deve voltar.");
    cy.get("#saveStatus").should("not.contain", "Rascunho recuperado");
  });
});
