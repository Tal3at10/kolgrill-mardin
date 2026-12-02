// Auto-generated restaurant configuration & menu catalog
window.SITE_CONFIG = {
  "slug": "kolgrill-mardin",
  "brandName": "Kolgrill Mardin",
  "brandShort": "Kolgrill Mardin",
  "city": "Halmstad",
  "address": "Grönevångs Torg 1",
  "zipCity": "302 55 Halmstad",
  "phone": "035-551 23",
  "swish": "123 456 78 90",
  "instagram": "",
  "defaultImg": "../assets/images/hero.jpg",
  "cookingVerb": "På kolgrillen",
  "weekData": [
    {
      "day": "Mån",
      "rev": 8900,
      "ord": 34
    },
    {
      "day": "Tis",
      "rev": 9600,
      "ord": 37
    },
    {
      "day": "Ons",
      "rev": 10200,
      "ord": 40
    },
    {
      "day": "Tor",
      "rev": 11500,
      "ord": 45
    },
    {
      "day": "Fre",
      "rev": 18900,
      "ord": 70
    },
    {
      "day": "Lör",
      "rev": 21400,
      "ord": 78
    },
    {
      "day": "Sön",
      "rev": 15200,
      "ord": 56
    }
  ],
  "baseBestSellers": [
    {
      "name": "Adana Kebab (Kolgrill)",
      "cat": "Kolgrill & Adana",
      "img": "assets/images/mardin-adana.jpg",
      "sold": 146,
      "rev": 26134
    },
    {
      "name": "Mardin Mixspett",
      "cat": "Kolgrill & Adana",
      "img": "assets/images/mardin-hero.jpg",
      "sold": 98,
      "rev": 23422
    },
    {
      "name": "Lahmacun (2 st)",
      "cat": "Lahmacun & Pide",
      "img": "assets/images/lahmacun.jpg",
      "sold": 112,
      "rev": 15120
    },
    {
      "name": "Dagens Lunch (11–15)",
      "cat": "Dagens Lunch",
      "img": "assets/images/mardin-adana.jpg",
      "sold": 134,
      "rev": 18090
    },
    {
      "name": "Mercimek Çorbası (Linssoppa)",
      "cat": "Mezes & Soppa",
      "img": "assets/images/mercimek.jpg",
      "sold": 83,
      "rev": 6225
    }
  ],
  "heatmap": [
    {
      "hour": "11:00–14:30",
      "label": "Dagens lunch (inkl. soppa)",
      "orders": 48,
      "pct": 77
    },
    {
      "hour": "16:30–18:00",
      "label": "Tidig kväll",
      "orders": 37,
      "pct": 60
    },
    {
      "hour": "18:00–20:30",
      "label": "Kolgrillrush",
      "orders": 62,
      "pct": 100
    }
  ],
  "defaultSettings": {
    "name": "Kolgrill Mardin",
    "address": "Grönevångs Torg 1",
    "zipCity": "302 55 Halmstad",
    "phone": "035-551 23",
    "swish": "123 456 78 90",
    "instagram": "",
    "waitTime": "15–20 min",
    "orderType": "Avhämtning · Grönevångs Torg",
    "acceptOrders": true,
    "staffPin": "1234",
    "introMsg": "Tack för din beställning hos Kolgrill Mardin! Vi bekräftar din beställning inom kort.",
    "outroMsg": "Välkommen till Grönevångs Torg 1, Halmstad. Swish: 123 456 78 90"
  },
  "defaultOrders": [
    {
      "id": "#1024",
      "customer": "Emil Larsson",
      "phone": "070-811 45 29",
      "tid": "18:05",
      "pickupTime": "18:25",
      "kanal": "Swish",
      "paymentStatus": "verified",
      "total": 318,
      "status": "cooking",
      "elapsedSec": 230,
      "note": "Gärna extra hembakat bröd",
      "items": [
        {
          "qty": 1,
          "name": "Adana Kebab (Kolgrill)",
          "price": 179,
          "mods": [
            "Bulgur & grillad tomat/chili"
          ]
        },
        {
          "qty": 1,
          "name": "Kaşarlı Pide (Ostpide)",
          "price": 139,
          "mods": []
        }
      ]
    },
    {
      "id": "#1023",
      "customer": "Aylin Kaya",
      "phone": "073-601 88 12",
      "tid": "18:10",
      "pickupTime": "Snarast",
      "kanal": "Swish",
      "paymentStatus": "unverified",
      "total": 268,
      "status": "new",
      "elapsedSec": 55,
      "note": "",
      "items": [
        {
          "qty": 1,
          "name": "Mardin Mixspett (Adana, Lamm & Kyckling)",
          "price": 239,
          "mods": [
            "Ris"
          ]
        },
        {
          "qty": 1,
          "name": "Ayran (Salt yoghurtdryck) / Şalgam",
          "price": 29,
          "mods": []
        }
      ]
    }
  ],
  "defaultHours": [
    {
      "day": "Dagens Lunch (Mån–Fre)",
      "time": "11:00–15:00",
      "note": "Inkl. soppa, sallad, bröd, dryck & te/kaffe"
    },
    {
      "day": "Mån–Tor & Söndag",
      "time": "11:00–21:00",
      "note": ""
    },
    {
      "day": "Fredag–Lördag",
      "time": "11:00–22:00",
      "note": ""
    }
  ],
  "defaultCatering": [
    {
      "title": "Andersberg Förening — Kolgrillbuffé",
      "meta": "21 dec · 40 personer · Halmstad",
      "phone": "070-551 90 12",
      "status": "new"
    }
  ]
};

