# DailyBit (demo)

[![Testes Cypress](https://github.com/adnactorres/dailybit-demo/actions/workflows/cypress.yml/badge.svg)](https://github.com/adnactorres/dailybit-demo/actions/workflows/cypress.yml)

O **DailyBit** é o relatório interativo que eu uso no meu estágio em testes de software (QA). Ele registra o dia a dia, prepara a daily, acompanha as tarefas de cada ordem de serviço e tem um agente de IA, o **Bit**, que responde perguntas sobre os registros e executa ações na página.

**Ver funcionando:** https://adnactorres.github.io/dailybit-demo/

> Todos os dados desta demo são fictícios: empresa, clientes, pessoas e ordens de serviço foram inventados, e as datas são recalculadas a partir do dia em que a página é aberta. Nada do que você digitar fica salvo; a página só lembra, no seu navegador, preferências de exibição, como o tema e a escolha entre lista e calendário.

## A dificuldade

- Todo estágio pede um relatório, então, desde o primeiro dia, eu anotava em um caderno o que fazia e o que estava aprendendo. Com o tempo, passei a digitar em um documento, que era mais rápido, mas as anotações continuavam sendo um texto corrido, difícil de acompanhar ao longo das semanas.
- Meu estágio é bem dinâmico: trabalho em várias ordens de serviço (OS) de squads diferentes, com dailies em horários próximos. Toda manhã eu precisava lembrar de qual squad era cada OS e o horário de cada daily, e ainda reler meus registros do dia anterior para montar o reporte de cada uma.
- Cada OS chega em PDF, com várias tarefas, e para cada uma eu escrevo cenários de teste. Depois, eu precisava lembrar o que já tinha validado, o que tinha devolvido e o que estava esperando.
- Para achar um registro antigo, eu tinha que reler tudo.

## O Bit, o agente da página

O Bit recebe a mensagem, consulta os dados do relatório e, quando precisa agir, chama uma ferramenta da página.

| Ferramenta | O que faz |
| --- | --- |
| `adicionar_lembrete` | Cria um lembrete na agenda. Se faltar a data ou o assunto, o Bit pergunta antes. |
| `registrar_dia` | Salva o registro de um dia, só depois de mostrar o resumo e receber a confirmação. |
| `registrar_pedido` | Anota um pedido de mudança na página. O Bit não altera o relatório sozinho. |

Regras que defini para ele:

- Responder só com base nos dados do relatório e dizer quando não encontrou.
- Não inventar datas, clientes, ordens de serviço ou números.
- Perguntar quando falta informação e pedir confirmação antes de salvar.
- Nunca dizer que mudou a página.
- Respostas curtas, porque o relatório é lido no celular.

O Bit também é um personagem: um banco de dados azul de três discos segurando um gráfico. No celular, e no computador com a barra lateral recolhida, ele fica flutuando na tela (dá para arrastar, ele gruda na borda mais próxima e lembra o lugar), fala dentro do chat quando alguém toca nele, comemora quando um dia é salvo, fica preocupado quando o dia salvo tem bloqueio, brilha no escuro quando o tema escuro está ligado e muda conforme a hora e a época do ano. Tem dois easter eggs: segurado por um instante, ele pega a lupa para observar uma joaninha (um bug, claro) até ela sair voando; arremessado, voa até a borda e fica tonto. As versões temáticas mudam só a aparência, e as animações são desligadas para quem prefere reduzir movimento.

**Modo simulado:** no relatório real, quem responde no chat é o Claude. Aqui no GitHub Pages não há modelo de IA por trás: o Bit responde com regras fixas e avisa que a resposta é simulada.

## IA e automação

| O quê | Como funciona |
| --- | --- |
| Do PDF da OS aos cenários | Na aba **Tarefas**, envio o PDF da ordem de serviço. A página lê o texto e a IA separa as tarefas e escreve cenários de teste em BDD, em português (Dado, Quando, Então). Eu reviso, ajusto e levo para o Jira. |
| Tarefas lidas do texto | O que eu escrevo no diário ("validei a tarefa 5 da UFVS 15", "devolvi a 3") vira o quadro de tarefas assim que salvo o dia, por uma leitura simples do texto. Depois, no botão **Revisar com o Bit**, a IA relê os dias com mais cuidado, mostra o que entendeu de cada um e eu confirmo antes de valer. |
| Eventos tirados do texto | Se escrevo um compromisso futuro, como "review com a UFVS amanhã às 10h", ele entra na agenda automaticamente, com opção de desfazer. Se o evento já existe com outro horário, a página pergunta antes de mudar. |
| Reporte para a daily | O último dia registrado vira um reporte curto, agrupado por squad, pronto para copiar. Quando não sabe de qual squad é uma OS, a página pergunta, e a resposta passa a valer para os próximos dias. |
| Testes do Bit | Um agente também precisa de casos de teste. A página **O Bit** tem nove casos, um para cada regra: cada um envia uma mensagem ao Bit, ao vivo, e confere a resposta e a ferramenta chamada. Durante os testes as ferramentas rodam em modo de ensaio, sem gravar nada. |

Nesta demo, os cenários, as tarefas e as respostas do Bit, inclusive nos testes, vêm de regras fixas, para mostrar o fluxo sem depender de um modelo.

## O que tem na página

| Aba | O que tem |
| --- | --- |
| Agenda | Eventos do dia com as dailies e a indicação de qual participar pela OS do dia anterior, próximos dias, lembretes e o meu reporte. Compromissos e lembretes podem ser alterados pelo lápis ao lado do ×. A partir das 18h, mostra o próximo dia útil. Pelo meu reporte se abre o cadastro do dia, que detecta cliente, OS, squad e tipo de atividade a partir do texto. |
| Diário | Um cartão por dia, com busca e filtros por time, cliente e tipo de atividade, em lista ou em calendário. |
| Indicadores | Números do estágio (dias registrados, clientes atendidos, tarefas validadas e dias com melhoria, workshop ou bloqueio) e os clientes com os dias de trabalho de cada um |
| Tarefas | Tarefas por OS, com situação, cenários de teste e importação do PDF da OS |
| Estágio | Os dois termos de compromisso, o processo seletivo e os métodos e ferramentas do dia a dia |
| Acadêmico | Provas e disciplinas da faculdade, em andamento e finalizadas |

No menu também ficam as páginas de **bastidores**:

- **Como foi feito:** a dificuldade, o antes e depois, a IA e a automação no meu trabalho de QA, o fluxo do agente, a divisão de trabalho entre mim e a IA e os próximos passos.
- **O Bit:** todas as versões do mascote, como ele reage e os testes do agente.
- **SQL:** os dados do diário em cinco tabelas, com consultas prontas e um campo para escrever um `SELECT` (só leitura: a página recusa `INTO`, funções de arquivo e JavaScript embutido).

O DailyBit tem tema claro e escuro e foi pensado primeiro para o celular: lá o menu abre em uma gaveta lateral pelo semicírculo com os bits; no computador, a barra lateral pode ser recolhida pelo mesmo semicírculo.

## Testes automatizados (Cypress)

Além dos testes do Bit, a página inteira tem testes end-to-end em [Cypress](https://www.cypress.io/). Eles rodam no GitHub Actions a cada mudança e também todo dia, antes e depois das 18h (porque a demo muda com a data), em tela de computador e de celular, e o selo no topo deste README mostra se estão passando.

| Arquivo | O que verifica |
| --- | --- |
| `01-navegacao` | Abre na Agenda com o dia certo, a página é um documento só em português com prévia de link, cada aba mostra só o seu painel e aponta para ele, as páginas de bastidores abrem pelo menu, o aviso de demonstração abre e fecha e a barra lateral recolhe no computador |
| `02-diario` | Ordem dos dias, busca, filtros de tipo, time e cliente, botão Limpar, expandir e recolher, troca para o calendário |
| `03-cadastro` | Detecção de cliente, squad e tipo pelo texto, tarefas sugeridas pelo Bit ao salvar, edição de um dia existente sem duplicar, data obrigatória, nada salvo ao recarregar e rascunho que não volta depois de recarregar |
| `04-agenda` | Daily indicada pela OS do dia anterior, reporte agrupado por squad, pergunta do squad de uma OS desconhecida, lembrete que só é removido depois de confirmar, alteração de compromisso e de lembrete, formulário que fecha ao tocar fora e "Ver registro completo" sem barra lateral |
| `05-bit` | Chat abre e fecha com Esc, responde com os números do relatório, testes da página do Bit e revisão das tarefas lidas do texto |
| `06-sql` | Consultas prontas, recusa de comandos que não são `SELECT` e de consultas que não são só leitura (`INTO`, arquivos, JavaScript embutido) |
| `07-tema-e-celular` | Tema escuro lembrado ao recarregar, gaveta do menu no celular, chat que cabe na tela e nenhuma rolagem horizontal |
| `08-importar-os` | Leitura de uma OS de exemplo em PDF (com o PDF.js conferido por integrity) e recusa de arquivo que não é PDF |

Como as datas da demo acompanham o dia de hoje, os testes não usam datas fixas: leem a data da própria página.

## Como rodar

É um único arquivo. Baixe o `index.html` e abra no navegador, ou acesse o link do GitHub Pages acima. Não precisa instalar nada.

Para rodar os testes na sua máquina (precisa do [Node.js](https://nodejs.org/) 22 ou mais recente):

```bash
npm install
npm test             # roda todos os testes no terminal
npm run test:mobile  # roda todos os testes em tela de celular
npm run cy:open      # abre o Cypress para ver os testes rodando
```

## Como foi construído

Construí o DailyBit com o Claude, por desenvolvimento assistido por IA: eu levantei o problema, defini os requisitos e as regras do Bit, testei cada entrega e pedi as correções; o Claude escreveu o código. Uso o DailyBit todos os dias, então cada mudança também passa pelo meu olhar de QA no uso real.

- HTML, CSS e JavaScript, sem framework
- Cypress e GitHub Actions para os testes end-to-end
- [PDF.js](https://mozilla.github.io/pdf.js/) para ler o texto do PDF da OS
- [AlaSQL](https://github.com/AlaSQL/alasql) (licença MIT) para as consultas SQL no navegador
- Claude como modelo do agente, dos resumos e dos cenários na versão real

## Autora

Sou Adna Carolinne Torres, estudante de Análise e Desenvolvimento de Sistemas e estagiária de testes de software (QA).

Sou formada em medicina veterinária, mas a curiosidade, a atenção aos detalhes e a facilidade com tecnologia me trouxeram para a área, e hoje são essas mesmas qualidades que uso no dia a dia de QA.

[LinkedIn](https://www.linkedin.com/in/adna-carolinne-torres)

## Licença

Código sob a licença [MIT](LICENSE). O AlaSQL, embutido na página, também é MIT; o PDF.js (Apache 2.0) e as fontes são carregados de fora e seguem as licenças deles.
