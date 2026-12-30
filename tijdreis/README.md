# Tijdreis

Persoonlijke geschiedenisapp (PWA) op leer.clickperformance.be/tijdreis/. Een geplande taak schrijft elke ochtend een nieuwe dag.

- `content/index.json`: `{"updated": ISO, "days": ["YYYY-MM-DD", ...]}` (nieuwste eerst)
- `content/days/YYYY-MM-DD.json`: `{"date", "slots": [...]}`
  - eerste slot: `{"id":"vandaag","kind":"ev","t":"Vandaag in de geschiedenis","c":"Vandaag","stories":[{"y": jaartal (getal), "year": "jaartal", "title","place","hook","story","fact","motif"}]}`
  - daarna 4 thema's: `{"id":"t<index>","kind":"th","ti": index in themes.json,"t","c","h","stories":[5 x {"title","year","place","hook","story","fact","motif"}],"quiz":{"q","options":[4],"answer":0-3,"explain"}}`
- `themes.json`: lijst thema's (`t` titel, `c` categorie, `h` insteek, `p` onderwerpen)
- motif: crown, sword, ship, scroll, temple, castle, globe, rocket, flask, ballot, flag, train, gear, eye, fire, wave, book, camera, music, plane, pyramid, coin, shield, megaphone
