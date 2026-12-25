/* Disegni delle schermate, fatti da noi: niente screenshot, icone o loghi di altri.
   Il punto da toccare ha la classe "qui" e lampeggia. */
const ICONE = {
  Telefono: ["#1b7a3a", "M30 22c4-4 9-3 11 1l5 9c2 3 0 6-4 9 4 8 9 13 17 17 3-4 6-6 9-4l9 5c4 2 5 7 1 11-5 6-11 8-19 5C41 68 27 54 24 38c-1-7 1-11 6-16z"],
  Contatti: ["#1565c0", "M50 20a15 15 0 1 1 0 30 15 15 0 0 1 0-30zM22 80c2-17 13-25 28-25s26 8 28 25z"],
  Foto: ["#7b4fb0", "M18 74l22-30 14 18 9-11 19 23zM66 22a8 8 0 1 1 0 16 8 8 0 0 1 0-16z"],
  Meteo: ["#c77c02", "M50 30a20 20 0 1 1 0 40 20 20 0 0 1 0-40z"],
  Messaggi: ["#00838f", "M22 26h56v38H48L32 78V64H22z"],
  Calcolatrice: ["#555f6d", "M28 20h44v60H28zM36 28v12h28V28zM37 50h9v9h-9zM54 50h9v9h-9zM37 65h9v9h-9zM54 65h9v9h-9z"],
  WhatsApp: ["#1b7a3a", "M50 20c18 0 32 12 32 28S68 76 50 76c-5 0-10-1-14-3l-18 7 6-15c-4-5-6-11-6-17 0-16 14-28 32-28zM34 44h32v6H34zM34 55h22v6H34z"],
  Fotocamera: ["#455a64", "M18 32h16l6-9h20l6 9h16v44H18zM50 40a14 14 0 1 0 .1 0zM50 47a7 7 0 1 1-.1 0z"],
  Impostazioni: ["#5f6b7a", "M44 16h12l2 10 7 3 9-6 8 8-6 9 3 7 10 2v12l-10 2-3 7 6 9-8 8-9-6-7 3-2 10H44l-2-10-7-3-9 6-8-8 6-9-3-7-10-2V49l10-2 3-7-6-9 8-8 9 6 7-3zM50 40a12 12 0 1 0 .1 0z"],
  Internet: ["#1565c0", "M50 18a32 32 0 1 1-.1 0zM50 24c-6 4-10 14-10 26s4 22 10 26c6-4 10-14 10-26s-4-22-10-26zM22 47h56v6H22z"],
  Bussola: ["#1565c0", "M50 16a34 34 0 1 1-.1 0zM50 23a27 27 0 1 0 .1 0zM66 34 56 56 34 66 44 44z"],
  Mappe: ["#2e7d32", "M50 14c14 0 24 10 24 24 0 17-24 48-24 48S26 55 26 38c0-14 10-24 24-24zM50 28a10 10 0 1 0 .1 0z"],
  Negozio: ["#00695c", "M24 34h52l-5 48H29zM37 34c0-22 26-22 26 0h-7c0-13-12-13-12 0z"]
};
function icona(nome) {
  const NS = "http://www.w3.org/2000/svg";
  const s = document.createElementNS(NS, "svg"), r = document.createElementNS(NS, "rect"), p = document.createElementNS(NS, "path");
  s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("class", "icona"); s.setAttribute("aria-hidden", "true");
  r.setAttribute("width", 100); r.setAttribute("height", 100); r.setAttribute("rx", 24); r.setAttribute("fill", ICONE[nome][0]);
  p.setAttribute("d", ICONE[nome][1]); p.setAttribute("fill", "#fff"); p.setAttribute("fill-rule", "evenodd");
  s.append(r, p);
  return s;
}

/* Un disegno per ogni passo "sul tuo telefono", nello stesso ordine dei testi */
const PASSI_DISEGNATI = {
  "Chiamare una persona": ["casaTelefono", "schede", "elenco", "scheda", "chiamata"],
  "Rispondere": ["squilla", "bloccato", "chiamata"],
  "Salvare un numero": ["casaContatti", "piu", "modulo", "salva"]
};

const d = (classe, ...figli) => { const e = document.createElement("div"); e.className = classe; e.append(...figli); return e; };
const qui = (e, si = true) => { if (si) e.classList.add("qui"); return e; };
function cornice(detto, ...pezzi) {
  const box = d("disegno", d("d-ora", "12:00"), d("d-schermo", ...pezzi));
  box.setAttribute("role", "img"); box.setAttribute("aria-label", "Disegno. " + detto);
  return box;
}

