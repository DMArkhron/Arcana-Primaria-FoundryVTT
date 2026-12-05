# Arcana Primária — Foundry VTT

Implementação **não oficial**, desenvolvida por DM Arkhron com autorização dos autores de Arcana Primária.

Arcana Primária é um RPG brasileiro de fantasia Old School criado por Alexandre Katz e Victor Troiani, publicado pelas Edições Arcanas.

- [Site do RPG](https://arcanaprimaria.com/)
- **Foundry VTT:** V14
- **Versão:** 0.1.7.3.1 (protótipo experimental)
- **Idioma:** Português brasileiro

## Recursos iniciais

- Fichas de aventureiro, nível zero e monstro, com abas e painel de estatísticas.
- 18 classes, atributos, bônus de nível e jogadas de proteção.
- Inventário, equipamentos, magias e habilidades.
- Carga opcional e contador de fadiga mágica.

## Combate (0.1.5)

Selecione um alvo no mapa e clique em Atacar para abrir o diálogo de ataque. Escolha distância, cobertura, manobra, modificadores, munição e cargas mágicas. A CA de oponentes não é exibida; o mestre resolve ataques pendentes pelo chat. Role o dano separadamente e confirme a aplicação aos PV como mestre. Use o Combat Tracker nativo; nas configurações do sistema escolha iniciativa individual ou por grupo e renovação por rodada.

## Bestiário (0.1.6)

Ao criar um ator do tipo monstro, o modelo Bestiário apresenta estatísticas, combate, descrição e tesouro. O mestre pode criar ataques naturais, rolar dados de vida, usar média e BN sugerido, testar moral, proteção e surpresa, e importar blocos de estatísticas do Guia mediante confirmação. Habilidades e magias utilizam os cards do sistema. Rolagens de estatísticas do mestre são privadas; configure a propriedade do ator para preservar suas informações.

### Tesouros nativos do Foundry

As tabelas I–V, macros e modelos do Guia do Aventureiro (p. 131) são disponibilizados automaticamente no mundo quando o mestre entra. Cada chance é independente. Vincule pelo código TT ou escolha uma tabela personalizada do mundo. Abra a tabela ou sorteie pela ficha; os itens resultantes no chat privado e na pasta Tesouros sorteados são arrastáveis (moedas entram na bolsa dos aventureiros). Documentos existentes são preservados na reinstalação.

O painel de tesouro permite trocar categorias I–V com um clique, visualizar as recompensas, chances e quantidades, sortear cada entrada independente ou a tabela completa, editar tabelas e modelos, e criar tabelas personalizadas vinculadas à criatura.

## Configurações do mundo

Em Configurações do jogo → Configurar opções → Arcana Primária, abra o painel de configuração. Guia do Aventureiro, Tomo Metafísico e Devorador de Destinos formam a biblioteca base; conteúdos em desenvolvimento são identificados. Complementos oficiais são opcionais: Feitiçaria Indomável pode ser ativado; Cabeça d’Ogro está catalogado, aguardando integração.

## Classes e ancestralidades (0.1.7.0.x)

Os compêndios nativos do sistema contêm 18 classes e 8 ancestralidades. Os registros estruturados incluem fonte, proteções, dados de vida, XP, conjuração e características básicas. Arraste um registro para um aventureiro para vinculá-lo após confirmação, sem redefinir PV, XP ou habilidades. Dados personalizados permanecem no ator; os seletores visuais e as automações de habilidade estão previstos nas próximas subetapas.

### Habilidades e recursos (0.1.7.0.2)

O terceiro compêndio contém 152 habilidades e características com identificação estável, vínculo de origem, nível, descrição, custos e progressão quando aplicáveis. Os registros de classe incluem recursos, gastos de atributos, recuperação e perfil de conjuração. Esta versão estrutura os dados; não concede habilidades nem aplica custos automaticamente.

### Aba Classe (0.1.7.2)

Os dois modelos de aventureiro incluem uma aba Classe com seleção visual, PV, experiência, tabela de progressão, habilidades disponíveis, recursos e referência de conjuração. A inclusão de habilidades é manual e não duplica registros identificados. Alterar classe ou XP não redefine PV ou nível automaticamente.

### Efeitos e características ancestrais (0.1.7.2.3)

A aba Efeitos gerencia Active Effects nativos (criar, editar, ativar, desativar e excluir). As características ancestrais com modificadores explícitos são sincronizadas com a ancestralidade atual, sem duplicação. Sono reduzido de elfos e meio-elfos está integrado; ele não altera o requisito de repouso protegido. Características narrativas têm cards, sem bônus inventados. As macros oficiais são disponibilizadas automaticamente para o mestre, e seu uso por jogadores depende das permissões de macros do Foundry.

### Habilidades de classe (0.1.7.3.1)

As 18 classes possuem uma macro de consulta e uso de habilidades, instalada automaticamente no mundo. A ficha permite usar habilidades diretamente na aba Classe/Ancestralidade ou na lista de habilidades adicionadas. Os efeitos passivos suportados são sincronizados com classe e nível: CA, movimento, iniciativa, capacidade da aljava e ações adicionais de ataque. A quantidade de ataques é exibida na ficha; o controle das ações por rodada e dos custos ainda é manual. A troca de classe remove os efeitos gerenciados da anterior. A aba Efeitos permite suspender benefícios e sincronizar novamente. As habilidades situacionais e ações sem automação têm cards de consulta, sem aplicação indevida de bônus ou desconto de recursos.

## Instalação

No Foundry VTT, abra **Sistemas de jogo → Instalar sistema** e cole o manifesto:

```text
https://raw.githubusercontent.com/DMArkhron/Arcana-Primaria-FoundryVTT/main/system.json
```

O endereço do manifesto é permanente. Para atualizar, volte à tela de configuração do Foundry, abra **Sistemas de jogo** e clique em **Verificar atualização** no Arcana Primária. O manifesto aponta para um ZIP versionado de distribuição. Não é necessário desinstalar o sistema nem o mundo.

Para testar as fichas, abra um mundo de Arcana Primária, acesse **Atores → Criar ator** e selecione aventureiro (`character`), funil (`funnel`) ou monstro (`monster`). A ficha nativa é a padrão para os três tipos.

### Modelos de ficha

Para aventureiros e personagens de nível zero, há dois modelos nas configurações de ficha do ator:

- **Arcana Primária - Ficha**: modelo interativo padrão, com as abas desenvolvidas para o Foundry.
- **Arcana Primária — Ficha clássica (PDF original)**: reprodução visual da ficha editável oficial v2, com as duas páginas originais e campos digitais posicionados pelo AcroForm.

Para configurar o segundo modelo, obtenha gratuitamente o pacote de fichas na [página de recursos de Arcana Primária](https://arcanaprimaria.com/recursos). Extraia o arquivo `Arcana Primária Ficha Editável v2.pdf` (duas páginas). No Foundry, selecione a ficha clássica nas configurações do ator e, como mestre, clique em **Importar PDF**. O arquivo é validado, carregado na pasta do mundo e compartilhado pelos personagens nesse mundo. Não é necessário repetir o processo por personagem. A arte permanece exatamente a do PDF original, sem alterações, e o PDF não está incluído no repositório.

Clique nos nomes de atributos e proteções para rolar, nos títulos de equipamentos e habilidades para adicionar, no nome de uma arma para atacar, em uma magia para conjurar e em uma habilidade para enviar ao chat. O painel Gerenciar mantém as ferramentas que não aparecem nas páginas impressas (inventário completo, retrato, idiomas, anotações, recursos e ajustes). A munição é um registro editável. Quando o máximo de usos de um círculo é configurado, a preparação e a conjuração padrão respeitam esse limite e restaurar magia repõe os usos. Todas as fichas usam o mesmo ator e não exigem conversão de dados.

### Publicação de atualizações

1. Use versões incrementais dentro do marco ativo de habilidades de classe (`0.1.7.3.x`). Mudanças para o próximo marco dependem de autorização expressa do mantenedor.
2. Prepare os arquivos e o `system.json`, com `download` apontando para o ZIP da branch `release-<versão>`.
3. Crie a branch de distribuição e confirme que seu manifesto contém a nova versão e o mesmo URL de download.
4. Só depois publique esse manifesto na branch `main` para disponibilizar a atualização no Foundry.

Não modifique branches de distribuição já publicadas; use uma nova versão para cada atualização. Para instalação manual, extraia o ZIP para `Data/systems/arcana-primaria`. Use um mundo de teste.

## Desenvolvimento

Consulte o [roteiro](ROADMAP.md) e o [histórico de alterações](CHANGELOG.md). Contribuições e sugestões são bem-vindas por meio das Issues e Pull Requests.

## Licenciamento

O código original é disponibilizado sob a MIT, com as ressalvas do [NOTICE](NOTICE.md). Conteúdo aberto do RPG permanece sob a [OGL 1.0a](OGL-1.0a.txt). A autorização para este projeto não transforma a identidade de produto em conteúdo aberto nem concede sublicenças sobre marcas, arte ou material reservado.

**Este projeto não é uma publicação oficial das Edições Arcanas.** Todos os direitos sobre Arcana Primária permanecem com seus titulares.

### Capa do mundo

O manifesto define a nova arte como fundo padrão. Em mundos já existentes, abra Ajustes da ficha como mestre, clique em **Selecionar capa do mundo** e salve na configuração nativa. O caminho é `systems/arcana-primaria/assets/sheet/system-cover.png`.

### Equipamentos mágicos

O editor de arma e proteção utiliza um bônus de encantamento separado dos ajustes manuais. Ative Item mágico para aplicar o bônus ao ataque/dano da arma ou à CA da proteção. As cargas podem ser administradas pelo próprio item, com opção de recarga no descanso de dia completo. As propriedades especiais são descritivas.
