// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/orders.ts anpassen (oder den Server).
import type { CampaignDetail, CampaignList } from '../../api/orders.ts'

export const aktion: (CampaignDetail)[] = [
 {
  "articles": [
   {
    "id": 305,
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
    "id": 306,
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
    "id": 307,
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
  "deadline": "2026-12-19",
  "department": null,
  "from": "Schützenverein Musterstadt 1823 e.V.",
  "id": 155,
  "orders": [
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1285,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "24.50",
      "article": 306,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "M"
     },
     {
      "amount": "8.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 17369,
    "name": "Emil Annahmer",
    "note": "",
    "number": "2011",
    "total": "91.50",
    "updated_at": "2026-12-01T21:07:32.745114Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1289,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "M"
     },
     {
      "amount": "24.50",
      "article": 306,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "L"
     }
    ],
    "membership": 17373,
    "name": "Jakob Annahmer",
    "note": "",
    "number": "2015",
    "total": "83.50",
    "updated_at": "2026-12-01T21:07:32.755338Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1288,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "24.50",
      "article": 306,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "L"
     },
     {
      "amount": "8.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 17372,
    "name": "Carsten Ausgedachtler",
    "note": "",
    "number": "2014",
    "total": "91.50",
    "updated_at": "2026-12-01T21:07:32.752741Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1278,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "24.50",
      "article": 306,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "M"
     }
    ],
    "membership": 17361,
    "name": "Ida Ausgedachtler",
    "note": "",
    "number": "2003",
    "total": "83.50",
    "updated_at": "2026-12-01T21:07:32.732174Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1283,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XL"
     },
     {
      "amount": "24.50",
      "article": 306,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "4.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 17367,
    "name": "Walter Ausgedachtler",
    "note": "",
    "number": "2009",
    "total": "87.50",
    "updated_at": "2026-12-01T21:07:32.740350Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1281,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XXL"
     }
    ],
    "membership": 17364,
    "name": "Oskar Entwurfner",
    "note": "",
    "number": "2006",
    "total": "59.00",
    "updated_at": "2026-12-01T21:07:32.737359Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1292,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "S"
     }
    ],
    "membership": 17389,
    "name": "Mia Erdachtberg",
    "note": "Bitte zur Versammlung mitbringen",
    "number": "2031",
    "total": "59.00",
    "updated_at": "2026-12-01T21:07:39.246180Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1290,
    "invoice": null,
    "lines": [
     {
      "amount": "4.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 17374,
    "name": "Hannes Exemplarius",
    "note": "",
    "number": "2016",
    "total": "4.00",
    "updated_at": "2026-12-01T21:07:32.757161Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1276,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "8.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 17359,
    "name": "Walter Platzhalter-Berg",
    "note": "",
    "number": "2001",
    "total": "67.00",
    "updated_at": "2026-12-01T21:07:32.727674Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1291,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "M"
     },
     {
      "amount": "24.50",
      "article": 306,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "XXL"
     },
     {
      "amount": "4.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 17375,
    "name": "Albert Probandt",
    "note": "",
    "number": "2017",
    "total": "87.50",
    "updated_at": "2026-12-01T21:07:32.758388Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1280,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "L"
     },
     {
      "amount": "24.50",
      "article": 306,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "S"
     }
    ],
    "membership": 17363,
    "name": "Eva Probandt",
    "note": "",
    "number": "2005",
    "total": "83.50",
    "updated_at": "2026-12-01T21:07:32.735972Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1284,
    "invoice": null,
    "lines": [
     {
      "amount": "8.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 17368,
    "name": "Viktor Probst-Erfunden",
    "note": "",
    "number": "2010",
    "total": "8.00",
    "updated_at": "2026-12-01T21:07:32.743651Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1282,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "L"
     },
     {
      "amount": "4.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 17365,
    "name": "Albert Pseudonymer",
    "note": "",
    "number": "2007",
    "total": "63.00",
    "updated_at": "2026-12-01T21:07:32.738219Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1286,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "S"
     },
     {
      "amount": "24.50",
      "article": 306,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "XL"
     },
     {
      "amount": "4.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 17370,
    "name": "Jakob Pseudonymer",
    "note": "",
    "number": "2012",
    "total": "87.50",
    "updated_at": "2026-12-01T21:07:32.748562Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1287,
    "invoice": null,
    "lines": [
     {
      "amount": "8.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 17371,
    "name": "Jakob Pseudonymer",
    "note": "",
    "number": "2013",
    "total": "8.00",
    "updated_at": "2026-12-01T21:07:32.751489Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1279,
    "invoice": null,
    "lines": [
     {
      "amount": "59.00",
      "article": 305,
      "name": "Softshelljacke",
      "price": "59.00",
      "quantity": 1,
      "variant": "S"
     },
     {
      "amount": "8.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 17362,
    "name": "Jakob Schablonenkamp",
    "note": "",
    "number": "2004",
    "total": "67.00",
    "updated_at": "2026-12-01T21:07:32.733657Z"
   },
   {
    "entered_by_board": false,
    "handed_out": false,
    "handed_out_at": null,
    "id": 1277,
    "invoice": null,
    "lines": [
     {
      "amount": "24.50",
      "article": 306,
      "name": "Poloshirt",
      "price": "24.50",
      "quantity": 1,
      "variant": "M"
     },
     {
      "amount": "4.00",
      "article": 307,
      "name": "Anstecknadel",
      "price": "4.00",
      "quantity": 1,
      "variant": ""
     }
    ],
    "membership": 17360,
    "name": "Hanna Simulanski",
    "note": "",
    "number": "2002",
    "total": "28.50",
    "updated_at": "2026-12-01T21:07:32.730486Z"
   }
  ],
  "payment_category": null,
  "published_at": "2026-11-26T21:07:32.408419Z",
  "push": false,
  "pushed": false,
  "state": "open",
  "sums": [
   {
    "amount": "767.00",
    "article": 305,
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
    "article": 306,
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
    "article": 307,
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
    "id": 308,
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
  "closed_at": "2026-11-12T21:07:32.408419Z",
  "club_pays": true,
  "deadline": "2026-11-11",
  "department": null,
  "from": "Schützenverein Musterstadt 1823 e.V.",
  "id": 156,
  "orders": [],
  "payment_category": null,
  "published_at": "2026-10-17T21:07:32.408419Z",
  "push": false,
  "pushed": false,
  "state": "closed",
  "sums": [
   {
    "amount": null,
    "article": 308,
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
    "id": 309,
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
  "closed_at": "2026-12-01T21:07:41.863887Z",
  "club_pays": false,
  "deadline": "2026-12-15",
  "department": 4457,
  "from": "Artilleriekorps",
  "id": 157,
  "orders": [
   {
    "entered_by_board": true,
    "handed_out": true,
    "handed_out_at": "2026-12-01T21:07:41.818538Z",
    "id": 1293,
    "invoice": {
     "id": 154,
     "number": "R2026-0002",
     "outstanding": "20.00",
     "status": "open",
     "total": "20.00"
    },
    "lines": [
     {
      "amount": "20.00",
      "article": 309,
      "name": "Festschrift",
      "price": "10.00",
      "quantity": 2,
      "variant": ""
     }
    ],
    "membership": 17463,
    "name": "Ida Musterkötter",
    "note": "",
    "number": "2105",
    "total": "20.00",
    "updated_at": "2026-12-01T21:07:41.964100Z"
   }
  ],
  "payment_category": 1075,
  "published_at": "2026-12-01T21:07:41.633650Z",
  "push": false,
  "pushed": false,
  "state": "closed",
  "sums": [
   {
    "amount": "20.00",
    "article": 309,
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
    "deadline": "2026-12-19",
    "id": 155,
    "orders": 17,
    "state": "open",
    "title": "Vereinsjacke und Poloshirt",
    "unit": ""
   },
   {
    "club_pays": true,
    "deadline": "2026-11-11",
    "id": 156,
    "orders": 0,
    "state": "closed",
    "title": "Größenabfrage Schützenhemden",
    "unit": ""
   },
   {
    "club_pays": false,
    "deadline": "2026-12-15",
    "id": 157,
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
    "id": 1075,
    "name": "Mitgliedsbeiträge"
   },
   {
    "id": 1078,
    "name": "Schützenfest Festzelt"
   },
   {
    "id": 1079,
    "name": "Schützenfest Getränke"
   },
   {
    "id": 1076,
    "name": "Spenden"
   },
   {
    "id": 1077,
    "name": "Zinsen"
   }
  ],
  "departments": [
   {
    "id": 4457,
    "name": "Artilleriekorps"
   },
   {
    "id": 4458,
    "name": "Batterie Donnerhall"
   },
   {
    "id": 4459,
    "name": "Batterie Pulverdampf"
   },
   {
    "id": 4445,
    "name": "Grenadierkorps"
   },
   {
    "id": 4446,
    "name": "Grenadierzug Eichenlaub"
   },
   {
    "id": 4448,
    "name": "Grenadierzug Frohsinn"
   },
   {
    "id": 4447,
    "name": "Grenadierzug Treue Kameraden"
   },
   {
    "id": 4467,
    "name": "Jugendgruppe"
   },
   {
    "id": 4449,
    "name": "Jägerkorps"
   },
   {
    "id": 4453,
    "name": "Jägerzug Edelweiß"
   },
   {
    "id": 4450,
    "name": "Jägerzug Grünröcke"
   },
   {
    "id": 4452,
    "name": "Jägerzug Hörnerklang"
   },
   {
    "id": 4451,
    "name": "Jägerzug Waldeslust"
   },
   {
    "id": 4460,
    "name": "Reiterkorps"
   },
   {
    "id": 4462,
    "name": "Reiterzug Hufeisen"
   },
   {
    "id": 4461,
    "name": "Reiterzug Steigbügel"
   },
   {
    "id": 4463,
    "name": "Scheibenschützen"
   },
   {
    "id": 4454,
    "name": "Schützenlust"
   },
   {
    "id": 4466,
    "name": "Tambourkorps Musterstadt"
   },
   {
    "id": 4455,
    "name": "Zug Fröhliche Runde"
   },
   {
    "id": 4456,
    "name": "Zug Gut Schuss"
   },
   {
    "id": 4464,
    "name": "Zug Ins Schwarze"
   },
   {
    "id": 4465,
    "name": "Zug Zehner"
   }
  ]
 }
]
