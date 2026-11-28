// Importar a OS em PDF: o PDF.js vem do jsDelivr com integrity (SRI).
// Se o arquivo da CDN mudar, o navegador bloqueia o script e este teste falha.
describe("Importar OS em PDF", () => {
  beforeEach(() => {
    cy.abrirRelatorio();
    cy.abrirAba("Tarefas");
  });

  it("lê o PDF e separa as tarefas com cenários de teste", () => {
    cy.get("#osiFile").selectFile("cypress/fixtures/os-exemplo.pdf", { force: true });
    cy.get("#osiSt", { timeout: 30000 }).should("contain", "Confira as tarefas");
    cy.get("#osiPrev").should("be.visible").and("contain", "3 tarefas").and("contain", "Tarefa 2");
    cy.get("#osiCli").should("have.value", "UFVS");
    cy.get("#osiNum").should("have.value", "15");
  });

  it("recusa arquivo que não é PDF", () => {
    cy.get("#osiFile").selectFile(
      { contents: Cypress.Buffer.from("texto"), fileName: "os.txt", mimeType: "text/plain" },
      { force: true }
    );
    cy.get("#osiSt").should("have.text", "Escolha um arquivo em PDF.");
  });
});
