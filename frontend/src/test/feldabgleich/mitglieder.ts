// Erzeugt von scripts/feldabgleich.mjs aus backend/config/feldabgleich, nicht von Hand ändern.
// Echte Antworten des Servers (Demoverein, erfundene Daten). Meldet die Typprüfung
// hier einen Fehler, passen Server und Typ nicht zusammen: den Typ in
// src/api/members.ts anpassen (oder den Server).
import type { ContactPerson, MemberDetail, MemberRow, MemberType, Page } from '../../api/members.ts'

export const akten: (MemberDetail)[] = [
 {
  "billing_address": {
   "attention": "Buchhaltung",
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "rechnung@muster.example",
   "leitweg_id": "",
   "name": "Muster GmbH",
   "order_reference": "B-1",
   "postal_code": "12345",
   "street": "Musterweg 1",
   "version": 1
  },
  "birth_date": "2003-07-08",
  "birth_year_only": false,
  "board_roles": [],
  "club_number": "2106",
  "contact": {
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "anke.annahmer2106@sv-musterstadt.test",
   "phone": "01234 733722",
   "postal_code": "12345",
   "street": "Kirchstraße 70"
  },
  "contact_for": [],
  "contact_persons": [],
  "contact_shared": true,
  "current_type": {
   "active": true,
   "id": 30086,
   "member_type": 639,
   "member_type_name": "aktiv",
   "reported": true,
   "valid_from": "2021-12-01",
   "valid_until": null
  },
  "department_roles": [
   {
    "department_name": "Art",
    "ended": [],
    "id": 12245,
    "role": 12316,
    "role_name": "Adjutant",
    "valid_from": "2021-12-01",
    "valid_until": "2026-12-02"
   }
  ],
  "departments": [
   {
    "department": 4072,
    "department_name": "Batterie Donnerhall",
    "id": 27977,
    "valid_from": "2021-12-01",
    "valid_until": null,
    "version": 1
   }
  ],
  "duration": {
   "club": {
    "days": 1828,
    "next": {
     "date": "2031-12-01",
     "years": 10
    },
    "precision": "day",
    "years": 5
   },
   "federation": null
  },
  "exit_reasons": [
   {
    "label": "Austritt",
    "value": "exit"
   },
   {
    "label": "Ausschluss",
    "value": "exclusion"
   },
   {
    "label": "Streichung",
    "value": "strike_off"
   },
   {
    "label": "Tod",
    "value": "death"
   },
   {
    "label": "Wechsel in anderen Verein",
    "value": "transfer"
   }
  ],
  "federation": null,
  "first_name": "Anke",
  "gender": "weiblich",
  "greetings_opt_out_at": null,
  "honorary_titles": {
   "federation": [],
   "own": [
    {
     "display_title": "Ehrenhauptmann",
     "fee_text": "",
     "id": 5,
     "note": "Beschluss der Versammlung",
     "owner_name": "SV Musterstadt",
     "title": 5,
     "title_name": "Ehrenmitglied",
     "valid_from": "2025-10-28",
     "valid_until": null,
     "version": 1,
     "year_only": false
    }
   ]
  },
  "households": [
   {
    "id": 9,
    "kind": "family",
    "name": "Familie Muster",
    "others": [
     {
      "member_id": 40172,
      "name": "Carsten Annahmer",
      "role": ""
     }
    ],
    "role": "",
    "since": "2025-10-28"
   }
  ],
  "id": 40086,
  "info_opt_out_at": null,
  "kind": "person",
  "last_name": "Annahmer",
  "managed_by": null,
  "organization": null,
  "other_memberships": null,
  "pays_fee_self": false,
  "periods": [
   {
    "entry_date": "2021-12-01",
    "exit_date": null,
    "exit_reason": "",
    "exit_reason_label": "",
    "id": 40086,
    "note": "",
    "version": 1
   }
  ],
  "person_id": 40090,
  "photo": {
   "approved": {
    "source": "board",
    "source_label": "Vorstand",
    "thumbnail_url": "/api/orgs/4058/members/40086/photo/?status=approved&v=1796196233&size=thumb",
    "uploaded_at": "2026-12-02T07:23:53.769791Z",
    "url": "/api/orgs/4058/members/40086/photo/?status=approved&v=1796196233"
   },
   "pending": null
  },
  "photo_consent_at": "2026-12-02",
  "photo_consent_source": "board",
  "purge_due": null,
  "purged": false,
  "status": "active",
  "summary": {
   "account": {
    "app": false,
    "has_access": false,
    "last_login": null,
    "mfa": false
   },
   "invoices": {
    "open": 0,
    "open_amount": "0.00",
    "overdue": 0
   }
  },
  "title": "",
  "type_history": [
   {
    "active": true,
    "id": 30086,
    "member_type": 639,
    "member_type_name": "aktiv",
    "reported": true,
    "valid_from": "2021-12-01",
    "valid_until": null
   }
  ],
  "version": 2
 },
 {
  "billing_address": null,
  "birth_date": "1996-11-08",
  "birth_year_only": false,
  "board_roles": [],
  "club_number": "2192",
  "contact": {
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "carsten.annahmer2192@sv-musterstadt.test",
   "phone": "",
   "postal_code": "12345",
   "street": "Lindenallee 9"
  },
  "contact_for": [],
  "contact_persons": [],
  "contact_shared": true,
  "current_type": {
   "active": true,
   "id": 30172,
   "member_type": 639,
   "member_type_name": "aktiv",
   "reported": true,
   "valid_from": "2019-02-01",
   "valid_until": null
  },
  "department_roles": [],
  "departments": [
   {
    "department": 4080,
    "department_name": "Tambour",
    "id": 28063,
    "valid_from": "2019-02-01",
    "valid_until": null,
    "version": 1
   }
  ],
  "duration": {
   "club": {
    "days": 2862,
    "next": {
     "date": "2029-02-01",
     "years": 10
    },
    "precision": "day",
    "years": 7
   },
   "federation": null
  },
  "exit_reasons": [
   {
    "label": "Austritt",
    "value": "exit"
   },
   {
    "label": "Ausschluss",
    "value": "exclusion"
   },
   {
    "label": "Streichung",
    "value": "strike_off"
   },
   {
    "label": "Tod",
    "value": "death"
   },
   {
    "label": "Wechsel in anderen Verein",
    "value": "transfer"
   }
  ],
  "federation": null,
  "first_name": "Carsten",
  "gender": "männlich",
  "greetings_opt_out_at": "2026-12-02T07:23:53.345976Z",
  "honorary_titles": {
   "federation": [],
   "own": [
    {
     "display_title": "",
     "fee_text": "",
     "id": 6,
     "note": "",
     "owner_name": "SV Musterstadt",
     "title": 5,
     "title_name": "Ehrenmitglied",
     "valid_from": "2025-10-28",
     "valid_until": "2026-12-02",
     "version": 1,
     "year_only": false
    }
   ]
  },
  "households": [
   {
    "id": 9,
    "kind": "family",
    "name": "Familie Muster",
    "others": [
     {
      "member_id": 40086,
      "name": "Anke Annahmer",
      "role": ""
     }
    ],
    "role": "",
    "since": "2025-10-28"
   }
  ],
  "id": 40172,
  "info_opt_out_at": "2026-12-02T07:23:53.342063Z",
  "kind": "person",
  "last_name": "Annahmer",
  "managed_by": null,
  "organization": null,
  "other_memberships": null,
  "pays_fee_self": false,
  "periods": [
   {
    "entry_date": "2019-02-01",
    "exit_date": null,
    "exit_reason": "",
    "exit_reason_label": "",
    "id": 40172,
    "note": "",
    "version": 1
   }
  ],
  "person_id": 40176,
  "photo": {
   "approved": null,
   "pending": {
    "source": "board",
    "source_label": "Vorstand",
    "thumbnail_url": "/api/orgs/4058/members/40172/photo/?status=pending&v=1796196233&size=thumb",
    "uploaded_at": "2026-12-02T07:23:53.788144Z",
    "url": "/api/orgs/4058/members/40172/photo/?status=pending&v=1796196233"
   }
  },
  "photo_consent_at": null,
  "photo_consent_source": "",
  "purge_due": null,
  "purged": false,
  "status": "active",
  "summary": {
   "account": {
    "app": false,
    "has_access": false,
    "last_login": null,
    "mfa": false
   },
   "invoices": {
    "open": 0,
    "open_amount": "0.00",
    "overdue": 0
   }
  },
  "title": "",
  "type_history": [
   {
    "active": true,
    "id": 30172,
    "member_type": 639,
    "member_type_name": "aktiv",
    "reported": true,
    "valid_from": "2019-02-01",
    "valid_until": null
   }
  ],
  "version": 4
 },
 {
  "billing_address": null,
  "birth_date": "1964-09-20",
  "birth_year_only": false,
  "board_roles": [],
  "club_number": "2061",
  "contact": {
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "dennis.annahmer2061@sv-musterstadt.test",
   "phone": "01234 959066",
   "postal_code": "12345",
   "street": "Lindenallee 21"
  },
  "contact_for": [],
  "contact_persons": [],
  "contact_shared": true,
  "current_type": {
   "active": true,
   "id": 30041,
   "member_type": 639,
   "member_type_name": "aktiv",
   "reported": true,
   "valid_from": "1983-04-01",
   "valid_until": "2026-12-02"
  },
  "department_roles": [
   {
    "department_name": "Jägerzug Hörnerklang",
    "ended": [],
    "id": 12228,
    "role": 12299,
    "role_name": "Kassierer",
    "valid_from": "2016-01-01",
    "valid_until": "2026-12-02"
   }
  ],
  "departments": [
   {
    "department": 4066,
    "department_name": "Jägerzug Hörnerklang",
    "id": 27932,
    "valid_from": "1983-04-01",
    "valid_until": "2026-12-02",
    "version": 2
   }
  ],
  "duration": {
   "club": {
    "days": 15952,
    "next": null,
    "precision": "day",
    "years": 43
   },
   "federation": null
  },
  "exit_reasons": [
   {
    "label": "Austritt",
    "value": "exit"
   },
   {
    "label": "Ausschluss",
    "value": "exclusion"
   },
   {
    "label": "Streichung",
    "value": "strike_off"
   },
   {
    "label": "Tod",
    "value": "death"
   },
   {
    "label": "Wechsel in anderen Verein",
    "value": "transfer"
   }
  ],
  "federation": null,
  "first_name": "Dennis",
  "gender": "männlich",
  "greetings_opt_out_at": null,
  "honorary_titles": {
   "federation": [],
   "own": []
  },
  "households": [],
  "id": 40041,
  "info_opt_out_at": null,
  "kind": "person",
  "last_name": "Annahmer",
  "managed_by": null,
  "organization": null,
  "other_memberships": null,
  "pays_fee_self": false,
  "periods": [
   {
    "entry_date": "1983-04-01",
    "exit_date": "2026-12-02",
    "exit_reason": "exit",
    "exit_reason_label": "Austritt",
    "id": 40041,
    "note": "auf eigenen Wunsch",
    "version": 2
   }
  ],
  "person_id": 40045,
  "photo": {
   "approved": null,
   "pending": null
  },
  "photo_consent_at": null,
  "photo_consent_source": "",
  "purge_due": "2028-12-02",
  "purged": false,
  "status": "active",
  "summary": {
   "account": {
    "app": false,
    "has_access": false,
    "last_login": null,
    "mfa": false
   },
   "invoices": {
    "open": 0,
    "open_amount": "0.00",
    "overdue": 0
   }
  },
  "title": "",
  "type_history": [
   {
    "active": true,
    "id": 30041,
    "member_type": 639,
    "member_type_name": "aktiv",
    "reported": true,
    "valid_from": "1983-04-01",
    "valid_until": "2026-12-02"
   }
  ],
  "version": 1
 },
 {
  "billing_address": null,
  "birth_date": "2005-11-16",
  "birth_year_only": false,
  "board_roles": [
   {
    "id": 12281,
    "role_name": "Vizepräsident",
    "valid_from": "2019-03-01",
    "valid_until": null
   }
  ],
  "club_number": "2011",
  "contact": {
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "emil.annahmer2011@sv-musterstadt.test",
   "phone": "01234 995396",
   "postal_code": "12345",
   "street": "Schützenstraße 16"
  },
  "contact_for": [
   {
    "member_id": 40203,
    "name": "Bäckerei Muster GmbH"
   }
  ],
  "contact_persons": [],
  "contact_shared": true,
  "current_type": {
   "active": true,
   "id": 29991,
   "member_type": 642,
   "member_type_name": "Jungschütze",
   "reported": true,
   "valid_from": "2019-09-01",
   "valid_until": null
  },
  "department_roles": [],
  "departments": [
   {
    "department": 4060,
    "department_name": "Grenadierzug Eichenlaub",
    "id": 27882,
    "valid_from": "2019-09-01",
    "valid_until": null,
    "version": 1
   }
  ],
  "duration": {
   "club": {
    "days": 2650,
    "next": {
     "date": "2029-09-01",
     "years": 10
    },
    "precision": "day",
    "years": 7
   },
   "federation": null
  },
  "exit_reasons": [
   {
    "label": "Austritt",
    "value": "exit"
   },
   {
    "label": "Ausschluss",
    "value": "exclusion"
   },
   {
    "label": "Streichung",
    "value": "strike_off"
   },
   {
    "label": "Tod",
    "value": "death"
   },
   {
    "label": "Wechsel in anderen Verein",
    "value": "transfer"
   }
  ],
  "federation": null,
  "first_name": "Emil",
  "gender": "männlich",
  "greetings_opt_out_at": null,
  "honorary_titles": {
   "federation": [],
   "own": []
  },
  "households": [],
  "id": 39991,
  "info_opt_out_at": null,
  "kind": "person",
  "last_name": "Annahmer",
  "managed_by": null,
  "organization": null,
  "other_memberships": null,
  "pays_fee_self": false,
  "periods": [
   {
    "entry_date": "2019-09-01",
    "exit_date": null,
    "exit_reason": "",
    "exit_reason_label": "",
    "id": 39991,
    "note": "",
    "version": 1
   }
  ],
  "person_id": 39995,
  "photo": {
   "approved": null,
   "pending": null
  },
  "photo_consent_at": null,
  "photo_consent_source": "",
  "purge_due": null,
  "purged": false,
  "status": "active",
  "summary": {
   "account": {
    "app": false,
    "has_access": false,
    "last_login": null,
    "mfa": false
   },
   "invoices": {
    "open": 0,
    "open_amount": "0.00",
    "overdue": 0
   }
  },
  "title": "",
  "type_history": [
   {
    "active": true,
    "id": 29991,
    "member_type": 642,
    "member_type_name": "Jungschütze",
    "reported": true,
    "valid_from": "2019-09-01",
    "valid_until": null
   }
  ],
  "version": 1
 },
 {
  "billing_address": null,
  "birth_date": "1997-07-21",
  "birth_year_only": false,
  "board_roles": [],
  "club_number": "2096",
  "contact": {
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "hannes.annahmer2096@sv-musterstadt.test",
   "phone": "",
   "postal_code": "12345",
   "street": "Schützenstraße 45"
  },
  "contact_for": [],
  "contact_persons": [],
  "contact_shared": true,
  "current_type": {
   "active": false,
   "id": 30076,
   "member_type": 640,
   "member_type_name": "passiv",
   "reported": true,
   "valid_from": "2021-05-01",
   "valid_until": null
  },
  "department_roles": [
   {
    "department_name": "Zug Gut Schuss",
    "ended": [],
    "id": 12243,
    "role": 12314,
    "role_name": "Kassierer",
    "valid_from": "2021-05-01",
    "valid_until": null
   }
  ],
  "departments": [
   {
    "department": 4070,
    "department_name": "Zug Gut Schuss",
    "id": 27967,
    "valid_from": "2021-05-01",
    "valid_until": null,
    "version": 1
   }
  ],
  "duration": {
   "club": {
    "days": 2042,
    "next": {
     "date": "2031-05-01",
     "years": 10
    },
    "precision": "day",
    "years": 5
   },
   "federation": null
  },
  "exit_reasons": [
   {
    "label": "Austritt",
    "value": "exit"
   },
   {
    "label": "Ausschluss",
    "value": "exclusion"
   },
   {
    "label": "Streichung",
    "value": "strike_off"
   },
   {
    "label": "Tod",
    "value": "death"
   },
   {
    "label": "Wechsel in anderen Verein",
    "value": "transfer"
   }
  ],
  "federation": null,
  "first_name": "Hannes",
  "gender": "männlich",
  "greetings_opt_out_at": null,
  "honorary_titles": {
   "federation": [],
   "own": []
  },
  "households": [],
  "id": 40076,
  "info_opt_out_at": null,
  "kind": "person",
  "last_name": "Annahmer",
  "managed_by": null,
  "organization": null,
  "other_memberships": null,
  "pays_fee_self": false,
  "periods": [
   {
    "entry_date": "2021-05-01",
    "exit_date": null,
    "exit_reason": "",
    "exit_reason_label": "",
    "id": 40076,
    "note": "",
    "version": 1
   }
  ],
  "person_id": 40080,
  "photo": {
   "approved": null,
   "pending": null
  },
  "photo_consent_at": null,
  "photo_consent_source": "",
  "purge_due": null,
  "purged": false,
  "status": "active",
  "summary": {
   "account": {
    "app": false,
    "has_access": false,
    "last_login": null,
    "mfa": false
   },
   "invoices": {
    "open": 0,
    "open_amount": "0.00",
    "overdue": 0
   }
  },
  "title": "",
  "type_history": [
   {
    "active": false,
    "id": 30076,
    "member_type": 640,
    "member_type_name": "passiv",
    "reported": true,
    "valid_from": "2021-05-01",
    "valid_until": null
   }
  ],
  "version": 1
 },
 {
  "billing_address": null,
  "birth_date": null,
  "birth_year_only": false,
  "board_roles": [],
  "club_number": "2223",
  "contact": {
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "info@baeckerei-muster.example",
   "phone": "",
   "postal_code": "12345",
   "street": "Musterweg 2"
  },
  "contact_for": [],
  "contact_persons": [
   {
    "access_email": "",
    "contact_email": "emil.annahmer2011@sv-musterstadt.test",
    "contact_phone": "01234 995396",
    "display_name": "Emil Annahmer",
    "email": "",
    "first_name": "",
    "function": "Geschäftsführung",
    "gender": "",
    "id": 7,
    "is_guardian": false,
    "is_primary": true,
    "last_name": "",
    "linked_member": 39991,
    "member_access": false,
    "phone": "",
    "receives_invoices": true,
    "receives_mail": true,
    "represents": true,
    "since": "2025-10-28",
    "title": "",
    "version": 1
   },
   {
    "access_email": "",
    "contact_email": "maria@muster.example",
    "contact_phone": "+49 30 1234567",
    "display_name": "Maria Muster",
    "email": "maria@muster.example",
    "first_name": "Maria",
    "function": "Buchhaltung",
    "gender": "",
    "id": 8,
    "is_guardian": false,
    "is_primary": false,
    "last_name": "Muster",
    "linked_member": null,
    "member_access": false,
    "phone": "+49 30 1234567",
    "receives_invoices": true,
    "receives_mail": true,
    "represents": true,
    "since": null,
    "title": "",
    "version": 1
   }
  ],
  "contact_shared": true,
  "current_type": {
   "active": true,
   "id": 30203,
   "member_type": 639,
   "member_type_name": "aktiv",
   "reported": true,
   "valid_from": "2025-10-28",
   "valid_until": null
  },
  "department_roles": [],
  "departments": [],
  "duration": {
   "club": {
    "days": 401,
    "next": {
     "date": "2035-10-28",
     "years": 10
    },
    "precision": "day",
    "years": 1
   },
   "federation": null
  },
  "exit_reasons": [
   {
    "label": "Austritt",
    "value": "exit"
   },
   {
    "label": "Ausschluss",
    "value": "exclusion"
   },
   {
    "label": "Streichung",
    "value": "strike_off"
   },
   {
    "label": "Tod",
    "value": "death"
   },
   {
    "label": "Wechsel in anderen Verein",
    "value": "transfer"
   }
  ],
  "federation": null,
  "first_name": "",
  "gender": "",
  "greetings_opt_out_at": null,
  "honorary_titles": {
   "federation": [],
   "own": []
  },
  "households": [],
  "id": 40203,
  "info_opt_out_at": null,
  "kind": "organization",
  "last_name": "Bäckerei Muster GmbH",
  "managed_by": null,
  "organization": {
   "legal_form": "gmbh",
   "legal_form_label": "GmbH",
   "legal_form_other": "",
   "name_suffix": "",
   "register": "",
   "size": 12,
   "vat_id": "",
   "website": ""
  },
  "other_memberships": null,
  "pays_fee_self": false,
  "periods": [
   {
    "entry_date": "2025-10-28",
    "exit_date": null,
    "exit_reason": "",
    "exit_reason_label": "",
    "id": 40203,
    "note": "",
    "version": 1
   }
  ],
  "person_id": 40207,
  "photo": {
   "approved": null,
   "pending": null
  },
  "photo_consent_at": null,
  "photo_consent_source": "",
  "purge_due": null,
  "purged": false,
  "status": "active",
  "summary": {
   "account": null,
   "invoices": {
    "open": 0,
    "open_amount": "0.00",
    "overdue": 0
   }
  },
  "title": "",
  "type_history": [
   {
    "active": true,
    "id": 30203,
    "member_type": 639,
    "member_type_name": "aktiv",
    "reported": true,
    "valid_from": "2025-10-28",
    "valid_until": null
   }
  ],
  "version": 1
 },
 {
  "billing_address": null,
  "birth_date": "2002-11-09",
  "birth_year_only": false,
  "board_roles": [
   {
    "id": 12285,
    "role_name": "Präsident",
    "valid_from": "2003-03-01",
    "valid_until": "2011-02-28"
   }
  ],
  "club_number": "2023",
  "contact": {
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "nora.beispielhoff2023@sv-musterstadt.test",
   "phone": "01234 988603",
   "postal_code": "12345",
   "street": "Am Marktplatz 31"
  },
  "contact_for": [],
  "contact_persons": [],
  "contact_shared": true,
  "current_type": {
   "active": true,
   "id": 30003,
   "member_type": 639,
   "member_type_name": "aktiv",
   "reported": true,
   "valid_from": "2021-05-01",
   "valid_until": null
  },
  "department_roles": [],
  "departments": [
   {
    "department": 4061,
    "department_name": "Grenadierzug Treue Kameraden",
    "id": 27894,
    "valid_from": "2021-05-01",
    "valid_until": null,
    "version": 1
   }
  ],
  "duration": {
   "club": {
    "days": 2042,
    "next": {
     "date": "2031-05-01",
     "years": 10
    },
    "precision": "day",
    "years": 5
   },
   "federation": null
  },
  "exit_reasons": [
   {
    "label": "Austritt",
    "value": "exit"
   },
   {
    "label": "Ausschluss",
    "value": "exclusion"
   },
   {
    "label": "Streichung",
    "value": "strike_off"
   },
   {
    "label": "Tod",
    "value": "death"
   },
   {
    "label": "Wechsel in anderen Verein",
    "value": "transfer"
   }
  ],
  "federation": null,
  "first_name": "Nora",
  "gender": "weiblich",
  "greetings_opt_out_at": null,
  "honorary_titles": {
   "federation": [],
   "own": []
  },
  "households": [],
  "id": 40003,
  "info_opt_out_at": null,
  "kind": "person",
  "last_name": "Beispielhoff",
  "managed_by": null,
  "organization": null,
  "other_memberships": null,
  "pays_fee_self": false,
  "periods": [
   {
    "entry_date": "2021-05-01",
    "exit_date": null,
    "exit_reason": "",
    "exit_reason_label": "",
    "id": 40003,
    "note": "",
    "version": 1
   }
  ],
  "person_id": 40007,
  "photo": {
   "approved": null,
   "pending": null
  },
  "photo_consent_at": null,
  "photo_consent_source": "",
  "purge_due": null,
  "purged": false,
  "status": "active",
  "summary": {
   "account": {
    "app": false,
    "has_access": false,
    "last_login": null,
    "mfa": false
   },
   "invoices": {
    "open": 0,
    "open_amount": "0.00",
    "overdue": 0
   }
  },
  "title": "",
  "type_history": [
   {
    "active": true,
    "id": 30003,
    "member_type": 639,
    "member_type_name": "aktiv",
    "reported": true,
    "valid_from": "2021-05-01",
    "valid_until": null
   }
  ],
  "version": 1
 },
 {
  "billing_address": null,
  "birth_date": "2010-08-19",
  "birth_year_only": false,
  "board_roles": [],
  "club_number": "2097",
  "contact": {
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "malte.schablonenkamp2097@sv-musterstadt.test",
   "phone": "",
   "postal_code": "12345",
   "street": "Lindenallee 40"
  },
  "contact_for": [],
  "contact_persons": [],
  "contact_shared": true,
  "current_type": {
   "active": true,
   "id": 30077,
   "member_type": 642,
   "member_type_name": "Jungschütze",
   "reported": true,
   "valid_from": "2025-03-01",
   "valid_until": null
  },
  "department_roles": [],
  "departments": [
   {
    "department": 4070,
    "department_name": "Zug Gut Schuss",
    "id": 27968,
    "valid_from": "2025-03-01",
    "valid_until": null,
    "version": 1
   }
  ],
  "duration": {
   "club": {
    "days": 642,
    "next": {
     "date": "2035-03-01",
     "years": 10
    },
    "precision": "day",
    "years": 1
   },
   "federation": null
  },
  "exit_reasons": [
   {
    "label": "Austritt",
    "value": "exit"
   },
   {
    "label": "Ausschluss",
    "value": "exclusion"
   },
   {
    "label": "Streichung",
    "value": "strike_off"
   },
   {
    "label": "Tod",
    "value": "death"
   },
   {
    "label": "Wechsel in anderen Verein",
    "value": "transfer"
   }
  ],
  "federation": null,
  "first_name": "Malte",
  "gender": "männlich",
  "greetings_opt_out_at": null,
  "honorary_titles": {
   "federation": [],
   "own": []
  },
  "households": [],
  "id": 40077,
  "info_opt_out_at": null,
  "kind": "person",
  "last_name": "Schablonenkamp",
  "managed_by": null,
  "organization": null,
  "other_memberships": null,
  "pays_fee_self": false,
  "periods": [
   {
    "entry_date": "2025-03-01",
    "exit_date": null,
    "exit_reason": "",
    "exit_reason_label": "",
    "id": 40077,
    "note": "",
    "version": 1
   }
  ],
  "person_id": 40081,
  "photo": {
   "approved": null,
   "pending": null
  },
  "photo_consent_at": null,
  "photo_consent_source": "",
  "purge_due": null,
  "purged": false,
  "status": "active",
  "summary": {
   "account": {
    "app": false,
    "has_access": true,
    "last_login": "2026-12-02T07:23:53.741369Z",
    "mfa": false
   },
   "invoices": {
    "open": 0,
    "open_amount": "0.00",
    "overdue": 0
   }
  },
  "title": "",
  "type_history": [
   {
    "active": true,
    "id": 30077,
    "member_type": 642,
    "member_type_name": "Jungschütze",
    "reported": true,
    "valid_from": "2025-03-01",
    "valid_until": null
   }
  ],
  "version": 1
 },
 {
  "billing_address": null,
  "birth_date": "1960-02-02",
  "birth_year_only": false,
  "board_roles": [],
  "club_number": "2196",
  "contact": {
   "city": "Musterstadt",
   "country": "Deutschland",
   "email": "rita.ausdenk2196@sv-musterstadt.test",
   "phone": "",
   "postal_code": "12345",
   "street": "Am Bach 7"
  },
  "contact_for": [],
  "contact_persons": [],
  "contact_shared": true,
  "current_type": null,
  "department_roles": [],
  "departments": [
   {
    "department": 4080,
    "department_name": "Tambour",
    "id": 28067,
    "valid_from": "1982-11-01",
    "valid_until": "1993-01-23",
    "version": 1
   }
  ],
  "duration": {
   "club": {
    "days": 3737,
    "next": null,
    "precision": "day",
    "years": 10
   },
   "federation": null
  },
  "exit_reasons": [
   {
    "label": "Austritt",
    "value": "exit"
   },
   {
    "label": "Ausschluss",
    "value": "exclusion"
   },
   {
    "label": "Streichung",
    "value": "strike_off"
   },
   {
    "label": "Tod",
    "value": "death"
   },
   {
    "label": "Wechsel in anderen Verein",
    "value": "transfer"
   }
  ],
  "federation": null,
  "first_name": "Rita",
  "gender": "weiblich",
  "greetings_opt_out_at": null,
  "honorary_titles": {
   "federation": [],
   "own": []
  },
  "households": [],
  "id": 40176,
  "info_opt_out_at": null,
  "kind": "person",
  "last_name": "Ausdenk",
  "managed_by": null,
  "organization": null,
  "other_memberships": null,
  "pays_fee_self": false,
  "periods": [
   {
    "entry_date": "1982-11-01",
    "exit_date": "1993-01-23",
    "exit_reason": "strike_off",
    "exit_reason_label": "Streichung",
    "id": 40176,
    "note": "",
    "version": 2
   }
  ],
  "person_id": 40180,
  "photo": {
   "approved": null,
   "pending": null
  },
  "photo_consent_at": null,
  "photo_consent_source": "",
  "purge_due": "1995-01-23",
  "purged": false,
  "status": "former",
  "summary": {
   "account": {
    "app": false,
    "has_access": false,
    "last_login": null,
    "mfa": false
   },
   "invoices": {
    "open": 0,
    "open_amount": "0.00",
    "overdue": 0
   }
  },
  "title": "",
  "type_history": [
   {
    "active": true,
    "id": 30176,
    "member_type": 639,
    "member_type_name": "aktiv",
    "reported": true,
    "valid_from": "1982-11-01",
    "valid_until": "1993-01-23"
   }
  ],
  "version": 1
 }
]