const MENU = [
  {
    "id": "kolgrill",
    "label": "Kolgrill & Adana",
    "desc": "Grillat över äkta träkol på Grönevångs Torg – alltid med hembakat bröd.",
    "optGroup": "mardin_grill",
    "items": [
      {
        "id": "adana-kebab-kolgrill",
        "name": "Adana Kebab (Kolgrill)",
        "price": 179,
        "desc": "Kryddstark handhackad lammfärsspett över träkol. Serveras med grillad tomat, chili, sumaklök & hembakat bröd.",
        "img": "assets/images/mardin-adana.jpg"
      },
      {
        "id": "urfa-kebab",
        "name": "Urfa Kebab",
        "price": 179,
        "desc": "Mildare handhackad lammfärsspett från Mardin-tradition med bulgur/ris & bröd.",
        "img": "assets/images/mardin-hero.jpg"
      },
      {
        "id": "kuzu-i-lammfilespett",
        "name": "Kuzu Şiş (Lammfiléspett)",
        "price": 219,
        "desc": "Möra marinerade lammbitar på spett över äkta träkol med hembakat bröd.",
        "img": "assets/images/dish-shish.jpg"
      },
      {
        "id": "tavuk-i-kycklingspett",
        "name": "Tavuk Şiş (Kycklingspett)",
        "price": 169,
        "desc": "Marinerad kycklinglårfilé på kolgrill, serveras med grillade grönsaker & bröd.",
        "img": "assets/images/dish-meze.jpg"
      },
      {
        "id": "mardin-mixspett-adana-lamm-kyckling",
        "name": "Mardin Mixspett (Adana, Lamm & Kyckling)",
        "price": 239,
        "desc": "Vårt signaturfat med alla tre kolgrillspett, cacık, grillad paprika & nybakat bröd.",
        "img": "assets/images/mardin-hero.jpg"
      },
      {
        "id": "iskender-kebap",
        "name": "Iskender Kebap",
        "price": 175,
        "desc": "Äkta döner över tärnat stenugnsbröd, varm tomatsås, brynt smör & turkisk yoghurt.",
        "img": "assets/images/kebabtallrik.jpg"
      }
    ]
  },
  {
    "id": "pide-lahmacun",
    "label": "Lahmacun & Turkisk Pide",
    "desc": "Nybakade direkt från stenugnen på beställning.",
    "optGroup": "mardin_pide",
    "items": [
      {
        "id": "lahmacun-2-st",
        "name": "Lahmacun (2 st)",
        "price": 135,
        "desc": "Tunn, krispig stenugnsbakad turkisk pizza med kryddad nötfärs, tomat & persilja, citron och sallad.",
        "img": "assets/images/lahmacun.jpg"
      },
      {
        "id": "kiymali-pide",
        "name": "Kiymali Pide",
        "price": 149,
        "desc": "Båtformad nybakad pide fylld med saftig köttfärsröra, paprika & tomat.",
        "img": "assets/images/dish-fatayer.jpg"
      },
      {
        "id": "ka-arl-pide-ostpide",
        "name": "Kaşarlı Pide (Ostpide)",
        "price": 139,
        "desc": "Frasig stenugnspide rikligt fylld med smält turkisk ost.",
        "img": "assets/images/dish-fatayer.jpg"
      },
      {
        "id": "sucuklu-yumurta-pide",
        "name": "Sucuklu & Yumurta Pide",
        "price": 155,
        "desc": "Med kryddig turkisk nötkorv (sucuk), smält ost och stekt ägg.",
        "img": "assets/images/lahmacun.jpg"
      },
      {
        "id": "ku-ba-l-pide",
        "name": "Kuşbaşılı Pide",
        "price": 165,
        "desc": "Toppad med finstrimlad marinerad biff, tomat och grön chili.",
        "img": "assets/images/lahmacun.jpg"
      }
    ]
  },
  {
    "id": "lunch-doner",
    "label": "Dagens Lunch & Turkisk Döner",
    "desc": "Dagens Lunch vardagar 11–15 inkl. linssoppa, sallad, bröd, dryck & te/kaffe.",
    "optGroup": "kebab",
    "items": [
      {
        "id": "dagens-lunch-adana-tavuk-doner-11-15",
        "name": "Dagens Lunch: Adana / Tavuk / Döner (11–15)",
        "price": 135,
        "desc": "Serveras Mån–Fre 11:00–15:00. Ingår linssoppa (Mercimek), sallad, hembakat bröd, 33 cl dryck samt te/kaffe.",
        "img": "assets/images/mardin-adana.jpg"
      },
      {
        "id": "akta-turkisk-doner-tallrik",
        "name": "Äkta Turkisk Döner Tallrik",
        "price": 145,
        "desc": "Nötkött från roterande spett med pommes eller ris, sallad & sås.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "doner-rulle-i-hembakat-brod",
        "name": "Döner Rulle i hembakat bröd",
        "price": 135,
        "desc": "Lindad i tunnbröd direkt från ugnen med fräscha grönsaker & sås.",
        "img": "assets/images/kebabrulle.jpg"
      },
      {
        "id": "doner-med-brod",
        "name": "Döner med Bröd",
        "price": 125,
        "desc": "Klassiskt nybakat turkiskt bröd fyllt med döner & sallad.",
        "img": "assets/images/kebab-brod.jpg"
      },
      {
        "id": "falafeltallrik-rulle",
        "name": "Falafeltallrik / Rulle",
        "price": 129,
        "desc": "Nyfriterad falafel med hummus, sallad & sesamdressing.",
        "img": "assets/images/falafel.jpg"
      }
    ]
  },
  {
    "id": "meze-dryck",
    "label": "Mezes, Soppa & Dryck",
    "desc": "Perfekt förrätt att dela eller friska drycker som Ayran.",
    "optGroup": "drink",
    "items": [
      {
        "id": "mezetallrik-mardin",
        "name": "Mezetallrik Mardin",
        "price": 119,
        "desc": "Urval av hummus, ezme, cacık (tzatziki), oliver & hembakat bröd.",
        "img": "assets/images/antipasti.jpg"
      },
      {
        "id": "hummus-varmt-brod",
        "name": "Hummus & Varmt Bröd",
        "price": 65,
        "desc": "Krämig kikärtsröra med kallpressad olivolja & hembakat stenugnsbröd.",
        "img": "assets/images/hummus-plate.jpg"
      },
      {
        "id": "mercimek-orbas-turkisk-linssoppa",
        "name": "Mercimek Çorbası (Turkisk Linssoppa)",
        "price": 75,
        "desc": "Värmande turkisk röd linssoppa med brynt smör, citron & hembakat bröd.",
        "img": "assets/images/mercimek.jpg"
      },
      {
        "id": "baklava-pistage",
        "name": "Baklava (Pistage)",
        "price": 69,
        "desc": "Klassiskt krispigt filodegsbakverk med krossad pistage.",
        "img": "assets/images/baklava.jpg"
      },
      {
        "id": "ayran-salt-yoghurtdryck-algam",
        "name": "Ayran (Salt yoghurtdryck) / Şalgam",
        "price": 29,
        "desc": "Klassisk svalkande turkisk dryck till grillmaten.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "lask-33-cl-uluda-gazoz",
        "name": "Läsk 33 cl / Uludağ Gazoz",
        "price": 25,
        "desc": "Kall burkdryck till maten.",
        "img": "assets/images/drinks-assorted.jpg"
      }
    ]
  }
];

