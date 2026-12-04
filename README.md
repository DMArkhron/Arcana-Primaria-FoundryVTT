# Arcana Primária — Foundry VTT

Implementação **não oficial**, desenvolvida por DM Arkhron com autorização dos autores de Arcana Primária.

Arcana Primária é um RPG brasileiro de fantasia Old School criado por Alexandre Katz e Victor Troiani, publicado pelas Edições Arcanas.

- [Site do RPG](https://arcanaprimaria.com/)
- **Foundry VTT:** V14
- **Versão:** 0.1.3.2 (protótipo experimental)
- **Idioma:** Português brasileiro

## Recursos iniciais

- Fichas de aventureiro, nível zero e monstro, com abas e painel de estatísticas.
- 18 classes, atributos, bônus de nível e jogadas de proteção.
- Inventário, equipamentos, magias e habilidades.
- Carga opcional e contador de fadiga mágica.

## Instalação

No Foundry VTT, abra **Sistemas de jogo → Instalar sistema** e cole o manifesto:

```text
https://raw.githubusercontent.com/DMArkhron/Arcana-Primaria-FoundryVTT/main/system.json
```

O endereço do manifesto é permanente. Para atualizar, volte à tela de configuração do Foundry, abra **Sistemas de jogo** e clique em **Verificar atualização** no Arcana Primária. O manifesto aponta para um ZIP versionado de distribuição. Não é necessário desinstalar o sistema nem o mundo.

Para testar as fichas, abra um mundo de Arcana Primária, acesse **Atores → Criar ator** e selecione aventureiro (`character`), funil (`funnel`) ou monstro (`monster`). A ficha nativa é a padrão para os três tipos.

### Publicação de atualizações

1. Use versões incrementais dentro do marco ativo (`0.1.3.x`). A mudança para `0.1.4` depende de autorização expressa do mantenedor.
2. Prepare os arquivos e o `system.json`, com `download` apontando para o ZIP da branch `release-<versão>`.
3. Crie a branch de distribuição e confirme que seu manifesto contém a nova versão e o mesmo URL de download.
4. Só depois publique esse manifesto na branch `main` para disponibilizar a atualização no Foundry.

Não modifique branches de distribuição já publicadas; use uma nova versão para cada atualização. Para instalação manual, extraia o ZIP para `Data/systems/arcana-primaria`. Use um mundo de teste.

## Desenvolvimento

Consulte o [roteiro](ROADMAP.md) e o [histórico de alterações](CHANGELOG.md). Contribuições e sugestões são bem-vindas por meio das Issues e Pull Requests.

## Licenciamento

O código original é disponibilizado sob a MIT, com as ressalvas do [NOTICE](NOTICE.md). Conteúdo aberto do RPG permanece sob a [OGL 1.0a](OGL-1.0a.txt). A autorização para este projeto não transforma a identidade de produto em conteúdo aberto nem concede sublicenças sobre marcas, arte ou material reservado.

**Este projeto não é uma publicação oficial das Edições Arcanas.** Todos os direitos sobre Arcana Primária permanecem com seus titulares.
