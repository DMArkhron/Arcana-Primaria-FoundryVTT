// Base mecânica estruturada — Guia do Aventureiro v1.1, pp. 11, 14–52.
// Nenhuma ancestralidade impõe bônus de atributo ou requisitos de classe.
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": [
      "Gíria marginal"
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
    "features": [],
    "languages": [
      "Gíria marginal"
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
    "features": [],
    "languages": [
      "Gíria marginal"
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": [],
    "languages": []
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
    "features": []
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
    "features": []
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
    "features": []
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
    "features": []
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
    "features": []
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
    "features": []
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
    "features": []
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
    "features": []
  }
};
export const normalizeKey=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
export const findClass=name=>Object.hasOwn(CLASS_CATALOG,normalizeKey(name))?CLASS_CATALOG[normalizeKey(name)]:null;
export const findAncestry=name=>Object.hasOwn(ANCESTRY_CATALOG,normalizeKey(name))?ANCESTRY_CATALOG[normalizeKey(name)]:null;
export const xpAtLevel=(entry,level)=>!entry||level<1?null:level<=entry.xpThresholds.length?entry.xpThresholds[level-1]:entry.xpThresholds.at(-1)+(level-entry.xpThresholds.length)*entry.xpStep;

export const classForActor=actor=>{const name=actor?.system?.className;const item=actor?.items?.find(i=>i.type==='class'&&normalizeKey(i.name)===normalizeKey(name));return item?.system??findClass(name);};
export const ancestryForActor=actor=>{const name=actor?.system?.ancestry;const item=actor?.items?.find(i=>i.type==='ancestry'&&normalizeKey(i.name)===normalizeKey(name));return item?.system??findAncestry(name);};