export const ansprechpartner: (ContactPerson[])[] = [
 [],
 [
  {
   "access_email": "",
   "contact_email": "emil.annahmer2011@sv-musterstadt.test",
   "contact_phone": "01234 995396",
   "display_name": "Emil Annahmer",
   "email": "",
   "first_name": "",
   "function": "Geschäftsführung",
   "gender": "",
   "id": 7,
   "is_guardian": false,
   "is_primary": true,
   "last_name": "",
   "linked_member": 39991,
   "member_access": false,
   "phone": "",
   "receives_invoices": true,
   "receives_mail": true,
   "represents": true,
   "since": "2025-10-28",
   "title": "",
   "version": 1
  },
  {
   "access_email": "",
   "contact_email": "maria@muster.example",
   "contact_phone": "+49 30 1234567",
   "display_name": "Maria Muster",
   "email": "maria@muster.example",
   "first_name": "Maria",
   "function": "Buchhaltung",
   "gender": "",
   "id": 8,
   "is_guardian": false,
   "is_primary": false,
   "last_name": "Muster",
   "linked_member": null,
   "member_access": false,
   "phone": "+49 30 1234567",
   "receives_invoices": true,
   "receives_mail": true,
   "represents": true,
   "since": null,
   "title": "",
   "version": 1
  }
 ]
]

