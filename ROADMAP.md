# Roteiro

**Última versão publicada:** 0.1.7.3.1  
**Marco ativo:** 0.1.7.3.x — automação de habilidades de classe.

## 0.1.x — fundação técnica

- [x] 0.1.0 — estrutura inicial e motor básico.
- [x] 0.1.1 — manifesto e compatibilidade com Foundry V14 Build 370.
- [x] 0.1.2 — identidade visual e reorganização das fichas.
- [x] 0.1.3 — atributos, testes, jogadas de proteção, fichas interativas e clássica, habilidades, idiomas, perfil narrativo e descanso.
- [x] 0.1.4 — inventário, equipamentos, moedas e carga; editores visuais de armas, armaduras, escudos e encantamentos.
- [x] 0.1.5 — ataques, danos e iniciativa.
- [x] **0.1.6 — ficha de monstro e antagonistas (implementado).**
- [ ] **0.1.7 — classes e ancestralidades (em desenvolvimento).**
- [ ] 0.1.8 — estrutura de magias e grimório.
- [ ] 0.1.9 — revisão geral e estabilidade.

As etapas marcadas como concluídas representam implementação publicada. A validação integrada no Foundry continua ao longo do desenvolvimento.

## 0.1.5 — combate

### Base implementada

- [x] Rolagem de ataque e dano por arma.
- [x] Modificadores de atributo, bônus de nível e encantamentos.
- [x] Identificação de 1 e 20 naturais e card de ataque no chat.
- [x] Iniciativa básica integrada ao rastreador de combate.

### Entregas da 0.1.5

- [x] Revisar as regras de ataque, alcance, arremesso, finesse e modificadores situacionais conforme o Guia do Aventureiro.
- [x] Criar um diálogo interativo de ataque com modificadores e opções pertinentes.
- [x] Integrar seleção de alvos e comparação do ataque com a CA, respeitando a visibilidade dos dados do mestre.
- [x] Separar e aprimorar a rolagem e aplicação de dano, incluindo confirmação e tratamento de críticos e falhas.
- [x] Integrar munição e efeitos de equipamentos mágicos ao fluxo de combate, quando aplicável.
- [x] Revisar a iniciativa, os turnos e a integração com o Combat Tracker do Foundry V14.
- [ ] Validar em sessão real do Foundry os fluxos nas fichas interativa e clássica com personagens e antagonistas.

## 0.1.6 — bestiário

- [x] Ficha exclusiva de monstros, NPCs e antagonistas com bloco de estatísticas do Guia.
- [x] Dados de vida, cálculo sugerido de BN, PV, CA, proteção, moral, iniciativa e surpresa.
- [x] Criação rápida de ataques e integração com os cards de combate.
- [x] Habilidades especiais, magias, descrição, táticas e espólio.
- [x] Importação revisada de blocos de estatísticas e rolagem de tesouro personalizada.
- [ ] Validação visual e funcional em sessão real do Foundry V14.

- [x] Tabelas de tesouro I–V, macros, seleção na ficha e recompensas arrastáveis.
- [x] Cards e controles de iniciativa e surpresa para aventureiros.

## 0.1.7 — classes e ancestralidades

### 0.1.7.0.x — estrutura de dados

- [x] 0.1.7.0.1 — 18 classes, 8 ancestralidades, identificadores, metadados, tabelas de proteção, XP e conjuração, documentos nativos e dois compêndios integrados; remoção do botão de iniciativa redundante.
- [x] 0.1.7.0.2 — habilidades, características ancestrais, recursos, custos, recuperação, progressão e compêndio nativo de habilidades.
- [ ] 0.1.7.0.3 — revisão dos dados e validação em Foundry V14.
- [ ] Revisão de dados personalizados, migração e vinculação de registros a personagens existentes.

### 0.1.7.2.x — interface de classe e características ancestrais

- [x] Aba Classe nos dois modelos de aventureiro, seleção visual, PV, XP e referência de progressão.
- [x] Consulta e inclusão manual de habilidades disponíveis, recursos e conjuração por nível.
- [x] 0.1.7.2.1–0.1.7.2.3 — seletores, rolagem de PV, navegação, características ancestrais, macros e efeitos nativos.
- [ ] Validação visual e funcional continuada no Foundry.

### 0.1.7.3.x — habilidades de classe (em andamento)

- [x] 0.1.7.3.1 — efeitos passivos de classe explicitamente definidos, sincronização por classe e nível, macros das 18 classes e cards de habilidade.
- [ ] 0.1.7.3.2 — gestão de recursos, custos, usos e recuperação.
- [ ] 0.1.7.3.3 — ações e reações, bônus situacionais e integração com combate.
- [ ] 0.1.7.3.4 — revisão das 18 classes e testes de regressão no Foundry V14.

### Próximas subetapas
- 0.1.7.4.x — integração das regras e automações.
- 0.1.7.5.x — revisão e estabilidade.

## Próximas etapas

- **0.2.x** — gerador de personagens, progressão automática, habilidades de classe, compêndios e funil.
- **Etapas posteriores** — exploração, magia alternativa, aventuras e homologação para 1.0.

As versões são metas de desenvolvimento sujeitas a revisão.
