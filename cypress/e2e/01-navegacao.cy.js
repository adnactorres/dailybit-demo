describe("Navegação", () => {
  beforeEach(() => cy.abrirRelatorio());

  it("abre na Agenda, com o dia certo no título", () => {
    cy.painelVisivel("resumo");
    cy.get("nav.tabs [role=tab][data-tab=resumo]").should("have.attr", "aria-selected", "true");
    // a partir das 18h, e no fim de semana, a Agenda já mostra o próximo dia útil
    const d = new Date();
    if (d.getHours() >= 18 || d.getDay() === 0 || d.getDay() === 6) {
      do d.setDate(d.getDate() + 1);
      while (d.getDay() === 0 || d.getDay() === 6);
    }
    const dia = d.toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
    cy.get("#agn h2").invoke("text").should("contain", dia.replace(/^0/, ""));
  });

  const abas = [
    ["Diário", "diario"],
    ["Indicadores", "indicadores"],
    ["Tarefas", "tarefas"],
    ["Estágio", "dados"],
    ["Acadêmico", "academico"],
    ["Agenda", "resumo"],
  ];

  abas.forEach(([nome, id]) => {
    it(`a aba ${nome} mostra só o painel dela`, () => {
      cy.abrirAba(nome);
      cy.painelVisivel(id);
      cy.get(`nav.tabs [role=tab][data-tab=${id}]`).should("have.attr", "aria-selected", "true");
      cy.get("nav.tabs [aria-selected=true]").should("have.length", 1);
    });
  });

  const bastidores = [
    ["Como foi feito", "sobre"],
    ["O Bit", "bit"],
    ["SQL", "sql"],
    ["Próximas automações", "futuro"],
  ];

  bastidores.forEach(([nome, id]) => {
    it(`"${nome}", em Bastidores no menu, abre a página de bastidores`, () => {
      cy.abrirBastidores(nome);
      cy.painelVisivel(id);
    });
  });

  it("o aviso de demonstração abre e fecha o texto completo", () => {
    cy.get("#demoFull").should("not.be.visible");
    cy.get("#demoMore").should("have.attr", "aria-expanded", "false").click();
    cy.get("#demoMore").should("have.attr", "aria-expanded", "true");
    cy.get("#demoFull").should("be.visible").and("contain", "nada do que você digitar é salvo");
    cy.get("#demoMore").click();
    cy.get("#demoFull").should("not.be.visible");
  });

  it("no computador, o semicírculo recolhe e abre a barra lateral", () => {
    cy.get("body").then(($b) => {
      if (!$b.hasClass("sb-on")) return; // no celular a gaveta é testada pelos outros casos
      cy.get(".md-tab").should("have.attr", "aria-expanded", "true").click();
      cy.get("body").should("have.class", "sb-col");
      cy.get(".md-tab").should("have.attr", "aria-expanded", "false").click();
      cy.get("body").should("not.have.class", "sb-col");
    });
  });
});
