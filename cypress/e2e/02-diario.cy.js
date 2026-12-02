describe("Diário", () => {
  beforeEach(() => {
    cy.abrirRelatorio();
    cy.abrirAba("Diário");
  });

  it("lista todos os dias registrados", () => {
    cy.get("#count").should("have.text", "35 dias registrados");
    cy.get("#list article.day").should("have.length", 35);
  });

  it("os dias aparecem do mais recente para o mais antigo", () => {
    cy.get("#list article.day").then(($dias) => {
      const datas = [...$dias].map((d) => d.id.replace("d-", ""));
      expect(datas).to.deep.equal([...datas].sort().reverse());
    });
  });

  it("a busca filtra pelo texto e mostra aviso quando nada corresponde", () => {
    cy.get("#q").type("cenários");
    cy.contadorDiario().then(({ mostrados, total }) => {
      expect(mostrados).to.be.greaterThan(0).and.lessThan(total);
    });
    cy.get("#list article.day:visible").each(($dia) => {
      expect($dia.text().toLowerCase()).to.contain("cenários");
    });

    cy.get("#q").clear().type("texto que não existe");
    cy.get("#count").should("have.text", "0 de 35 dias");
    cy.get("#list").should("contain", "Nenhum dia corresponde aos filtros.");
  });

  it("filtra por tipo de atividade", () => {
    cy.filtrar("Tipo de atividade", "Melhorias sugeridas");
    cy.get("#count").should("have.text", "7 de 35 dias");
    cy.get("#list article.day:visible").each(($dia) => {
      cy.wrap($dia).find(".dflag.f-mel").should("exist");
    });
  });

  it("filtra por time e por cliente", () => {
    cy.filtrar("Time", "Implantação");
    cy.get("#count").should("have.text", "8 de 35 dias");

    cy.filtrar("Time", "Todos os times");
    cy.filtrar("Cliente", "UFVS");
    cy.get("#count").should("have.text", "12 de 35 dias");
    cy.get("#list article.day:visible .os").should("contain", "UFVS");
  });

  it("Limpar filtros desfaz tudo de uma vez", () => {
    cy.get("#q").type("UFVS");
    cy.filtrar("Time", "Customização");
    cy.get("#count").invoke("text").should("not.eq", "35 dias registrados");

    cy.get("#clear").click();
    cy.get("#q").should("have.value", "");
    cy.get("#fPhase").should("have.value", "");
    cy.get('#chips .chip[aria-pressed="true"]').should("not.exist");
    cy.get("#count").should("have.text", "35 dias registrados");
  });

  it("abre um dia e depois expande e recolhe todos", () => {
    cy.get("#expAll").click().should("have.text", "Recolher tudo");
    cy.get("#list .day-body:visible").should("have.length", 35);
    cy.get("#expAll").click();
    cy.get("#list .day-body:visible").should("have.length", 0);

    cy.get("#list .mhead").first().click();
    cy.get("#list article.day").first().as("dia");
    cy.get("@dia").find(".day-body").should("not.be.visible");
    cy.get("@dia").find(".day-head").click();
    cy.get("@dia").find(".day-head").should("have.attr", "aria-expanded", "true");
    cy.get("@dia").find(".day-body").should("be.visible");
  });

  it("troca para o calendário e volta para a lista", () => {
    cy.get("#dvBtnCal").click().should("have.attr", "aria-pressed", "true");
    cy.get("#dvCal").should("be.visible");
    cy.get("#dvLista").should("not.be.visible");
    // no começo do mês pode haver um dia só ("1 dia registrado")
    cy.get("#calNav .cm small").invoke("text").should("match", /^\d+ dias? registrados?$/);
    cy.get("#cal button[data-d]").should("have.length.greaterThan", 0);

    cy.get("#dvBtnLista").click().should("have.attr", "aria-pressed", "true");
    cy.get("#dvLista").should("be.visible");
  });
});
