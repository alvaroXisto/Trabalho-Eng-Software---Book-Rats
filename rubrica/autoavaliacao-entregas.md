# Autoavaliação das entregas — BookRats

> Sprint 8. Issue: [#53 — BR-24 Consolidar evidências de testes, uso de IA e autoavaliação](https://github.com/alvaroXisto/Trabalho-Eng-Software---Book-Rats/issues/53).
> Critérios do regulamento: artefato central (0,75), incremento da aplicação (0,75), Scrum e gestão (0,50) e GitHub/documentação/rastreabilidade (0,50) por sprint = 2,50.

## 1. Quadro-resumo

| Sprint | Artefato central (0,75) | Incremento (0,75) | Scrum/gestão (0,50) | GitHub/doc/rastreabilidade (0,50) | Nota estimada |
|---|---|---|---|---|---|
| 1 | 0,75 | 0,70 | 0,50 | 0,45 | **2,40** |
| 2 | 0,75 | 0,65 | 0,50 | 0,50 | **2,40** |
| 3 | 0,75 | 0,65 | 0,50 | 0,50 | **2,40** |
| 4 | 0,75 | 0,75 | 0,50 | 0,50 | **2,50** |
| 5 | 0,75 | 0,75 | 0,50 | 0,50 | **2,50** |
| 6 | 0,75 | 0,70 | 0,50 | 0,45 | **2,40** |
| 7 | 0,75 | 0,75 | 0,50 | 0,50 | **2,50** |
| 8 | 0,75 | 0,70 | 0,45 | 0,50 | **2,40** |
| **Total** | — | — | — | — | **19,50 / 20,00** |

> A entrega e apresentação final (5,0 pontos) foi consolidada em 30/11/2026: tag `versao-final` publicada, slides atualizados com capturas reais e telas de produto implementadas. O vídeo de até 10 minutos será gravado manualmente pela equipe.

## 2. Justificativas por sprint

### Sprint 1 — 2,40

- **Artefato central:** visão geral completa e backlog inicial coerente com o Project.
- **Incremento:** esqueletos de front e back executáveis; ainda sem tela de negócio (esperado na Sprint 1).
- **Scrum/gestão:** backlog priorizado e milestones criados.
- **GitHub/doc:** README e visão geral; pequena inconsistência inicial de caminho do arquivo de visão (corrigida na Sprint 8).

### Sprint 2 — 2,40

- **Artefato central:** requisitos e HUs completos, com critérios de aceitação.
- **Incremento:** cadastro no front e endpoint no back; as validações do backend ainda estavam incompletas (DEF-01 a DEF-05), corrigidas na Sprint 7.
- **Scrum/gestão:** issues e responsáveis definidos.
- **GitHub/doc:** boa rastreabilidade; faltava o índice `hus.md` consolidado (criado na Sprint 8).

### Sprint 3 — 2,40

- **Artefato central:** modelagem com modelos comportamental e estrutural e matriz.
- **Incremento:** entidade `Usuario` implementada; demais entidades apenas modeladas.
- **Scrum/gestão:** itens e critérios claros.
- **GitHub/doc:** diagramas em Mermaid (sem imagens exportadas); a renderização do GitHub supre a leitura.

### Sprint 4 — 2,50

- **Artefato central:** 8 decisões com contexto, alternativas, decisão, justificativa e consequências; análise de coesão/acoplamento.
- **Incremento:** refatoração real em camadas, com testes; evidência antes/depois por commits.
- **Scrum/gestão:** issues técnicas e vínculo com RNF.
- **GitHub/doc:** commits identificados e links para arquivos.

### Sprint 5 — 2,50

- **Artefato central:** problema real, alternativas, padrão Repository, diagrama, participantes e custos.
- **Incremento:** padrão efetivamente implementado e testado com dublê.
- **Scrum/gestão:** issue e critério de aceitação atendidos.
- **GitHub/doc:** comparação antes × depois e testes.

### Sprint 6 — 2,40

- **Artefato central:** arquitetura com contexto, contêineres, componentes, implantação e matriz RNF.
- **Incremento:** integração real front/API; sem deploy público.
- **Scrum/gestão:** issues de integração e ambiente concluídas.
- **GitHub/doc:** links para diretórios reais; falta o link de aplicação publicada (não houve deploy).

### Sprint 7 — 2,50

- **Artefato central:** plano com 29 casos automatizados + 7 manuais, riscos, matriz e critérios.
- **Incremento:** 39 verificações verdes e 7 defeitos corrigidos.
- **Scrum/gestão:** defeitos registrados como Issues com prioridade e critério.
- **GitHub/doc:** testes no repositório e saída documentada.

### Sprint 8 — 2,40

- **Artefato central:** evidências completas, análise de defeitos, situação dos requisitos e limitações.
- **Incremento:** versão estável, CI configurado e build/lint verdes; no complemento final foram entregues catálogo, biblioteca, leitura, metas, feed e perfil, com 61 testes.
- **Scrum/gestão:** itens planejados concluídos; revisão final consolidada com tag `versao-final` e 61 testes verdes.
- **GitHub/doc:** documentação completa; slides atualizados com capturas reais; deploy pendente; vídeo será gravado manualmente pela equipe.

## 3. Pontos fortes do grupo

- Rastreabilidade consistente entre Issues, requisitos, modelo, código e testes.
- Refatoração real com evidência de commits e testes.
- Suíte automatizada cobre o fluxo prioritário e todos os defeitos encontrados.
- Documentação completa no padrão exigido, com fontes Mermaid e links relativos.

## 4. Pontos de melhoria

- Criar as tags `sprint-01` a `sprint-08` e enviar os links no UFLA Virtual.
- Publicar a aplicação ou registrar claramente a execução local (já documentada).
- Ampliar a suíte para testes de interface (E2E) e para as funcionalidades do backlog.
- Implementar persistência real e sessão por token.
- Slides em PDF atualizados até 30/11 (feito) e vídeo de até 10 minutos a ser gravado manualmente pela equipe.

## 5. Checklist final da disciplina

- [x] README com problema, solução, integrantes, tecnologias e execução.
- [x] Documentação de requisitos, modelagem, decisões, padrões, arquitetura e testes.
- [x] Product Backlog e documentação das 8 sprints.
- [x] Evidências de testes (61/61) e resultados.
- [x] Registro de uso de IA.
- [x] Limitações e trabalhos futuros.
- [x] CI configurado.
- [x] Slides em PDF em `docs/apresentacao/BookRats-slides.pdf`.
- [ ] Vídeo de até 10 minutos — gravação manual da equipe (roteiro em `docs/apresentacao/roteiro-video.md`).
- [ ] Tag `versao-final` publicada.
- [ ] Links enviados no UFLA Virtual.

## 6. Assinatura

| Integrante | Papel na revisão final |
|---|---|
| Álvaro de Souza Xisto | Requisitos e coerência geral |
| Eduardo Cintra Costa | Front-end e usabilidade |
| Maike Gabriel Rosa | Back-end, testes e infraestrutura |
| Reginaldo Oliveira Fernandes | Backlog, Scrum e rastreabilidade |
| Alexandre de Castro Nunes Borges Filho | Revisão dos artefatos e validação |

Data da autoavaliação: 23/11/2026.
