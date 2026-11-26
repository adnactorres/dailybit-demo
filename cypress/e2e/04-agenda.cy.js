describe("Agenda", () => {
  beforeEach(() => cy.abrirRelatorio());

  it("mostra eventos, próximos dias, lembretes e o meu reporte", () => {
    cy.get("#agn").within(() => {
      cy.contains("h3", "Eventos");
      cy.contains("h3", "Próximos dias");
      cy.contains("h3", "Lembretes");
      cy.contains("h3", "Meu reporte");
      cy.get(".agn-ev").should("have.length.greaterThan", 0);
    });
  });

  it("indica a daily do squad em que trabalhei no último dia", () => {
    cy.get("#agn .agn-ev").contains("Daily do Squad Atlas")
      .parents(".agn-ev")
      .should("contain", "Você trabalhou na UFVS 15");
  });

  it("agrupa o reporte por squad", () => {
    cy.get("#agn .agn-g").contains("Squad Atlas")
      .parents(".agn-g")
      .should("contain", "UFVS · 15");
  });

  it("pergunta o squad de uma OS desconhecida e move o item quando respondo", () => {
    // o grupo "Sem squad definido" começa recolhido
    cy.get('#agn [data-agngrp="Sem squad definido"]').click();
    cy.get("#agn .agn-ask").should("be.visible").and("contain", "De qual squad é a UECV 5?");
    cy.get('#agn .agn-ask button[data-agnsq="Squad Atlas"]').click();

    cy.get("#agn .agn-ask").should("not.exist");
    cy.get("#agn .agn-g").contains("Squad Atlas")
      .parents(".agn-g")
      .should("contain", "UECV · 5")
      .and("contain", "UFVS · 15");
  });

  it("adiciona um lembrete e só remove depois de confirmar", () => {
    cy.get("#agn [data-agnnew=lem]").click();
    cy.get("#ev-t").should("have.value", "lembrete");
    cy.get("#ev-ti").type("Revisar casos de teste");
    cy.get("#evSave").click();

    const linha = () => cy.contains("#agn .lem-row", "Revisar casos de teste");
    linha().should("exist");

    // A Agenda é redesenhada a cada clique, então o botão é buscado de novo em cada passo.
    // O primeiro clique só pede confirmação.
    linha().find(".agn-del").click();
    linha().find(".agn-del").should("have.text", "Remover?");
    linha().should("exist");

    linha().find(".agn-del").click();
    cy.get("#agn").should("not.contain", "Revisar casos de teste");
  });

  it("Ver registro completo abre o dia no Diário", () => {
    cy.get("#agn [data-goday]").first().invoke("attr", "data-goday").then((data) => {
      cy.get("#agn [data-goday]").first().click();
      cy.painelVisivel("diario");
      cy.get(`#d-${data} .day-head`).should("have.attr", "aria-expanded", "true");
    });
  });
});
