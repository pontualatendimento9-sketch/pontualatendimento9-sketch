<picture>
  <source media="(max-width: 767px)" srcset="imagens/capa-celular.svg">
  <img src="imagens/capa.svg" width="100%" alt="Bruno Reis, desenvolvedor full stack. Desenvolvo sistemas web de atendimento, vendas e automação, do banco de dados à interface. Pontual Consignados, Brasília DF.">
</picture>

## Sobre

Sou desenvolvedor full stack na Pontual Consignados. Trabalho no sistema que reúne o atendimento, as campanhas e o acompanhamento de vendas da empresa, e cuido do banco de dados, da API, das filas, da interface e da operação em produção.

Os repositórios são privados. Por isso, esta página descreve os problemas que resolvi e as tecnologias usadas, sem expor dados de clientes nem regras internas.

## Tecnologias

<picture>
  <source media="(max-width: 767px)" srcset="imagens/tecnologias-celular.svg">
  <img src="imagens/tecnologias.svg" width="100%" alt="Interface: JavaScript, HTML5, CSS3. Servidor: Node.js, Express, Socket.IO. Dados e filas: PostgreSQL, Redis. Automação: Puppeteer, Apps Script, Google Sheets. Infraestrutura: Docker, PM2, Git, GitHub.">
</picture>

## Projetos em destaque

### CRM de atendimento e vendas

**Problema:** conversas, funil de vendas e campanhas precisavam estar no mesmo lugar, com cada pessoa vendo apenas o que lhe cabe.

**Solução:** sistema web com bate-papo em tempo real por WhatsApp e RCS, kanban, lembretes, relatórios e permissões por empresa, nível e pessoa. Hoje são 22 telas e 53 migrações de banco versionadas.

`Node.js` `Express` `PostgreSQL` `Redis` `Socket.IO`

### Campanhas por RCS

**Problema:** cada mensagem enviada é paga, então um contato repetido ou um número inválido vira custo.

**Solução:** conferência da lista antes do envio, com filtro de números inválidos, repetidos, bloqueados ou contatados há pouco tempo. O envio é feito em lotes, pode ser interrompido e continua de onde parou depois de um reinício, sem repetir contatos.

`Node.js` `PostgreSQL` `Redis` `API REST`

### Monitoramento de números de WhatsApp

**Problema:** um número podia aparecer como conectado e, mesmo assim, deixar de receber mensagens sem ninguém perceber.

**Solução:** rotina que testa os números, tenta recuperar os que falham dentro de limites de segurança, alerta a equipe e gera uma planilha com os clientes que escreveram durante a falha. As regras têm testes automatizados, incluindo o fluxo de ponta a ponta.

`Node.js` `PostgreSQL` `Redis` `Docker`

## Outras entregas

| Frente | O que entrega | Tecnologias |
| --- | --- | --- |
| Automação de atendimento | Editor visual de fluxos com mensagens, condições, esperas, consulta a APIs e geração de imagens | JavaScript, Node.js, Puppeteer |
| Agentes de IA | Respostas automáticas com limite de custo e interrupção pelo atendente, além de transcrição de áudios | Node.js, API da OpenAI |
| Integração entre sistemas | API autenticada, fila com novas tentativas e login único por código temporário | Express, BullMQ, Redis, JWT |
| Roteador de links | Distribui os cliques das campanhas entre vários números, sincroniza a lista com uma planilha e mostra os resultados por campanha | Express, PostgreSQL, Google Sheets |

## Resultados medidos

| Melhoria | Antes | Depois |
| --- | ---: | ---: |
| Consulta de mensagens de uma conversa, com novo índice no banco | 471 ms | 2,6 ms |
| Atualização da lista de 200 conversas a cada mensagem recebida | 80 ms | 10 ms |
| Leituras do PostgreSQL atendidas pela memória | 46% | 99,7% |

## Registro de atividades

### Dezembro de 2026

- **Status de conexão em planilha.** O Google Sheets passou a mostrar sozinho quais números estão conectados, o que antes era preenchido à mão.<br>`Node.js` `Apps Script`
- **Fila de conversas não lidas.** A lista passou a mostrar primeiro quem está esperando resposta há mais tempo.<br>`PostgreSQL` `JavaScript`
- **Ambiente de treinamento.** Empresa com dados fictícios para treinar a equipe sem tocar em dados reais.<br>`Node.js` `PostgreSQL`

<details>
<summary><b>Meses anteriores</b></summary>

### Novembro de 2026

- **Monitoramento de números.** Testes periódicos, recuperação automática, alertas e relatório em planilha.<br>`Node.js` `Redis` `Docker`
- **Avisos por cliente.** Notificação do Windows e lista dos clientes que cada atendente escolhe acompanhar.<br>`JavaScript` `Socket.IO`
- **Fontes de dados por empresa.** Cada empresa conecta as próprias bases e define em quais telas elas são usadas.<br>`Node.js` `PostgreSQL`

### Outubro de 2026

- **Reorganização do backend.** Código separado em módulos e alterações de banco controladas por migrações versionadas.<br>`Node.js` `PostgreSQL`
- **Controle de acesso.** Permissões por tela, com padrão por nível e exceções por pessoa.<br>`Express` `JWT`

### Setembro de 2026

- **Atendimento por RCS.** Novo canal integrado ao bate-papo, às automações e às campanhas.<br>`Node.js` `API REST`
- **Desempenho do bate-papo.** A lista passou a redesenhar somente a conversa que mudou.<br>`JavaScript`
- **Versão para celular.** Adaptação de 13 páginas para telas pequenas e uso por toque.<br>`CSS3` `JavaScript`

### Agosto de 2026

- **Revisão de segurança.** Reforço da autenticação e da validação de entradas, com proteção contra XSS, SSRF e acesso indevido a arquivos.<br>`Node.js` `Express`
- **Redução de carga.** Corte de 92% do tráfego desnecessário entre os serviços e cache de status em tempo real.<br>`Redis` `Docker`
- **Login único.** Acesso ao CRM a partir de outro sistema interno, com código de uso único que expira em 90 segundos.<br>`Redis` `JWT`
- **Editor de imagens no bate-papo.** Desenho, recorte, rotação e desfoque de dados antes do envio, sem biblioteca externa.<br>`JavaScript` `Canvas`

</details>