function disegno(tipo, os) {
  const schermo = d("d-schermo");
  const app = (nome, si) => qui(d("d-app", icona(nome), nome), si);
  const persone = si => ["Luca", "Maria", "Paolo"].map(n => qui(d("d-riga", icona("Contatti"), n), si && n === "Maria"));
  const schede = () => d("d-schede", ...["Recenti", "Contatti", "Tastierino"].map(n => qui(d("d-scheda", n), n === "Contatti")));
  const tondo = (testo, colore, si) => qui(d("d-tondo " + colore, testo), si);
  let detto = "";

  if (tipo === "casaTelefono" || tipo === "casaContatti") {
    const cerco = tipo === "casaTelefono" ? "Telefono" : "Contatti";
    schermo.append(d("d-griglia", ...["Foto", "Meteo", "Messaggi", "Calcolatrice", "Contatti", "Telefono"].map(n => app(n, n === cerco))));
    detto = "Schermata principale: tocca " + cerco;
  } else if (tipo === "schede" && os === "android") {
    schermo.append(qui(d("d-menu", "☰ Menu"), true), d("d-titolo", "Telefono"), ...persone(false),
      d("d-schede", d("d-scheda", "Home"), d("d-scheda", "Tastierino")));
    detto = "In alto a sinistra tocca le tre righe, poi Contatti";
  } else if (tipo === "schede") {
    schermo.append(d("d-titolo", "Telefono"), ...persone(false), schede()); detto = "Tocca Contatti";
  } else if (tipo === "elenco") {
    schermo.append(d("d-titolo", "Contatti"), ...persone(true)); detto = "Nell'elenco, tocca il nome";
  } else if (tipo === "scheda") {
    schermo.append(icona("Contatti"), d("d-titolo", "Maria"), d("d-riga", "000 000 0000"), qui(d("d-bottone verde", "Chiama"), true)); detto = "Tocca il pulsante verde Chiama";
  } else if (tipo === "chiamata") {
    schermo.append(d("d-titolo", "Maria"), d("d-centro", "In chiamata 00:12"), tondo("✖", "rosso", true), d("d-centro", "Chiudi")); detto = "Il pulsante rosso chiude la chiamata";
  } else if (tipo === "squilla") {
    schermo.append(d("d-titolo", "Maria"), d("d-centro", "ti sta chiamando…"), d("d-due", tondo("✖", "rosso"), tondo(icona("Telefono"), "verde", true))); detto = "Il pulsante verde risponde";
  } else if (tipo === "bloccato") {
    schermo.append(d("d-titolo", "Maria"), d("d-centro", "ti sta chiamando…"), d("d-binario", tondo(icona("Telefono"), "verde", true), d("d-freccia", "» » »")));
    detto = "Trascina il pallino verso destra";
  } else {
    const fine = os === "iphone" ? "Fine" : "Salva";
    if (tipo === "piu") { schermo.append(d("d-titolo", "Contatti"), ...persone(false), tondo("+", "blu", true)); detto = "Tocca il segno più"; }
    else {
      schermo.append(d("d-titolo", "Nuovo contatto"), qui(d("d-campo", "Nome: Maria"), tipo === "modulo"),
        qui(d("d-campo", "Numero: 000 000 0000"), tipo === "modulo"), qui(d("d-bottone blu", fine), tipo === "salva"));
      detto = tipo === "modulo" ? "Scrivi nome e numero" : "Tocca " + fine;
    }
  }
  return cornice(detto, ...schermo.childNodes);
}

/* ---- Pezzi di schermata riutilizzabili per le altre lezioni ---- */
const titolo = t => d("d-titolo", t);
const testo = t => d("d-centro", t);
const giu = (t = "⬇") => d("d-giu", t);
const riga = (t, si) => qui(d("d-riga", t), !!si);
const bottone = (t, colore, si) => qui(d("d-bottone " + colore, t), !!si);
const tondoDi = (t, colore, si) => qui(d("d-tondo " + colore, t), !!si);