const MODIFIER_GROUPS = {
  "mardin_grill": [
    {
      "label": "Välj tillbehör (ingår)",
      "type": "radio",
      "choices": [
        {
          "label": "Bulgur & grillad tomat/chili",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Ris",
          "price": 0
        },
        {
          "label": "Pommes frites",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra sås & grill",
      "type": "checkbox",
      "choices": [
        {
          "label": "Cacık (turkisk vitlöksyoghurt)",
          "price": 15
        },
        {
          "label": "Acılı Ezme (stark röra)",
          "price": 15
        },
        {
          "label": "Extra spett (Adana / Kyckling)",
          "price": 55
        }
      ]
    }
  ],
  "mardin_pide": [
    {
      "label": "Extra på toppen",
      "type": "checkbox",
      "choices": [
        {
          "label": "Extra ägg på pidén",
          "price": 15
        },
        {
          "label": "Vitlöksyoghurt vid sidan",
          "price": 15
        }
      ]
    }
  ],
  "kebab": [
    {
      "label": "Val av sås",
      "type": "radio",
      "choices": [
        {
          "label": "Mild sås",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Blandad sås (mild + stark)",
          "price": 0
        },
        {
          "label": "Vitlökssås",
          "price": 0
        },
        {
          "label": "Stark sås",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Fårost / fetaost",
          "price": 15
        },
        {
          "label": "Extra kött",
          "price": 30
        },
        {
          "label": "Peperoni & feferoni extra",
          "price": 10
        }
      ]
    }
  ],
  "drink": [
    {
      "label": "Servering",
      "type": "radio",
      "choices": [
        {
          "label": "Kylskåpskall",
          "price": 0,
          "includedLabel": "Standard"
        }
      ]
    }
  ]
};
