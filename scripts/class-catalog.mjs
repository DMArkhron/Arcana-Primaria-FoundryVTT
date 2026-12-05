// Catálogo mecânico estruturado — Guia do Aventureiro v1.1.
export const CLASS_CATALOG={
  "legionario": {
    "key": "legionario",
    "name": "Legionário",
    "group": "Guerreiro",
    "die": 8,
    "post": 2,
    "primary": "for",
    "saves": [
      [
        12,
        13,
        16
      ],
      [
        11,
        12,
        15
      ],
      [
        10,
        11,
        14
      ],
      [
        9,
        10,
        12
      ],
      [
        8,
        9,
        10
      ],
      [
        6,
        7,
        9
      ],
      [
        5,
        6,
        7
      ],
      [
        4,
        4,
        6
      ]
    ],
    "armor": "all",
    "armorLabel": "Todas",
    "weaponBonus": "all",
    "weaponLabel": "Todas",
    "xpGroup": "warrior",
    "xpThresholds": [
      0,
      2000,
      4000,
      7000,
      13000,
      25000,
      49000,
      94000,
      181750,
      276250,
      375250
    ],
    "xpStep": 99000,
    "casting": "none",
    "spellProgression": [],
    "dailySpellProgression": [],
    "description": "Especialista em defesa e proteção de aliados.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 18,
    "features": [
      "class:legionario:ataque-extra",
      "class:legionario:gasto-de-atributo",
      "class:legionario:defensor",
      "class:legionario:bloqueio-tatico",
      "class:legionario:ataque-com-escudo",
      "class:legionario:interceptar",
      "class:legionario:progressao-de-dano"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "",
    "castingTradition": "none",
    "castingRequirements": "",
    "castingRecovery": "",
    "resourceDefinitions": [
      {
        "key": "for",
        "name": "Gasto de FOR",
        "kind": "attribute",
        "maxFormula": "FOR",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "interceptar",
        "name": "Interceptar",
        "kind": "uses",
        "maxFormula": "1",
        "recovery": "round",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Proteção de Reflexos para defender aliado até 15 pés; recebe metade do dano e termina adjacente.",
        "recoveryMode": "reset"
      }
    ]
  },
  "arqueiro": {
    "key": "arqueiro",
    "name": "Arqueiro",
    "group": "Guerreiro",
    "die": 8,
    "post": 1,
    "primary": "des",
    "saves": [
      [
        12,
        13,
        16
      ],
      [
        11,
        12,
        15
      ],
      [
        10,
        11,
        14
      ],
      [
        9,
        10,
        12
      ],
      [
        8,
        9,
        10
      ],
      [
        6,
        7,
        9
      ],
      [
        5,
        6,
        7
      ],
      [
        4,
        4,
        6
      ]
    ],
    "armor": "mail",
    "armorLabel": "Cota de malha ou inferiores",
    "weaponBonus": "all",
    "weaponLabel": "Todas",
    "xpGroup": "warrior",
    "xpThresholds": [
      0,
      2000,
      4000,
      7000,
      13000,
      25000,
      49000,
      94000,
      181750,
      276250,
      375250
    ],
    "xpStep": 99000,
    "casting": "none",
    "spellProgression": [],
    "dailySpellProgression": [],
    "description": "Combatente especializado em ataques à distância.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 20,
    "features": [
      "class:arqueiro:ataque-extra",
      "class:arqueiro:gasto-de-atributo",
      "class:arqueiro:capacidade-extra",
      "class:arqueiro:sangue-frio",
      "class:arqueiro:atirador-letal",
      "class:arqueiro:tiro-de-precisao",
      "class:arqueiro:debilitar"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "",
    "castingTradition": "none",
    "castingRequirements": "",
    "castingRecovery": "",
    "resourceDefinitions": [
      {
        "key": "des",
        "name": "Gasto de DES",
        "kind": "attribute",
        "maxFormula": "DES",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      }
    ]
  },
  "barbaro": {
    "key": "barbaro",
    "name": "Bárbaro",
    "group": "Guerreiro",
    "die": 8,
    "post": 2,
    "primary": "for",
    "saves": [
      [
        12,
        13,
        16
      ],
      [
        11,
        12,
        15
      ],
      [
        10,
        11,
        14
      ],
      [
        9,
        10,
        12
      ],
      [
        8,
        9,
        10
      ],
      [
        6,
        7,
        9
      ],
      [
        5,
        6,
        7
      ],
      [
        4,
        4,
        6
      ]
    ],
    "armor": "all",
    "armorLabel": "Todas",
    "weaponBonus": "all",
    "weaponLabel": "Todas",
    "xpGroup": "warrior",
    "xpThresholds": [
      0,
      2000,
      4000,
      7000,
      13000,
      25000,
      49000,
      94000,
      181750,
      276250,
      375250
    ],
    "xpStep": 99000,
    "casting": "none",
    "spellProgression": [],
    "dailySpellProgression": [],
    "description": "Guerreiro dos ermos, resistente e feroz.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 22,
    "features": [
      "class:barbaro:ataque-extra",
      "class:barbaro:gasto-de-atributo",
      "class:barbaro:pele-de-ferro",
      "class:barbaro:furia-de-aco",
      "class:barbaro:grandes-armas",
      "class:barbaro:escalar-superficies-dificeis",
      "class:barbaro:sobrevivente-endurecido",
      "class:barbaro:intimidante"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "",
    "castingTradition": "none",
    "castingRequirements": "",
    "castingRecovery": "",
    "resourceDefinitions": [
      {
        "key": "for",
        "name": "Gasto de FOR",
        "kind": "attribute",
        "maxFormula": "FOR",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      }
    ]
  },
  "gladiador": {
    "key": "gladiador",
    "name": "Gladiador",
    "group": "Guerreiro",
    "die": 8,
    "post": 1,
    "primary": "for",
    "saves": [
      [
        12,
        13,
        16
      ],
      [
        11,
        12,
        15
      ],
      [
        10,
        11,
        14
      ],
      [
        9,
        10,
        12
      ],
      [
        8,
        9,
        10
      ],
      [
        6,
        7,
        9
      ],
      [
        5,
        6,
        7
      ],
      [
        4,
        4,
        6
      ]
    ],
    "armor": "mail",
    "armorLabel": "Cota de malha ou inferiores",
    "weaponBonus": "all",
    "weaponLabel": "Todas",
    "xpGroup": "warrior",
    "xpThresholds": [
      0,
      2000,
      4000,
      7000,
      13000,
      25000,
      49000,
      94000,
      181750,
      276250,
      375250
    ],
    "xpStep": 99000,
    "casting": "none",
    "spellProgression": [],
    "dailySpellProgression": [],
    "description": "Combatente de arena, ágil e ambidestro.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 24,
    "features": [
      "class:gladiador:ataque-extra",
      "class:gladiador:gasto-de-atributo",
      "class:gladiador:movimento-rapido",
      "class:gladiador:ambidestro",
      "class:gladiador:desarmar",
      "class:gladiador:pericia",
      "class:gladiador:nascido-na-arena"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "",
    "castingTradition": "none",
    "castingRequirements": "",
    "castingRecovery": "",
    "resourceDefinitions": [
      {
        "key": "for",
        "name": "Gasto de FOR",
        "kind": "attribute",
        "maxFormula": "FOR",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      }
    ]
  },
  "lanceiro": {
    "key": "lanceiro",
    "name": "Lanceiro",
    "group": "Guerreiro",
    "die": 8,
    "post": 1,
    "primary": "for",
    "saves": [
      [
        12,
        13,
        16
      ],
      [
        11,
        12,
        15
      ],
      [
        10,
        11,
        14
      ],
      [
        9,
        10,
        12
      ],
      [
        8,
        9,
        10
      ],
      [
        6,
        7,
        9
      ],
      [
        5,
        6,
        7
      ],
      [
        4,
        4,
        6
      ]
    ],
    "armor": "all",
    "armorLabel": "Todas",
    "weaponBonus": "all",
    "weaponLabel": "Todas",
    "xpGroup": "warrior",
    "xpThresholds": [
      0,
      2000,
      4000,
      7000,
      13000,
      25000,
      49000,
      94000,
      181750,
      276250,
      375250
    ],
    "xpStep": 99000,
    "casting": "none",
    "spellProgression": [],
    "dailySpellProgression": [],
    "description": "Cavaleiro especialista em lanças e investidas.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 26,
    "features": [
      "class:lanceiro:ataque-extra",
      "class:lanceiro:gasto-de-atributo",
      "class:lanceiro:rasteira",
      "class:lanceiro:oportunidade",
      "class:lanceiro:olhar-de-falcao",
      "class:lanceiro:investida-brutal"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "",
    "castingTradition": "none",
    "castingRequirements": "",
    "castingRecovery": "",
    "resourceDefinitions": [
      {
        "key": "for",
        "name": "Gasto de FOR",
        "kind": "attribute",
        "maxFormula": "FOR",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      }
    ]
  },
  "clerigo": {
    "key": "clerigo",
    "name": "Clérigo",
    "group": "Divino",
    "die": 6,
    "post": 1,
    "primary": "sab",
    "saves": [
      [
        12,
        14,
        13
      ],
      [
        11,
        13,
        12
      ],
      [
        10,
        12,
        11
      ],
      [
        9,
        11,
        10
      ],
      [
        8,
        9,
        9
      ],
      [
        7,
        7,
        7
      ],
      [
        6,
        6,
        6
      ],
      [
        5,
        5,
        4
      ]
    ],
    "armor": "all",
    "armorLabel": "Todas",
    "weaponBonus": "blessed",
    "weaponLabel": "Armas abençoadas",
    "xpGroup": "divine",
    "xpThresholds": [
      0,
      3000,
      6000,
      10000,
      17000,
      30500,
      56000,
      103250,
      193250,
      290000,
      391250
    ],
    "xpStep": 101250,
    "casting": "divine",
    "spellProgression": [
      [
        1
      ],
      [
        2
      ],
      [
        2,
        1
      ],
      [
        2,
        2
      ],
      [
        2,
        2,
        1
      ],
      [
        2,
        2,
        2
      ],
      [
        2,
        2,
        2,
        1
      ],
      [
        3,
        2,
        2,
        2
      ],
      [
        3,
        3,
        3,
        2
      ],
      [
        3,
        3,
        3,
        3,
        1
      ],
      [
        4,
        4,
        4,
        3,
        1
      ],
      [
        4,
        4,
        4,
        4,
        2
      ],
      [
        5,
        5,
        5,
        4,
        2
      ],
      [
        5,
        5,
        5,
        4,
        3,
        1
      ],
      [
        5,
        5,
        5,
        5,
        3,
        1
      ],
      [
        5,
        5,
        5,
        5,
        4,
        2
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        4,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        4,
        2
      ]
    ],
    "dailySpellProgression": [],
    "description": "Sacerdote dedicado a milagres e ao combate sagrado.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 28,
    "features": [
      "class:clerigo:gasto-de-atributo",
      "class:clerigo:armas-abencoadas",
      "class:clerigo:magias",
      "class:clerigo:exorcismo-poder-de-fe",
      "class:clerigo:lealdade-de-fe"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "sab",
    "castingTradition": "divine",
    "castingRequirements": "Símbolo sagrado",
    "castingRecovery": "Amanhecer; 1 hora de oração ou meditação",
    "resourceDefinitions": [
      {
        "key": "sab",
        "name": "Gasto de SAB",
        "kind": "attribute",
        "maxFormula": "SAB",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "spellcasting",
        "name": "Conjuração",
        "kind": "spell-circles",
        "maxFormula": "spellProgression",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Amanhecer; 1 hora de oração ou meditação",
        "recoveryMode": "reset"
      }
    ]
  },
  "paladino": {
    "key": "paladino",
    "name": "Paladino",
    "group": "Divino",
    "die": 8,
    "post": 2,
    "primary": "for",
    "saves": [
      [
        13,
        13,
        14
      ],
      [
        12,
        12,
        13
      ],
      [
        11,
        11,
        12
      ],
      [
        8,
        8,
        11
      ],
      [
        7,
        7,
        10
      ],
      [
        6,
        6,
        8
      ],
      [
        5,
        5,
        7
      ],
      [
        4,
        4,
        5
      ]
    ],
    "armor": "all",
    "armorLabel": "Todas",
    "weaponBonus": "all",
    "weaponLabel": "Todas",
    "xpGroup": "warrior",
    "xpThresholds": [
      0,
      2000,
      4000,
      7000,
      13000,
      25000,
      49000,
      94000,
      181750,
      276250,
      375250
    ],
    "xpStep": 99000,
    "casting": "paladin",
    "spellProgression": [],
    "dailySpellProgression": [
      {
        "from": 1,
        "to": 3,
        "uses": 1,
        "maxCircle": 1
      },
      {
        "from": 4,
        "to": 9,
        "uses": 2,
        "maxCircle": 2
      },
      {
        "from": 10,
        "to": 15,
        "uses": 4,
        "maxCircle": 3
      },
      {
        "from": 16,
        "to": 20,
        "uses": 6,
        "maxCircle": 4
      }
    ],
    "description": "Defensor sagrado e guerreiro disciplinado.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 30,
    "features": [
      "class:paladino:gasto-de-atributo",
      "class:paladino:combatente-cruzado",
      "class:paladino:aura-passiva",
      "class:paladino:cura-milagrosa",
      "class:paladino:protecao-divina",
      "class:paladino:exorcismo-poder-de-fe",
      "class:paladino:cavalo-de-guerra",
      "class:paladino:dano-adicional",
      "class:paladino:interrogador-nato",
      "class:paladino:juramento",
      "class:paladino:magias"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "sab",
    "castingTradition": "divine",
    "castingRequirements": "Juramento à divindade",
    "castingRecovery": "Diária",
    "resourceDefinitions": [
      {
        "key": "con",
        "name": "Gasto de CON",
        "kind": "attribute",
        "maxFormula": "CON",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "cura-milagrosa",
        "name": "Cura milagrosa",
        "kind": "uses",
        "maxFormula": "1",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Toca uma criatura para curar 2 PV por BN, usando uma ação.",
        "recoveryMode": "reset"
      },
      {
        "key": "interrogador-nato",
        "name": "Interrogador nato",
        "kind": "uses",
        "maxFormula": "1",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Uma vez ao dia, exige veracidade de criatura que falhe em proteção de Magia.",
        "recoveryMode": "reset"
      },
      {
        "key": "spellcasting",
        "name": "Conjuração",
        "kind": "daily-spells",
        "maxFormula": "dailySpellProgression",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Diária",
        "recoveryMode": "reset"
      }
    ]
  },
  "druida": {
    "key": "druida",
    "name": "Druida",
    "group": "Divino",
    "die": 6,
    "post": 1,
    "primary": "sab",
    "saves": [
      [
        12,
        14,
        13
      ],
      [
        11,
        13,
        12
      ],
      [
        10,
        12,
        11
      ],
      [
        9,
        11,
        10
      ],
      [
        7,
        9,
        9
      ],
      [
        5,
        7,
        8
      ],
      [
        5,
        6,
        7
      ],
      [
        4,
        5,
        5
      ]
    ],
    "armor": "leather",
    "armorLabel": "Somente couro",
    "weaponBonus": "wands-staves",
    "weaponLabel": "Varinhas e cajados",
    "xpGroup": "divine",
    "xpThresholds": [
      0,
      3000,
      6000,
      10000,
      17000,
      30500,
      56000,
      103250,
      193250,
      290000,
      391250
    ],
    "xpStep": 101250,
    "casting": "divine",
    "spellProgression": [
      [
        1
      ],
      [
        2
      ],
      [
        2,
        1
      ],
      [
        2,
        2
      ],
      [
        2,
        2,
        1
      ],
      [
        2,
        2,
        2
      ],
      [
        2,
        2,
        2,
        1
      ],
      [
        3,
        2,
        2,
        2
      ],
      [
        3,
        3,
        3,
        2
      ],
      [
        3,
        3,
        3,
        3,
        1
      ],
      [
        4,
        4,
        4,
        3,
        1
      ],
      [
        4,
        4,
        4,
        4,
        2
      ],
      [
        5,
        5,
        5,
        4,
        2
      ],
      [
        5,
        5,
        5,
        4,
        3,
        1
      ],
      [
        5,
        5,
        5,
        5,
        3,
        1
      ],
      [
        5,
        5,
        5,
        5,
        4,
        2
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        4,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        4,
        2
      ]
    ],
    "dailySpellProgression": [],
    "description": "Guardião da natureza e das transformações animais.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 32,
    "features": [
      "class:druida:gasto-de-atributo",
      "class:druida:transformacao-em-animal",
      "class:druida:sintonia-animal",
      "class:druida:limites-de-transformacao",
      "class:druida:identificar-plantas-venenos-e-agua-potavel",
      "class:druida:lealdade-natural",
      "class:druida:armas-druidicas",
      "class:druida:magias"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "sab",
    "castingTradition": "divine",
    "castingRequirements": "Pacto natural",
    "castingRecovery": "Diária",
    "resourceDefinitions": [
      {
        "key": "sab",
        "name": "Gasto de SAB",
        "kind": "attribute",
        "maxFormula": "SAB",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "transformacao",
        "name": "Transformação em animal",
        "kind": "uses",
        "maxFormula": "BN",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Transforma-se em animal de sintonia, Médio ou Pequeno, até seus DV; requer movimento.",
        "recoveryMode": "reset"
      },
      {
        "key": "sintonia-animal",
        "name": "Sintonia animal",
        "kind": "uses",
        "maxFormula": "1",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Toca animal vivo e testa SAB + BN, uma vez ao dia; começa com um animal em sintonia.",
        "recoveryMode": "reset"
      },
      {
        "key": "spellcasting",
        "name": "Conjuração",
        "kind": "spell-circles",
        "maxFormula": "spellProgression",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Diária",
        "recoveryMode": "reset"
      }
    ]
  },
  "monge": {
    "key": "monge",
    "name": "Monge",
    "group": "Divino",
    "die": 6,
    "post": 1,
    "primary": "int",
    "saves": [
      [
        13,
        12,
        15
      ],
      [
        12,
        11,
        14
      ],
      [
        11,
        10,
        13
      ],
      [
        10,
        8,
        12
      ],
      [
        9,
        6,
        10
      ],
      [
        8,
        5,
        8
      ],
      [
        7,
        5,
        6
      ],
      [
        4,
        4,
        5
      ]
    ],
    "armor": "none",
    "armorLabel": "Nenhuma",
    "weaponBonus": "unarmed",
    "weaponLabel": "Punhos",
    "xpGroup": "divine",
    "xpThresholds": [
      0,
      3000,
      6000,
      10000,
      17000,
      30500,
      56000,
      103250,
      193250,
      290000,
      391250
    ],
    "xpStep": 101250,
    "casting": "limited",
    "spellProgression": [
      [
        1
      ],
      [
        1
      ],
      [
        2,
        1
      ],
      [
        2,
        1
      ],
      [
        2,
        1
      ],
      [
        2,
        2,
        1
      ],
      [
        2,
        2,
        1
      ],
      [
        2,
        2,
        1
      ],
      [
        2,
        2,
        2,
        1
      ],
      [
        2,
        2,
        2,
        1
      ],
      [
        2,
        2,
        2,
        1
      ],
      [
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        3,
        2,
        2,
        2,
        1
      ]
    ],
    "dailySpellProgression": [],
    "description": "Estudioso das artes marciais e da metafísica.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 34,
    "features": [
      "class:monge:gasto-de-atributo",
      "class:monge:espirito-combatente",
      "class:monge:caminhante-das-nuvens",
      "class:monge:meditacao",
      "class:monge:punhos-metafisicos",
      "class:monge:inspiracao-vital",
      "class:monge:fluidez-entropica",
      "class:monge:o-caminho-da-mente",
      "class:monge:filosofia-marcial",
      "class:monge:magias"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "int",
    "castingTradition": "psionic",
    "castingRequirements": "Meditação; sem grimório",
    "castingRecovery": "Diária",
    "resourceDefinitions": [
      {
        "key": "int",
        "name": "Gasto de INT",
        "kind": "attribute",
        "maxFormula": "INT",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "inspiracao-vital",
        "name": "Inspiração vital",
        "kind": "uses",
        "maxFormula": "1",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Ritual de uma hora, INT + BN CD 15; aliados a 15 pés recebem PV igual ao BN.",
        "recoveryMode": "reset"
      },
      {
        "key": "fluidez",
        "name": "Fluidez entrópica",
        "kind": "uses",
        "maxFormula": "1",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Escolhe diariamente: +1 dano com punhos e opção de empurrão; +2 CA; ou BN em testes sociais.",
        "recoveryMode": "reset"
      },
      {
        "key": "caminho-da-mente",
        "name": "O caminho da mente",
        "kind": "uses",
        "maxFormula": "1",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "INT + BN CD 15 para restaurar habilidade limitada ou uso de magia de um aliado.",
        "recoveryMode": "reset"
      },
      {
        "key": "spellcasting",
        "name": "Conjuração",
        "kind": "spell-circles",
        "maxFormula": "spellProgression",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Diária",
        "recoveryMode": "reset"
      }
    ]
  },
  "ladrao": {
    "key": "ladrao",
    "name": "Ladrão",
    "group": "Ladino",
    "die": 4,
    "post": 1,
    "primary": "des",
    "saves": [
      [
        14,
        12,
        17
      ],
      [
        13,
        11,
        16
      ],
      [
        12,
        10,
        15
      ],
      [
        11,
        9,
        14
      ],
      [
        9,
        7,
        12
      ],
      [
        7,
        6,
        10
      ],
      [
        6,
        5,
        8
      ],
      [
        5,
        4,
        7
      ]
    ],
    "armor": "leather",
    "armorLabel": "Somente couro",
    "weaponBonus": "finesse-ranged",
    "weaponLabel": "Finesse e alcance",
    "xpGroup": "rogue",
    "xpThresholds": [
      0,
      2000,
      4000,
      6000,
      10000,
      17500,
      37000,
      75250,
      154000,
      239500,
      329500
    ],
    "xpStep": 90000,
    "casting": "none",
    "spellProgression": [],
    "dailySpellProgression": [],
    "description": "Especialista em furtividade e tesouros.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 36,
    "features": [
      "class:ladrao:gasto-de-atributo",
      "class:ladrao:esconder-se-mover-se-silenciosamente",
      "class:ladrao:escalar-superficies-dificeis",
      "class:ladrao:detectar-armadilhas",
      "class:ladrao:desarmar-armadilha",
      "class:ladrao:ouvir-ruidos",
      "class:ladrao:furtar-bolsos",
      "class:ladrao:forjar-documentos",
      "class:ladrao:abrir-fechaduras",
      "class:ladrao:movimentos-felinos",
      "class:ladrao:golpe-de-sorte",
      "class:ladrao:giria-marginal"
    ],
    "languages": [
      "Gíria marginal"
    ],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "",
    "castingTradition": "none",
    "castingRequirements": "",
    "castingRecovery": "",
    "resourceDefinitions": [
      {
        "key": "des",
        "name": "Gasto de DES",
        "kind": "attribute",
        "maxFormula": "DES",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      }
    ]
  },
  "assassino": {
    "key": "assassino",
    "name": "Assassino",
    "group": "Ladino",
    "die": 4,
    "post": 1,
    "primary": "des",
    "saves": [
      [
        12,
        12,
        17
      ],
      [
        11,
        11,
        16
      ],
      [
        10,
        10,
        15
      ],
      [
        9,
        9,
        14
      ],
      [
        8,
        7,
        12
      ],
      [
        6,
        6,
        10
      ],
      [
        5,
        5,
        8
      ],
      [
        4,
        4,
        7
      ]
    ],
    "armor": "leather",
    "armorLabel": "Somente couro",
    "weaponBonus": "finesse-ranged",
    "weaponLabel": "Finesse e alcance",
    "xpGroup": "rogue",
    "xpThresholds": [
      0,
      2000,
      4000,
      6000,
      10000,
      17500,
      37000,
      75250,
      154000,
      239500,
      329500
    ],
    "xpStep": 90000,
    "casting": "none",
    "spellProgression": [],
    "dailySpellProgression": [],
    "description": "Especialista em discrição e anatomia.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 38,
    "features": [
      "class:assassino:gasto-de-atributo",
      "class:assassino:esconder-se-mover-se-silenciosamente",
      "class:assassino:escalar-superficies-dificeis",
      "class:assassino:ouvir-ruidos",
      "class:assassino:assassinar",
      "class:assassino:mestre-de-venenos",
      "class:assassino:camaleao-urbano",
      "class:assassino:lutador-letal",
      "class:assassino:giria-marginal"
    ],
    "languages": [
      "Gíria marginal"
    ],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "",
    "castingTradition": "none",
    "castingRequirements": "",
    "castingRecovery": "",
    "resourceDefinitions": [
      {
        "key": "des",
        "name": "Gasto de DES",
        "kind": "attribute",
        "maxFormula": "DES",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      }
    ]
  },
  "bardo": {
    "key": "bardo",
    "name": "Bardo",
    "group": "Ladino",
    "die": 4,
    "post": 1,
    "primary": "car",
    "saves": [
      [
        17,
        14,
        13
      ],
      [
        16,
        13,
        12
      ],
      [
        15,
        12,
        11
      ],
      [
        14,
        11,
        10
      ],
      [
        12,
        9,
        8
      ],
      [
        10,
        7,
        6
      ],
      [
        8,
        5,
        5
      ],
      [
        6,
        4,
        4
      ]
    ],
    "armor": "leather",
    "armorLabel": "Somente couro",
    "weaponBonus": "finesse-ranged",
    "weaponLabel": "Finesse e alcance",
    "xpGroup": "divine",
    "xpThresholds": [
      0,
      3000,
      6000,
      10000,
      17000,
      30500,
      56000,
      103250,
      193250,
      290000,
      391250
    ],
    "xpStep": 101250,
    "casting": "limited",
    "spellProgression": [
      [
        1
      ],
      [
        1
      ],
      [
        2,
        1
      ],
      [
        2,
        1
      ],
      [
        2,
        1
      ],
      [
        2,
        2,
        1
      ],
      [
        2,
        2,
        1
      ],
      [
        2,
        2,
        1
      ],
      [
        2,
        2,
        2,
        1
      ],
      [
        2,
        2,
        2,
        1
      ],
      [
        2,
        2,
        2,
        1
      ],
      [
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        3,
        2,
        2,
        2,
        1
      ],
      [
        3,
        3,
        2,
        2,
        2,
        1
      ]
    ],
    "dailySpellProgression": [],
    "description": "Artista e erudito de tradições arcanas.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 40,
    "features": [
      "class:bardo:gasto-de-atributo",
      "class:bardo:ouvir-ruidos",
      "class:bardo:espalhar-boatos",
      "class:bardo:cancao",
      "class:bardo:notas-letais",
      "class:bardo:decifrar-codigos-e-linguas",
      "class:bardo:imitacao-perfeita",
      "class:bardo:magias",
      "class:bardo:giria-marginal"
    ],
    "languages": [
      "Gíria marginal"
    ],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "car",
    "castingTradition": "mixed",
    "castingRequirements": "Instrumento musical",
    "castingRecovery": "Diária",
    "resourceDefinitions": [
      {
        "key": "car",
        "name": "Gasto de CAR",
        "kind": "attribute",
        "maxFormula": "CAR",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "spellcasting",
        "name": "Conjuração",
        "kind": "spell-circles",
        "maxFormula": "spellProgression",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Diária",
        "recoveryMode": "reset"
      }
    ]
  },
  "desbravador": {
    "key": "desbravador",
    "name": "Desbravador",
    "group": "Ladino",
    "die": 6,
    "post": 2,
    "primary": "des",
    "saves": [
      [
        13,
        12,
        15
      ],
      [
        12,
        11,
        14
      ],
      [
        11,
        10,
        13
      ],
      [
        10,
        8,
        12
      ],
      [
        9,
        6,
        10
      ],
      [
        8,
        5,
        8
      ],
      [
        7,
        5,
        6
      ],
      [
        4,
        4,
        5
      ]
    ],
    "armor": "leather",
    "armorLabel": "Somente couro",
    "weaponBonus": "bows-staves-one",
    "weaponLabel": "Arcos, bastões e armas de uma mão",
    "xpGroup": "ranger",
    "xpThresholds": [
      0,
      2000,
      4000,
      7000,
      12000,
      21000,
      42000,
      82500,
      168000,
      258000,
      352500
    ],
    "xpStep": 94500,
    "casting": "none",
    "spellProgression": [],
    "dailySpellProgression": [],
    "description": "Especialista em exploração e sobrevivência.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 42,
    "features": [
      "class:desbravador:gasto-de-atributo",
      "class:desbravador:sobrevivencialista",
      "class:desbravador:caca-predileta",
      "class:desbravador:ambidestro",
      "class:desbravador:domesticar-animal-selvagem",
      "class:desbravador:navegador-nato",
      "class:desbravador:esconder-se-mover-se-silenciosamente",
      "class:desbravador:escalar-superficies-dificeis",
      "class:desbravador:detectar-armadilhas",
      "class:desbravador:desarmar-armadilha",
      "class:desbravador:ouvir-ruidos"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "",
    "castingTradition": "none",
    "castingRequirements": "",
    "castingRecovery": "",
    "resourceDefinitions": [
      {
        "key": "des",
        "name": "Gasto de DES",
        "kind": "attribute",
        "maxFormula": "DES",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "caca-predileta",
        "name": "Caça predileta",
        "kind": "uses",
        "maxFormula": "1",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Escolhe espécie no início do dia, SAB + BN; sucesso concede +2 acerto e dano contra ela. CD depende dos DV.",
        "recoveryMode": "reset"
      }
    ]
  },
  "espiao": {
    "key": "espiao",
    "name": "Espião",
    "group": "Ladino",
    "die": 4,
    "post": 1,
    "primary": "des",
    "saves": [
      [
        14,
        12,
        14
      ],
      [
        13,
        11,
        13
      ],
      [
        12,
        10,
        12
      ],
      [
        11,
        9,
        11
      ],
      [
        9,
        7,
        9
      ],
      [
        7,
        6,
        7
      ],
      [
        6,
        5,
        6
      ],
      [
        5,
        4,
        5
      ]
    ],
    "armor": "leather",
    "armorLabel": "Somente couro",
    "weaponBonus": "finesse-ranged",
    "weaponLabel": "Finesse e alcance",
    "xpGroup": "rogue",
    "xpThresholds": [
      0,
      2000,
      4000,
      6000,
      10000,
      17500,
      37000,
      75250,
      154000,
      239500,
      329500
    ],
    "xpStep": 90000,
    "casting": "none",
    "spellProgression": [],
    "dailySpellProgression": [],
    "description": "Especialista em disfarces e informações.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 44,
    "features": [
      "class:espiao:gasto-de-atributo",
      "class:espiao:decifrar-codigos-e-linguas",
      "class:espiao:disfarce",
      "class:espiao:impeto-de-fuga",
      "class:espiao:escalar-superficies-dificeis",
      "class:espiao:esconder-se-mover-se-silenciosamente",
      "class:espiao:perito-em-armas-furtivas",
      "class:espiao:tiro-versatil",
      "class:espiao:desacordar-inimigo",
      "class:espiao:detectar-armadilhas",
      "class:espiao:desarmar-armadilha",
      "class:espiao:ouvir-ruidos"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "",
    "castingTradition": "none",
    "castingRequirements": "",
    "castingRecovery": "",
    "resourceDefinitions": [
      {
        "key": "des",
        "name": "Gasto de DES",
        "kind": "attribute",
        "maxFormula": "DES",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      }
    ]
  },
  "mago": {
    "key": "mago",
    "name": "Mago",
    "group": "Arcano",
    "die": 4,
    "post": 1,
    "primary": "int",
    "saves": [
      [
        15,
        17,
        12
      ],
      [
        14,
        16,
        11
      ],
      [
        13,
        15,
        10
      ],
      [
        13,
        14,
        9
      ],
      [
        12,
        12,
        7
      ],
      [
        12,
        10,
        5
      ],
      [
        11,
        8,
        4
      ],
      [
        10,
        6,
        4
      ]
    ],
    "armor": "none",
    "armorLabel": "Nenhuma",
    "weaponBonus": "arcane",
    "weaponLabel": "Cajados, varinhas, adagas e bestas leves",
    "xpGroup": "arcane",
    "xpThresholds": [
      0,
      3000,
      7000,
      13000,
      25000,
      49000,
      97000,
      178000,
      310750,
      452500,
      601000
    ],
    "xpStep": 148500,
    "casting": "arcane",
    "spellProgression": [
      [
        1
      ],
      [
        2
      ],
      [
        2,
        1
      ],
      [
        3,
        2
      ],
      [
        4,
        2,
        1
      ],
      [
        4,
        2,
        2
      ],
      [
        4,
        3,
        2,
        1
      ],
      [
        4,
        3,
        3,
        2
      ],
      [
        4,
        3,
        3,
        2,
        1
      ],
      [
        4,
        4,
        3,
        2,
        2
      ],
      [
        4,
        4,
        4,
        3,
        3
      ],
      [
        4,
        4,
        4,
        4,
        4,
        1
      ],
      [
        5,
        5,
        5,
        4,
        4,
        2
      ],
      [
        5,
        5,
        5,
        4,
        4,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        2
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        3,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        4,
        3,
        3,
        2
      ]
    ],
    "dailySpellProgression": [],
    "description": "Estudioso das artes arcanas.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 46,
    "features": [
      "class:mago:gasto-de-atributo",
      "class:mago:magias",
      "class:mago:imbuir-armas",
      "class:mago:escriba"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "int",
    "castingTradition": "arcane",
    "castingRequirements": "Lista de Mago",
    "castingRecovery": "Diária",
    "resourceDefinitions": [
      {
        "key": "int",
        "name": "Gasto de INT",
        "kind": "attribute",
        "maxFormula": "INT",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "escriba",
        "name": "Escriba",
        "kind": "uses",
        "maxFormula": "1",
        "recovery": "week",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "A partir do 3º nível, inscreve um pergaminho por semana; INT + BN CD15, magia conhecida de círculo abaixo do máximo, deduz uso diário.",
        "recoveryMode": "reset"
      },
      {
        "key": "spellcasting",
        "name": "Conjuração",
        "kind": "spell-circles",
        "maxFormula": "spellProgression",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Diária",
        "recoveryMode": "reset"
      }
    ]
  },
  "ilusionista": {
    "key": "ilusionista",
    "name": "Ilusionista",
    "group": "Arcano",
    "die": 4,
    "post": 1,
    "primary": "int",
    "saves": [
      [
        15,
        14,
        13
      ],
      [
        14,
        13,
        12
      ],
      [
        13,
        12,
        11
      ],
      [
        13,
        11,
        10
      ],
      [
        12,
        10,
        9
      ],
      [
        12,
        9,
        8
      ],
      [
        11,
        8,
        7
      ],
      [
        10,
        7,
        6
      ]
    ],
    "armor": "none",
    "armorLabel": "Nenhuma",
    "weaponBonus": "arcane",
    "weaponLabel": "Cajados, varinhas, adagas e bestas leves",
    "xpGroup": "arcane",
    "xpThresholds": [
      0,
      3000,
      7000,
      13000,
      25000,
      49000,
      97000,
      178000,
      310750,
      452500,
      601000
    ],
    "xpStep": 148500,
    "casting": "arcane",
    "spellProgression": [
      [
        1
      ],
      [
        2
      ],
      [
        2,
        1
      ],
      [
        3,
        2
      ],
      [
        4,
        2,
        1
      ],
      [
        4,
        2,
        2
      ],
      [
        4,
        3,
        2,
        1
      ],
      [
        4,
        3,
        3,
        2
      ],
      [
        4,
        3,
        3,
        2,
        1
      ],
      [
        4,
        4,
        3,
        2,
        2
      ],
      [
        4,
        4,
        4,
        3,
        3
      ],
      [
        4,
        4,
        4,
        4,
        4,
        1
      ],
      [
        5,
        5,
        5,
        4,
        4,
        2
      ],
      [
        5,
        5,
        5,
        4,
        4,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        2
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        3,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        4,
        3,
        3,
        2
      ]
    ],
    "dailySpellProgression": [],
    "description": "Arcanista especializado em ilusões.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 48,
    "features": [
      "class:ilusionista:gasto-de-atributo",
      "class:ilusionista:magias",
      "class:ilusionista:mestre-do-escapismo",
      "class:ilusionista:espetaculo-de-ilusoes",
      "class:ilusionista:imbuir-armas"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "int",
    "castingTradition": "arcane",
    "castingRequirements": "Lista de Ilusionista",
    "castingRecovery": "Diária",
    "resourceDefinitions": [
      {
        "key": "int",
        "name": "Gasto de INT",
        "kind": "attribute",
        "maxFormula": "INT",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "spellcasting",
        "name": "Conjuração",
        "kind": "spell-circles",
        "maxFormula": "spellProgression",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Diária",
        "recoveryMode": "reset"
      }
    ]
  },
  "necromante": {
    "key": "necromante",
    "name": "Necromante",
    "group": "Arcano",
    "die": 4,
    "post": 1,
    "primary": "int",
    "saves": [
      [
        13,
        17,
        13
      ],
      [
        12,
        16,
        12
      ],
      [
        11,
        15,
        11
      ],
      [
        10,
        14,
        10
      ],
      [
        8,
        12,
        9
      ],
      [
        6,
        10,
        8
      ],
      [
        4,
        8,
        7
      ],
      [
        4,
        6,
        6
      ]
    ],
    "armor": "none",
    "armorLabel": "Nenhuma",
    "weaponBonus": "arcane",
    "weaponLabel": "Cajados, varinhas, adagas e bestas leves",
    "xpGroup": "arcane",
    "xpThresholds": [
      0,
      3000,
      7000,
      13000,
      25000,
      49000,
      97000,
      178000,
      310750,
      452500,
      601000
    ],
    "xpStep": 148500,
    "casting": "arcane",
    "spellProgression": [
      [
        1
      ],
      [
        2
      ],
      [
        2,
        1
      ],
      [
        3,
        2
      ],
      [
        4,
        2,
        1
      ],
      [
        4,
        2,
        2
      ],
      [
        4,
        3,
        2,
        1
      ],
      [
        4,
        3,
        3,
        2
      ],
      [
        4,
        3,
        3,
        2,
        1
      ],
      [
        4,
        4,
        3,
        2,
        2
      ],
      [
        4,
        4,
        4,
        3,
        3
      ],
      [
        4,
        4,
        4,
        4,
        4,
        1
      ],
      [
        5,
        5,
        5,
        4,
        4,
        2
      ],
      [
        5,
        5,
        5,
        4,
        4,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        2
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        3,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        4,
        3,
        3,
        2
      ]
    ],
    "dailySpellProgression": [],
    "description": "Arcanista dedicado à metafísica da morte.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 50,
    "features": [
      "class:necromante:gasto-de-atributo",
      "class:necromante:magias",
      "class:necromante:fabricar-golem",
      "class:necromante:ativacao-do-golem",
      "class:necromante:laboratorio",
      "class:necromante:imbuir-armas"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "int",
    "castingTradition": "arcane",
    "castingRequirements": "Lista de Necromante",
    "castingRecovery": "Diária",
    "resourceDefinitions": [
      {
        "key": "int",
        "name": "Gasto de INT",
        "kind": "attribute",
        "maxFormula": "INT",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "golem-ativo",
        "name": "Fabricar golem",
        "kind": "maintained",
        "maxFormula": "1",
        "recovery": "maintained",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Cria um golem ativo por vez; PV 1d8 por BN e proteções de guerreiro em nível igual ao BN.",
        "recoveryMode": "manual"
      },
      {
        "key": "spellcasting",
        "name": "Conjuração",
        "kind": "spell-circles",
        "maxFormula": "spellProgression",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Diária",
        "recoveryMode": "reset"
      }
    ]
  },
  "psionico": {
    "key": "psionico",
    "name": "Psiônico",
    "group": "Arcano",
    "die": 4,
    "post": 1,
    "primary": "int",
    "saves": [
      [
        15,
        14,
        13
      ],
      [
        14,
        13,
        12
      ],
      [
        13,
        12,
        11
      ],
      [
        13,
        11,
        10
      ],
      [
        12,
        10,
        9
      ],
      [
        12,
        8,
        8
      ],
      [
        11,
        6,
        7
      ],
      [
        10,
        5,
        6
      ]
    ],
    "armor": "none",
    "armorLabel": "Nenhuma",
    "weaponBonus": "arcane",
    "weaponLabel": "Cajados, varinhas, adagas e bestas leves",
    "xpGroup": "arcane",
    "xpThresholds": [
      0,
      3000,
      7000,
      13000,
      25000,
      49000,
      97000,
      178000,
      310750,
      452500,
      601000
    ],
    "xpStep": 148500,
    "casting": "arcane",
    "spellProgression": [
      [
        1
      ],
      [
        2
      ],
      [
        2,
        1
      ],
      [
        3,
        2
      ],
      [
        4,
        2,
        1
      ],
      [
        4,
        2,
        2
      ],
      [
        4,
        3,
        2,
        1
      ],
      [
        4,
        3,
        3,
        2
      ],
      [
        4,
        3,
        3,
        2,
        1
      ],
      [
        4,
        4,
        3,
        2,
        2
      ],
      [
        4,
        4,
        4,
        3,
        3
      ],
      [
        4,
        4,
        4,
        4,
        4,
        1
      ],
      [
        5,
        5,
        5,
        4,
        4,
        2
      ],
      [
        5,
        5,
        5,
        4,
        4,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        2
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        2,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        3,
        3,
        3,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        4,
        3,
        3,
        2
      ]
    ],
    "dailySpellProgression": [],
    "description": "Especialista em clarividência e poderes mentais.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 52,
    "features": [
      "class:psionico:gasto-de-atributo",
      "class:psionico:magias",
      "class:psionico:leitura-fria",
      "class:psionico:preparado",
      "class:psionico:imbuir-armas"
    ],
    "languages": [],
    "catalogVersion": "0.1.7.0.2",
    "castingAttribute": "int",
    "castingTradition": "psionic",
    "castingRequirements": "Lista de Psiônico",
    "castingRecovery": "Diária",
    "resourceDefinitions": [
      {
        "key": "int",
        "name": "Gasto de INT",
        "kind": "attribute",
        "maxFormula": "INT",
        "recovery": "week",
        "recoveryAmount": 1,
        "maxPerRound": 1,
        "description": "Usa o atributo atual; regeneração de 1 ponto por semana. Limite global de 1 ponto gasto por rodada.",
        "recoveryMode": "amount"
      },
      {
        "key": "spellcasting",
        "name": "Conjuração",
        "kind": "spell-circles",
        "maxFormula": "spellProgression",
        "recovery": "day",
        "recoveryAmount": 0,
        "maxPerRound": 0,
        "description": "Diária",
        "recoveryMode": "reset"
      }
    ]
  }
};
export const ANCESTRY_CATALOG={
  "humano": {
    "key": "humano",
    "name": "Humano",
    "size": "Médio",
    "ageMin": 50,
    "ageMax": 75,
    "sleepHours": 0,
    "languages": [
      "Comum"
    ],
    "description": "Experiência em negociação, liderança e expedições.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 14,
    "features": [
      "ancestry:humano:negociacao-e-lideranca"
    ],
    "catalogVersion": "0.1.7.0.2",
    "resourceDefinitions": []
  },
  "elfo": {
    "key": "elfo",
    "name": "Elfo",
    "size": "Médio",
    "ageMin": 350,
    "ageMax": 750,
    "sleepHours": 3,
    "languages": [
      "Comum",
      "Élfico"
    ],
    "description": "Tradições arcanas e ancestrais; dorme três horas por dia.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 14,
    "features": [
      "ancestry:elfo:tradicoes-ancestrais",
      "ancestry:elfo:sono-reduzido"
    ],
    "catalogVersion": "0.1.7.0.2",
    "resourceDefinitions": []
  },
  "meio-elfo": {
    "key": "meio-elfo",
    "name": "Meio-elfo",
    "size": "Médio",
    "ageMin": 125,
    "ageMax": 300,
    "sleepHours": 4,
    "languages": [
      "Comum",
      "Élfico"
    ],
    "description": "Facilidade diplomática e erudição; dorme quatro horas por dia.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 15,
    "features": [
      "ancestry:meio-elfo:diplomacia",
      "ancestry:meio-elfo:sono-reduzido"
    ],
    "catalogVersion": "0.1.7.0.2",
    "resourceDefinitions": []
  },
  "anao": {
    "key": "anao",
    "name": "Anão",
    "size": "Pequeno",
    "ageMin": 200,
    "ageMax": 300,
    "sleepHours": 0,
    "languages": [
      "Comum",
      "Anão"
    ],
    "description": "Conhecimento de arquitetura em pedra e habilidade artesanal.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 15,
    "features": [
      "ancestry:anao:artifice-e-arquitetura"
    ],
    "catalogVersion": "0.1.7.0.2",
    "resourceDefinitions": []
  },
  "pequenino": {
    "key": "pequenino",
    "name": "Pequenino",
    "size": "Pequeno",
    "ageMin": 100,
    "ageMax": 200,
    "sleepHours": 0,
    "languages": [
      "Comum",
      "Pequenino"
    ],
    "description": "Furtividade natural e convivência social.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 15,
    "features": [
      "ancestry:pequenino:furtividade-natural"
    ],
    "catalogVersion": "0.1.7.0.2",
    "resourceDefinitions": []
  },
  "gnomo": {
    "key": "gnomo",
    "name": "Gnomo",
    "size": "Pequeno",
    "ageMin": 200,
    "ageMax": 500,
    "sleepHours": 0,
    "languages": [
      "Comum",
      "Gnômico"
    ],
    "description": "Criatividade, engenho e conhecimento de armadilhas.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 15,
    "features": [
      "ancestry:gnomo:engenho-e-armadilhas"
    ],
    "catalogVersion": "0.1.7.0.2",
    "resourceDefinitions": []
  },
  "orc": {
    "key": "orc",
    "name": "Orc",
    "size": "Médio",
    "ageMin": 50,
    "ageMax": 75,
    "sleepHours": 0,
    "languages": [
      "Comum",
      "Orc"
    ],
    "description": "Tradição de combate e estratégia.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 16,
    "features": [
      "ancestry:orc:tradicao-guerreira"
    ],
    "catalogVersion": "0.1.7.0.2",
    "resourceDefinitions": []
  },
  "goblin": {
    "key": "goblin",
    "name": "Goblin",
    "size": "Pequeno",
    "ageMin": 40,
    "ageMax": 60,
    "sleepHours": 0,
    "languages": [
      "Comum",
      "Goblin"
    ],
    "description": "Agilidade e conhecimento de fauna e flora.",
    "source": "Guia do Aventureiro v1.1",
    "sourcePage": 16,
    "features": [
      "ancestry:goblin:conhecimento-natural"
    ],
    "catalogVersion": "0.1.7.0.2",
    "resourceDefinitions": []
  }
};
export const normalizeKey=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
export const findClass=name=>Object.hasOwn(CLASS_CATALOG,normalizeKey(name))?CLASS_CATALOG[normalizeKey(name)]:null;
export const findAncestry=name=>Object.hasOwn(ANCESTRY_CATALOG,normalizeKey(name))?ANCESTRY_CATALOG[normalizeKey(name)]:null;
export const xpAtLevel=(entry,level)=>!entry||level<1?null:level<=entry.xpThresholds.length?entry.xpThresholds[level-1]:entry.xpThresholds.at(-1)+(level-entry.xpThresholds.length)*entry.xpStep;

export const classForActor=actor=>{const name=actor?.system?.className;const item=actor?.items?.find(i=>i.type==='class'&&normalizeKey(i.name)===normalizeKey(name));return item?.system??findClass(name);};
export const ancestryForActor=actor=>{const name=actor?.system?.ancestry;const item=actor?.items?.find(i=>i.type==='ancestry'&&normalizeKey(i.name)===normalizeKey(name));return item?.system??findAncestry(name);};
