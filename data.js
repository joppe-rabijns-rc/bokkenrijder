// Het Bokkenrijdertje — kalender. Beheer via admin.html (of hier, maar houd het geldige JSON).
// Velden per evenement: date (JJJJ-MM-DD), title, town verplicht; end, time, type (markt|event|bedrijf), place, note, link optioneel.
window.SITE = {
  "show": {
    "agenda": true
  },
  "events": [
    {
      "date": "2026-10-10",
      "type": "event",
      "title": "Kweikersdag",
      "town": "Tienen"
    },
    {
      "date": "2026-11-21",
      "type": "markt",
      "title": "Markt in Tienen",
      "town": "Tienen"
    },
    {
      "date": "2026-11-28",
      "type": "markt",
      "title": "Wintermarkt ‘De Wermste Dries’",
      "town": "Drieslinter"
    },
    {
      "date": "2026-12-20",
      "type": "markt",
      "time": "14:00",
      "title": "De Kleine Tiense Kerstmarkt",
      "town": "Tienen",
      "place": "Donystraat 113",
      "note": "Waar lokale handen kerstmagie maken"
    },
    {
      "date": "2026-12-11",
      "type": "markt",
      "end": "2026-12-13",
      "time": "11:00",
      "title": "Ambachtenmarkt bij Totemannenbak",
      "town": "Tienen",
      "place": "Mozartpleintje",
      "link": "https://www.visit.tienen.be/totemannenbak-en-ambachtenmarkt",
      "note": "Bij Pigeon Koffie"
    },
    {
      "date": "2026-12-19",
      "type": "markt",
      "town": "Tienen",
      "place": "Veemarkt",
      "title": "Zoet & Zilt"
    }
  ]
};