/* Schermata principale: "cerco" è il quadratino da toccare */
function principale(cerco, nomi) {
  const icone = { Galleria: "Foto", Chrome: "Internet", Safari: "Bussola", "Play Store": "Negozio", "App Store": "Negozio" };
  return d("d-griglia", ...nomi.map(n => qui(d("d-app", icona(icone[n] || n), n), n === cerco)));
}
const conQuesta = cerco => principale(cerco, ["Meteo", "Calcolatrice", "Telefono", cerco, "Messaggi", "Contatti"].filter((n, i, t) => t.indexOf(n) === i));
/* Elenco di voci, come nelle Impostazioni */
const elenco = (voci, scelta) => d("d-elenco", ...voci.map(v => qui(d("d-voce", d("", v), d("", "›")), v === scelta)));
/* Interruttore acceso o spento */
const interruttore = (nome, acceso, si) => qui(d("d-voce", d("", nome), d("d-leva" + (acceso ? " accesa" : ""), d("d-pallina"))), !!si);
/* Telefono visto da fuori, con i tasti sul fianco */
function fianco(quale, spento) {
  return d("d-fianco",
    d("d-corpo" + (spento ? " spento" : ""), spento ? "schermo spento" : "schermo acceso"),
    d("d-tasti", qui(d("d-tasto-lato alto", quale === "volume" ? "volume ▲" : ""), quale === "volume"),
      qui(d("d-tasto-lato", quale === "accendi" ? "◀ tasto" : ""), quale === "accendi")));
}
/* Freccia che mostra dove scorrere il dito */
const scorri = (verso, scritta) => qui(d("d-scorri " + verso, d("d-segno", verso === "su" ? "⬆" : "⬇"), d("", scritta)));
/* Chat: "punta" dice cosa toccare (video, scrivi, invia, microfono, piu) */
function chat(punta, scritta) {
  return [d("d-testa", d("", "‹ Maria"), qui(d("d-video", "📹"), punta === "video")),
    d("d-fumo", "Ciao, come stai?"),
    scritta ? d("d-fumo mio", scritta) : d("d-fumo mio", "Bene!"),
    d("d-barra-chat", qui(d("d-piu", "+"), punta === "piu"),
      qui(d("d-scrivi", punta === "invia" ? "ciao" : "Scrivi…"), punta === "invia"),
      punta === "invia" ? qui(d("d-mini verde", "➤")) : qui(d("d-mini verde", "🎤"), punta === "microfono"))];
}
const elencoChat = () => [titolo("Chat"), riga("👤 Luca"), riga("👤 Maria", true), riga("👤 Paolo")];
const tastiera = () => d("d-tastiera", ...["qwertyuiop", "asdfghjkl", "zxcvbnm"].map(r => d("d-fila", ...r.split("").map(c => d("", c)))));
const pin = () => d("d-pin", d("d-punti", "● ● ● ● ● ●"), d("d-numeri", ..."123456789".split("").map(n => d("", n))));
const foglio = t => qui(d("d-foglio", t));
const reti = (collegata) => [titolo("Wi-Fi"), interruttore("Wi-Fi", true), riga((collegata ? "✔ " : "📶 ") + "Rete di casa", true), riga("📶 Vicino di casa")];