export const liste: (Page<MemberRow>)[] = [
 {
  "count": 213,
  "next": "http://testserver/api/orgs/4058/members/?page=2",
  "previous": null,
  "results": [
   {
    "birth_date": "2003-07-08",
    "birth_year_only": false,
    "city": "Musterstadt",
    "club_number": "2106",
    "departments": [
     "Batterie Donnerhall"
    ],
    "email": "anke.annahmer2106@sv-musterstadt.test",
    "entry_date": "2021-12-01",
    "exit_date": null,
    "first_name": "Anke",
    "gender": "weiblich",
    "honorary_titles": [
     "Ehrenmitglied"
    ],
    "households": [
     {
      "id": 9,
      "kind": "family",
      "name": "Familie Muster",
      "role": ""
     }
    ],
    "id": 40086,
    "kind": "person",
    "last_name": "Annahmer",
    "member_number": null,
    "member_type": "aktiv",
    "name_suffix": "",
    "phone": "01234 733722",
    "photo_url": "/api/orgs/4058/members/40086/photo/?size=thumb&v=1796196233",
    "postal_code": "12345",
    "status": "active",
    "street": "Kirchstraße 70",
    "title": ""
   },
   {
    "birth_date": "1996-11-08",
    "birth_year_only": false,
    "city": "Musterstadt",
    "club_number": "2192",
    "departments": [
     "Tambour"
    ],
    "email": "carsten.annahmer2192@sv-musterstadt.test",
    "entry_date": "2019-02-01",
    "exit_date": null,
    "first_name": "Carsten",
    "gender": "männlich",
    "honorary_titles": [
     "Ehrenmitglied"
    ],
    "households": [
     {
      "id": 9,
      "kind": "family",
      "name": "Familie Muster",
      "role": ""
     }
    ],
    "id": 40172,
    "kind": "person",
    "last_name": "Annahmer",
    "member_number": null,
    "member_type": "aktiv",
    "name_suffix": "",
    "phone": "",
    "photo_url": null,
    "postal_code": "12345",
    "status": "active",
    "street": "Lindenallee 9",
    "title": ""
   },
   {
    "birth_date": null,
    "birth_year_only": false,
    "city": "Musterstadt",
    "club_number": "2223",
    "departments": [],
    "email": "info@baeckerei-muster.example",
    "entry_date": "2025-10-28",
    "exit_date": null,
    "first_name": "",
    "gender": "",
    "honorary_titles": [],
    "households": [],
    "id": 40203,
    "kind": "organization",
    "last_name": "Bäckerei Muster GmbH",
    "member_number": null,
    "member_type": "aktiv",
    "name_suffix": "",
    "phone": "",
    "photo_url": null,
    "postal_code": "12345",
    "status": "active",
    "street": "Musterweg 2",
    "title": ""
   }
  ]
 },
 {
  "count": 213,
  "next": "http://testserver/api/orgs/4058/members/?page=3",
  "previous": "http://testserver/api/orgs/4058/members/",
  "results": []
 },
 {
  "count": 10,
  "next": null,
  "previous": null,
  "results": [
   {
    "birth_date": "1960-02-02",
    "birth_year_only": false,
    "city": "Musterstadt",
    "club_number": "2196",
    "departments": [],
    "email": "rita.ausdenk2196@sv-musterstadt.test",
    "entry_date": "1982-11-01",
    "exit_date": "1993-01-23",
    "first_name": "Rita",
    "gender": "weiblich",
    "honorary_titles": [],
    "households": [],
    "id": 40176,
    "kind": "person",
    "last_name": "Ausdenk",
    "member_number": null,
    "member_type": null,
    "name_suffix": "",
    "phone": "",
    "photo_url": null,
    "postal_code": "12345",
    "status": "former",
    "street": "Am Bach 7",
    "title": ""
   }
  ]
 },
 {
  "count": 10,
  "next": null,
  "previous": null,
  "results": []
 }
]

export const mitgliedsarten: (MemberType[])[] = [
 [
  {
   "active": true,
   "counts_for_duration": true,
   "id": 639,
   "in_use": true,
   "is_archived": false,
   "name": "aktiv",
   "reported": true,
   "sort_order": 1
  },
  {
   "active": false,
   "counts_for_duration": true,
   "id": 640,
   "in_use": true,
   "is_archived": false,
   "name": "passiv",
   "reported": true,
   "sort_order": 1
  },
  {
   "active": false,
   "counts_for_duration": true,
   "id": 641,
   "in_use": true,
   "is_archived": false,
   "name": "Ehrenmitglied",
   "reported": true,
   "sort_order": 2
  },
  {
   "active": true,
   "counts_for_duration": true,
   "id": 642,
   "in_use": true,
   "is_archived": false,
   "name": "Jungschütze",
   "reported": true,
   "sort_order": 3
  }
 ]
]
