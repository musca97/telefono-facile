/* Schermate finte, disegnate da noi: qui si può sbagliare senza chiamare nessuno.
   Ogni prova è una serie di passi; "g" è il pulsante giusto. */
const PROVE = {
  chiama: tel => [
    { t: "Tocca «Telefono».", tasti: ["Foto", "Telefono", "Meteo"], g: 1 },
    { t: "Ora tocca «Contatti».", tasti: ["Recenti", "Contatti", "Tastierino"], g: 1 },
    { t: "Tocca Maria.", tasti: ["Luca (finto)", "Maria (finta)", "Paolo (finto)"], g: 1 },
    { t: "Tocca il pulsante verde «Chiama».", tasti: ["Messaggio", "Chiama"], g: 1, colori: ["", "verde"] },
    { t: "La chiamata è partita. Per chiudere tocca il pulsante rosso.", scena: "📞 Sto chiamando Maria…", tasti: ["Termina"], g: 0, colori: ["rosso"] }
  ],
  rispondi: tel => [
    { t: "Squilla! Lo schermo era bloccato: trascina il pallino fino in fondo a destra.", scena: "📱 Maria ti sta chiamando", cursore: true },
    { t: "Bravo, stai parlando. Ora chiudi con il pulsante rosso.", scena: "🗣️ In chiamata con Maria", tasti: ["Termina"], g: 0, colori: ["rosso"] },
    { t: "Squilla di nuovo, mentre stai usando il telefono. Tocca il pulsante verde.", scena: "📱 Maria ti sta chiamando", tasti: [tel === "iphone" ? "Rifiuta" : "Ignora", "Rispondi"], g: 1, colori: ["rosso", "verde"] }
  ],
  salva: tel => [
    { t: "Apri «Contatti».", tasti: ["Contatti", "Calcolatrice"], g: 0 },
    { t: "Tocca il segno «+» per aggiungere una persona.", tasti: ["Cerca", "+"], g: 1 },
    { t: "Nome e numero finti sono già scritti. Tocca il pulsante per salvare.", scena: "Nome: Maria\nNumero: 000 000 0000", tasti: ["Annulla", tel === "iphone" ? "Fine" : "Salva"], g: 1 }
  ],
  /* Prove delle altre lezioni: la chiave è uguale all'id della lezione */
  whatsapp: tel => [
    { t: "Tocca «WhatsApp».", tasti: ["Meteo", "WhatsApp", "Calcolatrice"], g: 1 },
    { t: "Tocca Maria.", tasti: ["Luca (finto)", "Maria (finta)"], g: 1 },
    { t: "Tocca la riga per scrivere.", scena: "Chat con Maria", tasti: ["📹", "✏️ Scrivi qui…"], g: 1 },
    { t: "Hai scritto «ciao». Ora premi la freccia.", scena: "✏️ ciao", tasti: ["➤ Invia"], g: 0, colori: ["verde"] },
    { t: "Ora il vocale: tieni premuto il microfono, parla, poi alza il dito.", scena: "✅ ciao (inviato)", tasti: ["🎤 Tieni premuto"], g: 0, colori: ["verde"], tieni: true }
  ],
  foto: tel => [
    { t: "Tocca «Fotocamera».", tasti: ["Meteo", "Fotocamera", "Calcolatrice"], g: 1 },
    { t: "Tocca il cerchio per scattare.", scena: "🌷", tasti: ["⚪ Scatta"], g: 0 },
    { t: tel === "iphone" ? "Foto fatta! Ora apri «Foto»." : "Foto fatta! Ora apri «Galleria» (o «Foto»).", tasti: ["Meteo", tel === "iphone" ? "Foto" : "Galleria"], g: 1 },
    { t: "Tocca la foto del fiore.", tasti: ["🌳 Albero", "🌷 Fiore"], g: 1 },
    { t: "Tocca «Condividi».", scena: "🌷", tasti: ["🗑️ Cestino", "📤 Condividi"], g: 1 },
    { t: "Tocca Maria per mandarle la foto.", scena: "🌷 → WhatsApp", tasti: ["Luca (finto)", "Maria (finta)"], g: 1 }
  ],
  videochiamata: tel => [
    { t: "Tocca «WhatsApp».", tasti: ["WhatsApp", "Meteo"], g: 0 },
    { t: "Tocca Maria.", tasti: ["Maria (finta)", "Paolo (finto)"], g: 0 },
    { t: "Tocca il disegno della videocamera.", scena: "Chat con Maria", tasti: ["📞 Voce", "📹 Video"], g: 1 },
    { t: "Vi vedete! Per chiudere tocca il pulsante rosso.", scena: "👩 Maria", tasti: ["Chiudi"], g: 0, colori: ["rosso"] }
  ],
  rete: tel => [
    { t: "Internet non va. Apri «Impostazioni».", tasti: ["Foto", "Impostazioni"], g: 1 },
    { t: tel === "iphone" ? "«Uso in aereo» è acceso: toccalo per spegnerlo." : "La modalità aereo è accesa: toccala per spegnerla.",
      scena: "✈️ acceso", tasti: [tel === "iphone" ? "✈️ Uso in aereo" : "✈️ Modalità aereo"], g: 0 },
    { t: "Bene. Ora tocca «Wi-Fi».", scena: "✈️ spento", tasti: ["📶 Wi-Fi", "🔋 Batteria"], g: 0 },
    { t: "Scegli la tua rete di casa (è finta).", tasti: ["Vicino di casa", "Rete di casa"], g: 1 }
  ]
};
