// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/orders.ts anpassen (oder den Server).
import type { CampaignDetail, CampaignList } from '../../api/orders.ts'

export const aktion: (CampaignDetail)[] = [
 {
  "articles": [
   {
    "id": 448,
    "max_per_member": null,
    "max_total": null,
    "name": "Softshelljacke",
    "price": "59.00",
    "text": "Wappen links auf der Brust",
    "variant_label": "Größe",
    "variants": [
     "S",
     "M",
     "L",
     "XL",
     "XXL"
    ]
   },
   {
    "id": 449,
    "max_per_member": null,
    "max_total": null,
    "name": "Poloshirt",
    "price": "24.50",
    "text": "Baumwolle, Wappen gestickt",
    "variant_label": "Größe",
    "variants": [
     "S",
     "M",
     "L",
     "XL",
     "XXL"
    ]
   },
   {
    "id": 450,
    "max_per_member": null,
    "max_total": null,
    "name": "Anstecknadel",
    "price": "4.00",
    "text": "Vereinswappen, emailliert",
    "variant_label": "",
    "variants": []
   }
  ],
  "audience": 212,
  "can_edit": true,
  "can_invoice": true,
  "closed_at": null,
  "club_pays": false,
  "deadline": "2026-12-20",
  "department": null,
  "from": "Schützenverein Musterstadt 1823 e.V.",
  "id": 226,
  "orders": [
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1894,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "24.50",
      "article": 449,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "M"
     },
     {
      "amount": "8.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 36659,
    "name": "Emil Annahmer",
    "note": "",
    "number": "2011",
    "total": "91.50",
    "updated_at": "2026-12-02T07:19:07.938567Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1898,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "M"
     },
     {
      "amount": "24.50",
      "article": 449,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "L"
     }
    ],
    "membership": 36663,
    "name": "Jakob Annahmer",
    "note": "",
    "number": "2015",
    "total": "83.50",
    "updated_at": "2026-12-02T07:19:07.943571Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1897,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "24.50",
      "article": 449,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "L"
     },
     {
      "amount": "8.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 36662,
    "name": "Carsten Ausgedachtler",
    "note": "",
    "number": "2014",
    "total": "91.50",
    "updated_at": "2026-12-02T07:19:07.942212Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1887,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "24.50",
      "article": 449,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "M"
     }
    ],
    "membership": 36651,
    "name": "Ida Ausgedachtler",
    "note": "",
    "number": "2003",
    "total": "83.50",
    "updated_at": "2026-12-02T07:19:07.932258Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1892,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XL"
     },
     {
      "amount": "24.50",
      "article": 449,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "4.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 36657,
    "name": "Walter Ausgedachtler",
    "note": "",
    "number": "2009",
    "total": "87.50",
    "updated_at": "2026-12-02T07:19:07.936919Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1890,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XXL"
     }
    ],
    "membership": 36654,
    "name": "Oskar Entwurfner",
    "note": "",
    "number": "2006",
    "total": "59.00",
    "updated_at": "2026-12-02T07:19:07.935383Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1901,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "S"
     }
    ],
    "membership": 36679,
    "name": "Mia Erdachtberg",
    "note": "Bitte zur Versammlung mitbringen",
    "number": "2031",
    "total": "59.00",
    "updated_at": "2026-12-02T07:19:13.376696Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1899,
    "invoice": null,
    "lines": [
     {
      "amount": "4.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 36664,
    "name": "Hannes Exemplarius",
    "note": "",
    "number": "2016",
    "total": "4.00",
    "updated_at": "2026-12-02T07:19:07.944647Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1885,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "8.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 36649,
    "name": "Walter Platzhalter-Berg",
    "note": "",
    "number": "2001",
    "total": "67.00",
    "updated_at": "2026-12-02T07:19:07.927854Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1900,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "M"
     },
     {
      "amount": "24.50",
      "article": 449,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "4.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 36665,
    "name": "Albert Probandt",
    "note": "",
    "number": "2017",
    "total": "87.50",
    "updated_at": "2026-12-02T07:19:07.945277Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1889,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "L"
     },
     {
      "amount": "24.50",
      "article": 449,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "S"
     }
    ],
    "membership": 36653,
    "name": "Eva Probandt",
    "note": "",
    "number": "2005",
    "total": "83.50",
    "updated_at": "2026-12-02T07:19:07.934375Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1893,
    "invoice": null,
    "lines": [
     {
      "amount": "8.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 36658,
    "name": "Viktor Probst-Erfunden",
    "note": "",
    "number": "2010",
    "total": "8.00",
    "updated_at": "2026-12-02T07:19:07.937976Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1891,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "L"
     },
     {
      "amount": "4.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 36655,
    "name": "Albert Pseudonymer",
    "note": "",
    "number": "2007",
    "total": "63.00",
    "updated_at": "2026-12-02T07:19:07.936061Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1895,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "S"
     },
     {
      "amount": "24.50",
      "article": 449,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "XL"
     },
     {
      "amount": "4.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 36660,
    "name": "Jakob Pseudonymer",
    "note": "",
    "number": "2012",
    "total": "87.50",
    "updated_at": "2026-12-02T07:19:07.940254Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1896,
    "invoice": null,
    "lines": [
     {
      "amount": "8.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 36661,
    "name": "Jakob Pseudonymer",
    "note": "",
    "number": "2013",
    "total": "8.00",
    "updated_at": "2026-12-02T07:19:07.941542Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1888,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 448,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "S"
     },
     {
      "amount": "8.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 36652,
    "name": "Jakob Schablonenkamp",
    "note": "",
    "number": "2004",
    "total": "67.00",
    "updated_at": "2026-12-02T07:19:07.933410Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1886,
    "invoice": null,
    "lines": [
     {
      "amount": "24.50",
      "article": 449,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "M"
     },
     {
      "amount": "4.00",
      "article": 450,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 36650,
    "name": "Hanna Simulanski",
    "note": "",
    "number": "2002",
    "total": "28.50",
    "updated_at": "2026-12-02T07:19:07.930847Z"
   }
  ],
  "payment_category": null,
  "published_at": "2026-11-27T07:19:07.717341Z",
  "push": false,
  "pushed": false,
  "state": "open",
  "sums": [
   {
    "amount": "767.00",
    "article": 448,
    "name": "Softshelljacke",
    "quantity": 13,
    "variant_label": "Größe",
    "variants": [
     {
      "quantity": 3,
      "variant": "S"
     },
     {
      "quantity": 2,
      "variant": "M"
     },
     {
      "quantity": 2,
      "variant": "L"
     },
     {
      "quantity": 1,
      "variant": "XL"
     },
     {
      "quantity": 5,
      "variant": "XXL"
     }
    ]
   },
   {
    "amount": "220.50",
    "article": 449,
    "name": "Poloshirt",
    "quantity": 9,
    "variant_label": "Größe",
    "variants": [
     {
      "quantity": 1,
      "variant": "S"
     },
     {
      "quantity": 3,
      "variant": "M"
     },
     {
      "quantity": 2,
      "variant": "L"
     },
     {
      "quantity": 1,
      "variant": "XL"
     },
     {
      "quantity": 2,
      "variant": "XXL"
     }
    ]
   },
   {
    "amount": "72.00",
    "article": 450,
    "name": "Anstecknadel",
    "quantity": 18,
    "variant_label": "",
    "variants": [
     {
      "quantity": 18,
      "variant": ""
     }
    ]
   }
  ],
  "text": "Softshelljacke und Poloshirt in Vereinsblau mit gesticktem Wappen. Die Rechnung kommt mit der Ausgabe.",
  "title": "Vereinsjacke und Poloshirt",
  "unit": "",
  "version": 1
 },
 {
  "articles": [
   {
    "id": 451,
    "max_per_member": null,
    "max_total": null,
    "name": "Schützenhemd",
    "price": null,
    "text": "",
    "variant_label": "Größe",
    "variants": [
     "S",
     "M",
     "L",
     "XL",
     "XXL"
    ]
   }
  ],
  "audience": 212,
  "can_edit": true,
  "can_invoice": false,
  "closed_at": "2026-11-13T07:19:07.717341Z",
  "club_pays": true,
  "deadline": "2026-11-12",
  "department": null,
  "from": "Schützenverein Musterstadt 1823 e.V.",
  "id": 227,
  "orders": [],
  "payment_category": null,
  "published_at": "2026-10-18T07:19:07.717341Z",
  "push": false,
  "pushed": false,
  "state": "closed",
  "sums": [
   {
    "amount": null,
    "article": 451,
    "name": "Schützenhemd",
    "quantity": 0,
    "variant_label": "Größe",
    "variants": [
     {
      "quantity": 0,
      "variant": "S"
     },
     {
      "quantity": 0,
      "variant": "M"
     },
     {
      "quantity": 0,
      "variant": "L"
     },
     {
      "quantity": 0,
      "variant": "XL"
     },
     {
      "quantity": 0,
      "variant": "XXL"
     }
    ]
   }
  ],
  "text": "Der Verein übernimmt die Kosten der neuen Hemden für den Festzug.",
  "title": "Größenabfrage Schützenhemden",
  "unit": "",
  "version": 1
 },
 {
  "articles": [
   {
    "id": 452,
    "left": 48,
    "max_per_member": 3,
    "max_total": 50,
    "name": "Festschrift",
    "price": "10.00",
    "text": "",
    "variant_label": "",
    "variants": []
   }
  ],
  "audience": 24,
  "can_edit": true,
  "can_invoice": true,
  "closed_at": "2026-12-02T07:19:16.946681Z",
  "club_pays": false,
  "deadline": "2026-12-16",
  "department": 3712,
  "from": "Artilleriekorps",
  "id": 228,
  "orders": [
   {
    "entered_by_board": true,
    "handed_out": true,
    "handed_out_at": "2026-12-02T07:19:16.902482Z",
    "id": 1902,
    "invoice": {
     "id": 191,
     "number": "R2026-0002",
     "outstanding": "20.00",
     "status": "open",
     "total": "20.00"
    },
    "lines": [
     {
      "amount": "20.00",
      "article": 452,
      "name": "Festschrift",
      "price": "10.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 36753,
    "name": "Ida Musterkötter",
    "note": "",
    "number": "2105",
    "total": "20.00",
    "updated_at": "2026-12-02T07:19:17.046674Z"
   }
  ],
  "payment_category": 1516,
  "published_at": "2026-12-02T07:19:16.704947Z",
  "push": false,
  "pushed": false,
  "state": "closed",
  "sums": [
   {
    "amount": "20.00",
    "article": 452,
    "name": "Festschrift",
    "quantity": 2,
    "variant_label": "",
    "variants": [
     {
      "quantity": 2,
      "variant": ""
     }
    ]
   }
  ],
  "text": "Die Festschrift erscheint zum Schützenfest.",
  "title": "Festschrift zum Jubiläum",
  "unit": "Artilleriekorps",
  "version": 3
 }
]

export const liste: (CampaignList)[] = [
 {
  "campaigns": [
   {
    "club_pays": false,
    "deadline": "2026-12-20",
    "id": 226,
    "orders": 17,
    "state": "open",
    "title": "Vereinsjacke und Poloshirt",
    "unit": ""
   },
   {
    "club_pays": true,
    "deadline": "2026-11-12",
    "id": 227,
    "orders": 0,
    "state": "closed",
    "title": "Größenabfrage Schützenhemden",
    "unit": ""
   },
   {
    "club_pays": false,
    "deadline": "2026-12-16",
    "id": 228,
    "orders": 1,
    "state": "closed",
    "title": "Festschrift zum Jubiläum",
    "unit": "Artilleriekorps"
   }
  ],
  "can_edit": true,
  "can_invoice": true,
  "categories": [
   {
    "id": 1516,
    "name": "Mitgliedsbeiträge"
   },
   {
    "id": 1519,
    "name": "Schützenfest Festzelt"
   },
   {
    "id": 1520,
    "name": "Schützenfest Getränke"
   },
   {
    "id": 1517,
    "name": "Spenden"
   },
   {
    "id": 1518,
    "name": "Zinsen"
   }
  ],
  "departments": [
   {
    "id": 3712,
    "name": "Artilleriekorps"
   },
   {
    "id": 3713,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 3714,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 3700,
    "name": "Grenadierkorps"
   },
   {
    "id": 3701,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 3703,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 3702,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 3722,
    "name": "Jugendgruppe"
   },
   {
    "id": 3704,
    "name": "Jägerkorps"
   },
   {
    "id": 3708,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 3705,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 3707,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 3706,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 3715,
    "name": "Reiterkorps"
   },
   {
    "id": 3717,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 3716,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 3718,
    "name": "Scheibenschützen"
   },
   {
    "id": 3709,
    "name": "Schützenlust"
   },
   {
    "id": 3721,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 3710,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 3711,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 3719,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 3720,
    "name": "Zug Zehner"
   }
  ]
 }
]