/* Per ogni lezione, un disegno per passo: [cosa dice il disegno, pezzi...]. "i" è vero su iPhone */
const SCENE = {
  gesti: [
    () => ["Il telefono visto da fuori: premi il tasto sul fianco", fianco("accendi", true)],
    i => ["Fai scorrere il dito dal basso verso l'alto", titolo("Blocco"), scorri("su", "scorri in su"), d("d-linea")],
    i => i ? ["Tocca la freccia Indietro in alto a sinistra", qui(d("d-menu", "‹ Indietro")), titolo("Una pagina"), testo("…")]
      : ["Premi la freccia in basso, o scorri dal bordo dello schermo", titolo("Una pagina"), d("d-bordo", "➡ dal bordo"), d("d-nav", qui(d("", "◀")), d("", "●"), d("", "■"))],
    () => ["Premi di nuovo il tasto sul fianco: lo schermo si spegne", fianco("accendi", false)]
  ],
  whatsapp: [
    () => ["Schermata principale: tocca WhatsApp", conQuesta("WhatsApp")],
    () => ["Tocca il nome di un parente", ...elencoChat()],
    () => ["Scrivi ciao nella riga in basso e premi la freccia", ...chat("invia")],
    () => ["Tieni premuto il microfono, parla, poi alza il dito", ...chat("microfono"), testo("tieni premuto")]
  ],
  volume: [
    () => ["Il telefono visto da fuori: premi il tasto del volume, in su", fianco("volume", false)],
    i => i ? ["Scorri dall'angolo in alto a destra e alza la barra con il sole", d("d-angolo", "⬇ dall'angolo"), qui(d("d-alta", d("d-piena"), d("", "☀")))]
      : ["Scorri due volte dall'alto e sposta la barra con il sole", scorri("giu", "2 volte"), qui(d("d-cursore", "☀ ", d("d-guida", d("d-piena"))))],
    () => ["Schermata principale: tocca Impostazioni, la rotella", conQuesta("Impostazioni")],
    i => {
      const s = i ? "Schermo e luminosità" : "Schermo", c = i ? "Dimensioni testo" : "Dimensione carattere";
      return ["Apri " + s + " e poi " + c, titolo("Impostazioni"), elenco([i ? "Suoni" : "Suono", s], s), giu(), elenco([c], c)];
    }
  ],
  videochiamata: [
    () => ["Apri WhatsApp e tocca il nome di un parente", ...elencoChat()],
    () => ["In alto tocca la videocamera", ...chat("video")],
    () => ["Telefono davanti al viso, con la luce di fronte", d("d-luce", "💡"), qui(d("d-viso", "🙂")), testo("guarda qui")],
    () => ["Il pulsante rosso chiude la videochiamata", titolo("Maria"), d("d-viso", "👩"), tondoDi("✖", "rosso", true), testo("Chiudi")]
  ],
  foto: [
    () => ["Schermata principale: tocca Fotocamera", conQuesta("Fotocamera")],
    () => ["Tocca il cerchio grande per scattare", d("d-mirino", "🌷"), qui(d("d-scatto"))],
    i => {
      const n = i ? "Foto" : "Galleria";
      return ["Apri " + n + ": l'ultima foto è lì", principale(n, ["Meteo", n, "Telefono"]), giu(), d("d-rullino", d("", "🌳"), d("", "🏠"), qui(d("", "🌷")))];
    },
    () => ["Tocca la foto, poi Condividi, poi WhatsApp e il nome", d("d-mirino", "🌷"), bottone("Condividi", "blu", true), giu(), d("d-due", d("d-scelta", icona("WhatsApp"), "WhatsApp"), d("d-scelta", icona("Contatti"), "Maria"))]
  ],
  rete: [
    i => i ? ["Schermata principale: tocca Impostazioni", conQuesta("Impostazioni")]
      : ["In Impostazioni tocca Rete o Connessioni", titolo("Impostazioni"), elenco(["Rete (o Connessioni)", "Suono", "Schermo"], "Rete (o Connessioni)")],
    () => ["Tocca Wi-Fi e scegli il nome della tua rete di casa", ...reti(false)],
    i => i ? ["In Impostazioni, Uso in aereo deve essere spento", titolo("Impostazioni"), interruttore("✈ Uso in aereo", false, true), elenco(["Wi-Fi", "Batteria"])]
      : ["Scorri dall'alto: se l'aereo è acceso, toccalo per spegnerlo", scorri("giu", "scorri"), d("d-quadri", d("", "📶 Wi-Fi"), qui(d("acceso", "✈ Aereo")), d("", "🔦 Torcia"), d("", "🔔 Suono"))],
    () => ["In Batteria accendi Risparmio energetico", titolo("Batteria"), d("d-pila", d("d-carica"), "15%"), interruttore("Risparmio energetico", true, true)]
  ],
  internet: [
    i => ["Schermata principale: tocca " + (i ? "Safari, la bussola" : "Chrome"), conQuesta(i ? "Safari" : "Chrome")],
    i => i ? ["Tocca la riga dell'indirizzo e scrivi cosa cerchi", titolo("Safari"), testo("…"), qui(d("d-campo", "🔍 meteo domani")), tastiera()]
      : ["Tocca la riga in alto e scrivi cosa cerchi", qui(d("d-campo", "🔍 meteo domani")), testo("…"), tastiera()],
    i => ["Schermata principale: tocca " + (i ? "Mappe" : "Maps"), principale(i ? "Mappe" : "Maps", ["Meteo", "Foto", "Telefono"]), d("d-griglia", qui(d("d-app", icona("Mappe"), i ? "Mappe" : "Maps")))],
    () => ["Scrivi un indirizzo e tocca Indicazioni", qui(d("d-campo", "🔍 Via Roma 1")), d("d-mappa", "📍"), bottone("↱ Indicazioni", "blu", true)]
  ],
  sicurezza: [
    i => i ? ["Schermata principale: tocca Impostazioni", conQuesta("Impostazioni")]
      : ["In Impostazioni tocca Sicurezza", titolo("Impostazioni"), elenco(["Schermo", "Sicurezza", "Suono"], "Sicurezza")],
    i => i ? ["Tocca Face ID e codice, oppure Touch ID e codice", titolo("Impostazioni"), elenco(["Batteria", "Face ID e codice", "Privacy"], "Face ID e codice"), testo("oppure «Touch ID e codice»")]
      : ["Tocca Blocco schermo e scegli un PIN", titolo("Sicurezza"), elenco(["Blocco schermo"], "Blocco schermo"), giu(), pin()],
    i => i ? ["Scegli un codice che non sia la data di nascita", titolo("Nuovo codice"), qui(pin()), testo("niente date di nascita")]
      : ["Aggiungi l'impronta, se il telefono ce l'ha", titolo("Impronta"), qui(d("d-impronta", d("", d("", d("", d("")))))), testo("appoggia il dito")],
    i => ["Scrivi il " + (i ? "codice" : "PIN") + " su un foglio e tienilo in casa", titolo("🏠 In casa"), foglio("✏ " + (i ? "Codice" : "PIN") + ": • • • • • •"), testo("non nel telefono")]
  ],
  app: [
    i => ["Apri " + (i ? "App Store" : "Play Store") + " e cerca il nome dell'app", principale(i ? "App Store" : "Play Store", ["Meteo", i ? "App Store" : "Play Store", "Telefono"]), giu(), qui(d("d-campo", "🔍 nome dell'app"))],
    i => ["Controlla chi l'ha fatta, poi tocca " + (i ? "Ottieni" : "Installa"), titolo("Meteo facile"), riga("Fatta da: nome di chi l'ha fatta", true), testo("Gratis"), bottone(i ? "Ottieni" : "Installa", "blu", true)],
    i => ["Guarda i permessi e togli quelli strani", titolo(i ? "Privacy e sicurezza" : "Permessi"), testo("App: Torcia"), interruttore("Fotocamera", true), interruttore("Contatti", true, true), testo("strano: spegnilo")],
    i => ["Guarda cosa occupa più spazio", titolo(i ? "Generali › Spazio" : "Spazio"), d("d-spazio", d(""), d(""), d("")), qui(d("d-voce", d("", "Foto e video"), d("", "tanto"))), d("d-voce", d("", "App"), d("", "poco"))]
  ],
  copia: [
    () => ["Collega il telefono al Wi-Fi di casa", ...reti(true)],
    i => i ? ["In Impostazioni tocca il tuo nome in alto", titolo("Impostazioni"), qui(d("d-voce", d("", "👤 Il tuo nome"), d("", "›"))), elenco(["Wi-Fi", "Batteria"])]
      : ["In Impostazioni cerca Backup o Google", titolo("Impostazioni"), qui(d("d-campo", "🔍 Backup")), elenco(["Google", "Backup"], "Backup")],
    i => i ? ["Tocca iCloud, poi Backup iCloud, e accendilo", elenco(["iCloud"], "iCloud"), giu(), elenco(["Backup iCloud"], "Backup iCloud"), giu(), interruttore("Backup", true, true)]
      : ["Accendi il backup", titolo("Backup"), interruttore("Backup", true, true), testo("acceso = si fa la copia")],
    () => ["Controlla la data dell'ultima copia", titolo("Backup"), interruttore("Backup", true), qui(d("d-foglio", "Ultima copia: oggi, 08:30"))]
  ],
  aiuto: [
    () => ["In WhatsApp tocca il più, poi Posizione, e mandala a un parente", ...chat("piu"), d("d-elenco", d("d-voce", d("", "🖼 Foto")), qui(d("d-voce", d("", "📍 Posizione"))))],
    () => ["In Impostazioni cerca Emergenza e aggiungi un contatto", qui(d("d-campo", "🔍 Emergenza")), elenco(["Contatti di emergenza", "Dati medici"], "Contatti di emergenza"), bottone("+ Aggiungi", "blu", true)],
    i => i ? ["Spegni il telefono e riaccendilo", qui(d("d-binario", d("d-tondo rosso", "⏻"), d("d-freccia", "» spegni"))), giu(), testo("poi tieni premuto il tasto sul fianco")]
      : ["Spegni il telefono e riaccendilo", tondoDi("⏻", "rosso", true), testo("Spegni"), tondoDi("↻", "blu", true), testo("Riavvia")],
    () => ["Prima del negozio, chiedi a un parente e fai la copia", d("d-due d-persone", d("", "👵"), qui(d("", "🧑"))), d("d-fumo", "Mi aiuti?"), riga("☁ Prima: fai la copia", true)]
  ]
};
function disegnoLezione(id, n, os) {
  const [detto, ...pezzi] = SCENE[id][n](os === "iphone");
  return cornice(detto, ...pezzi);
}
