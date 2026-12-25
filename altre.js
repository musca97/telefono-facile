/* Le altre lezioni, dal livello base all'avanzato. a = Android, i = iPhone, t = uguali per tutti.
   Testi scritti senza verifica su guide ufficiali: vanno provati su telefoni veri. */
const ALTRE = [
  { id: "gesti", liv: "Base", s: "👆", titolo: "Toccare, scorrere, spegnere", serve: "Sono i movimenti che servono per fare tutto il resto.",
    a: ["Premi una volta il tasto sul fianco: lo schermo si accende.", "Fai scorrere il dito dal basso verso l'alto per sbloccare.", "Per tornare indietro tocca in basso il segno che punta a sinistra. Se non c'è, fai scorrere il dito dal lato dello schermo verso il centro.", "Per spegnere lo schermo premi di nuovo il tasto sul fianco."],
    i: ["Premi una volta il tasto sul fianco: lo schermo si accende.", "Per sbloccare, fai scorrere il dito dal bordo in basso verso l'alto. Se sotto lo schermo c'è un tasto rotondo, premi quello.", "Per tornare indietro tocca la freccia in alto a sinistra.", "Per spegnere lo schermo premi di nuovo il tasto sul fianco."],
    q: [["Per scorrere cosa fai?", ["Trascino il dito", "Batto forte", "Scuoto il telefono"], 0, "Appoggia il dito e spostalo piano."]] },
  { id: "whatsapp", liv: "Base", s: "💬", titolo: "WhatsApp: scrivere e vocali", serve: "Per sentire figli e nipoti, anche con la voce.",
    t: ["Tocca il quadratino verde «WhatsApp».", "Tocca il nome di un parente.", "Tocca la riga in basso, scrivi «ciao» e premi la freccia.", "Per un vocale tieni premuto il microfono, parla, poi alza il dito."],
    q: [["Per mandare un vocale cosa fai?", ["Tengo premuto il microfono", "Scuoto il telefono", "Chiamo il 112"], 0, "Il dito resta sul microfono mentre parli."]] },
  { id: "volume", liv: "Base", s: "🔊", titolo: "Volume, luce e scritte grandi", serve: "Per sentire e vedere bene.",
    a: ["Premi il tasto del volume sul fianco, in su per alzare.", "Scorri due volte dall'alto verso il basso e sposta la barra con il sole.", "Apri «Impostazioni», il disegno della rotella.", "Apri «Schermo» e poi «Dimensione carattere»."],
    i: ["Premi il tasto del volume sul fianco, in su per alzare.", "Scorri dall'angolo in alto a destra verso il basso e alza la barra con il sole.", "Apri «Impostazioni», il disegno della rotella.", "Apri «Schermo e luminosità» e poi «Dimensioni testo»."],
    q: [["Dove cambi la grandezza delle scritte?", ["In Impostazioni", "In Foto", "In Telefono"], 0, "La rotella apre le Impostazioni."]] },
  { id: "videochiamata", liv: "Intermedio", s: "📹", titolo: "Videochiamata", serve: "Per vedersi in faccia anche da lontano.",
    t: ["Apri WhatsApp e tocca il nome di un parente.", "In alto tocca il disegno della videocamera.", "Tieni il telefono davanti al viso, con la luce di fronte.", "Per chiudere tocca il pulsante rosso."],
    q: [["Quale disegno avvia la videochiamata?", ["La videocamera", "Il cestino", "La sveglia"], 0, "È in alto nella chat."]] },
  { id: "foto", liv: "Intermedio", s: "📷", titolo: "Foto: fare, ritrovare, inviare", serve: "Per conservare i ricordi e mandarli a chi vuoi.",
    t: ["Apri «Fotocamera».", "Tocca il cerchio grande per scattare.", "Apri «Foto» o «Galleria»: l'ultima foto è lì.", "Tocca la foto, poi «Condividi», poi WhatsApp e il nome."],
    q: [["Dove ritrovi le foto fatte?", ["In Foto o Galleria", "In Orologio", "In Calcolatrice"], 0, "Sono in ordine di data."]] },
  { id: "rete", liv: "Intermedio", s: "📶", titolo: "Wi-Fi, dati e batteria", serve: "Per capire perché a volte internet non va.",
    a: ["Apri «Impostazioni», poi «Rete» o «Connessioni».", "Tocca «Wi-Fi» e scegli il nome della tua rete di casa.", "Fai scorrere il dito dall'alto verso il basso. Se il disegno dell'aeroplano è acceso, toccalo per spegnerlo.", "Con poca batteria attiva «Risparmio energetico»."],
    i: ["Apri «Impostazioni».", "Tocca «Wi-Fi» e scegli il nome della tua rete di casa.", "In Impostazioni controlla che «Uso in aereo» sia spento.", "In «Batteria» attiva «Risparmio energetico»."],
    q: [["Niente rete: cosa controlli per primo?", ["Che la modalità aereo sia spenta", "La fotocamera", "La suoneria"], 0, "Con l'aereo acceso il telefono non si collega."]] },
  { id: "internet", liv: "Intermedio", s: "🌍", titolo: "Cercare e trovare la strada", serve: "Per cercare qualcosa su internet e farti guidare per strada.",
    a: ["Apri «Chrome», il cerchio colorato.", "Tocca la riga in alto e scrivi cosa cerchi.", "Apri «Maps».", "Scrivi un indirizzo e tocca «Indicazioni»."],
    i: ["Apri «Safari», il disegno della bussola.", "Tocca la riga dell'indirizzo e scrivi cosa cerchi.", "Apri «Mappe».", "Scrivi un indirizzo, poi tocca «Indicazioni»."],
    q: [["Un sito dice che hai un virus e di toccare subito. Cosa fai?", ["Chiudo la pagina", "Tocco subito", "Scrivo la password"], 0, "È un trucco: chiudi la pagina."]] },
  { id: "sicurezza", liv: "Avanzato", s: "🔐", titolo: "Blocco e password sicure", serve: "Se perdi il telefono nessuno deve poter entrare.",
    a: ["Apri «Impostazioni», poi «Sicurezza».", "Tocca «Blocco schermo» e scegli un PIN che non sia la data di nascita.", "Aggiungi l'impronta, se il telefono ce l'ha.", "Scrivi il PIN su un foglio e tienilo in casa, non nel telefono."],
    i: ["Apri «Impostazioni».", "Tocca «Face ID e codice» o «Touch ID e codice».", "Scegli un codice che non sia la data di nascita.", "Scrivi il codice su un foglio e tienilo in casa, non nel telefono."],
    q: [["Quale PIN è più sicuro?", ["740193", "123456", "La data di nascita"], 0, "Numeri che non si indovinano."], ["Chi può chiederti il PIN per telefono?", ["Nessuno", "La banca", "Il corriere"], 0, "Non si dice a nessuno."]] },
  { id: "app", liv: "Avanzato", s: "🧩", titolo: "App, permessi e spazio", serve: "Per installare solo cose utili e non riempire il telefono.",
    a: ["Apri «Play Store» e cerca il nome dell'app.", "Controlla chi l'ha fatta, poi tocca «Installa». Se chiede soldi, fermati.", "Apri «Impostazioni», poi «App», e guarda i permessi, cioè cosa può usare ogni app. Togli quelli strani.", "Apri «Impostazioni» e cerca «Spazio» o «Memoria». Lì vedi cosa occupa di più."],
    i: ["Apri «App Store» e cerca il nome dell'app.", "Controlla chi l'ha fatta, poi tocca «Ottieni». Se chiede soldi, fermati.", "In «Impostazioni», «Privacy e sicurezza», guarda i permessi.", "Apri «Impostazioni», poi «Generali», e tocca la riga con lo spazio dell'iPhone. Lì vedi cosa occupa di più."],
    q: [["Una torcia chiede di leggere i tuoi contatti. Cosa fai?", ["Dico di no", "Dico di sì", "Do anche il PIN"], 0, "Una torcia non ha bisogno dei contatti."]] },
  { id: "copia", liv: "Avanzato", s: "☁️", titolo: "Copia di sicurezza", serve: "Se il telefono si rompe, foto e numeri restano.",
    a: ["Collega il telefono al Wi-Fi.", "Apri «Impostazioni» e cerca «Backup» o «Google».", "Accendi il backup, cioè la copia di sicurezza.", "Controlla la data dell'ultima copia."],
    i: ["Collega il telefono al Wi-Fi.", "Apri «Impostazioni» e tocca il tuo nome in alto.", "Tocca «iCloud», poi «Backup iCloud», e accendilo.", "Controlla la data dell'ultima copia."],
    q: [["A cosa serve la copia?", ["A non perdere foto e numeri", "A caricare la batteria", "A chiamare gratis"], 0, "Se il telefono si rompe, li recuperi."]] },
  { id: "aiuto", liv: "Avanzato", s: "🧭", titolo: "Posizione, emergenze e problemi", serve: "Per farti trovare, e per quando il telefono fa i capricci.",
    t: ["In WhatsApp apri la chat di un parente di fiducia. Tocca la graffetta o il «+», poi «Posizione», e inviala.", "Aggiungi un contatto per le emergenze e i tuoi dati medici. Su Android cerca «Emergenza» nelle Impostazioni, su iPhone apri l'app «Salute» e cerca «Cartella clinica».", "Se il telefono è lento o bloccato, spegnilo e riaccendilo.", "Prima di portarlo in negozio, chiedi a un parente e fai la copia."],
    q: [["Il telefono è bloccato: cosa provi per primo?", ["Spegnere e riaccendere", "Cancellare tutto", "Buttarlo"], 0, "Spesso basta riavviare."], ["A chi mandi la posizione?", ["Solo a persone di fiducia", "A chiunque la chieda", "A uno sconosciuto"], 0, "La posizione dice dove sei."]] }
];
const LIVELLI_CORSO = ["Base", "Intermedio", "Avanzato"];
const fatta = id => stato.presi.includes("lez-" + id);
const passiDi = l => l.t || (stato.os === "iphone" ? l.i : l.a);
const prossima = () => ALTRE.find(l => !fatta(l.id) && LIVELLI_CORSO.indexOf(l.liv) >= LIVELLI_CORSO.indexOf(stato.liv || "Base"));
let tuttiLivelli = false;

/* Quattro domande: in base alle risposte si sceglie il livello del corso */
const DOMANDE = [
  "Sai chiamare una persona che hai in rubrica?",
  "Sai mandare un messaggio o un vocale su WhatsApp?",
  "Sai fare una foto e mandarla a qualcuno?",
  "Sai installare un'app e controllare cosa può vedere?"
];
let risposte = [];
const livelloDa = r => { const si = r.filter(Boolean).length; return !r[0] || si <= 1 ? "Base" : si < 4 ? "Intermedio" : "Avanzato"; };
function inizioDomande() { risposte = []; vai("domande"); }
const VISTE_DOMANDE = {
  domande(metti) {
    const n = risposte.length;
    if (n >= DOMANDE.length) {
      metti(testata("blu", gradini(LIVELLI_CORSO.indexOf(stato.liv))), el("h1", "Ecco il tuo corso 🎯"), el("p", "Livello " + stato.liv.toLowerCase(), "scheda livello"),
        el("p", "Parti da quello che ti serve. Gli altri livelli li trovi in «Le lezioni»."),
        tasto("Cominciamo", () => { storia = []; vai("casa"); }, "verde"),
        tasto("Rispondi di nuovo", () => { risposte = []; disegna(); }, "chiaro"));
      return;
    }
    const rispondi = si => { risposte.push(si); if (risposte.length === DOMANDE.length) { stato.liv = livelloDa(risposte); salva(); } disegna(); };
    const quadro = el("div", null, "quadro");
    quadro.append(icona(["Telefono", "WhatsApp", "Fotocamera", "Negozio"][n]));
    metti(testata("blu", barra(n, DOMANDE.length, "Domande fatte"), el("p", "Domanda " + (n + 1) + " di " + DOMANDE.length, "quale"), quadro),
      el("h1", DOMANDE[n]), el("p", "Non è un esame. Serve solo a capire da dove partire."),
      tasto("👍 Sì, da solo", () => rispondi(true), "verde"),
      tasto("🤝 No, o con un aiuto", () => rispondi(false), "chiaro"));
  }
};
/* tre gradini: quello scelto è arancione */
function gradini(scelto) {
  const c = document.createElement("div");
  c.innerHTML = '<svg class="gradini" viewBox="0 0 300 130" aria-hidden="true">' + [0, 1, 2].map(i => {
    const x = 6 + i * 98, a = 44 + i * 40;
    return '<rect x="' + x + '" y="' + (128 - a) + '" width="92" height="' + a + '" rx="8" fill="' + (i === scelto ? "#d8452e" : "#fff") + '"/><text x="' + (x + 46) + '" y="' + (128 - a / 2 + 11) + '" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-size="32" font-weight="800" fill="' + (i === scelto ? "#fff" : "#0b2a4d") + '">' + (i + 1) + "</text>";
  }).join("") + "</svg>";
  return c.firstChild;
}
function apri(id) {
  if (stato.corrente.id !== id) stato.corrente = { id, n: 0, p: 2 };
  salva(); vai("altra");
}

function rigaLezione(segno, titolo, fai, n) { const b = tasto("", fai, "chiaro voce-lez t" + n % 5), s = el("span", segno); s.setAttribute("aria-hidden", "true"); b.append(s, el("b", titolo)); return b; }
const VISTE_CORSI = {
  corsi(metti) {
    const mio = stato.liv || "Base", mostra = tuttiLivelli ? LIVELLI_CORSO : [mio];
    const sue = ALTRE.filter(l => mostra.includes(l.liv));
    metti(testata("blu"), el("h1", tuttiLivelli ? "Tutte le lezioni" : "Il tuo corso"), barra(sue.filter(l => fatta(l.id)).length, sue.length, "Lezioni finite"));
    mostra.forEach(liv => {
      metti(el("p", "Livello " + liv.toLowerCase(), "livello"));
      if (liv === "Base") metti(rigaLezione(stato.finita ? "✅" : "📞", LEZIONE.titolo, () => { if (stato.pagina >= pagine().length - 1) stato.pagina = 0; salva(); vai("lezione"); }, 0));
      ALTRE.filter(l => l.liv === liv).forEach((l, i) => metti(rigaLezione(fatta(l.id) ? "✅" : l.s, l.titolo, () => apri(l.id), i + 1)));
    });
    metti(tasto(tuttiLivelli ? "Solo il mio livello" : "Vedi gli altri livelli", () => { tuttiLivelli = !tuttiLivelli; disegna(); }, "chiaro"));
  },
  altra(metti) {
    const l = ALTRE.find(x => x.id === stato.corrente.id);
    if (!l) { vista = "corsi"; return VISTE_CORSI.corsi(metti); }
    const passi = passiDi(l), prove = PROVE[l.id] ? 1 : 0, tot = 1 + prove + passi.length + l.q.length + 1;
    const n = Math.min(stato.corrente.n, tot - 1);
    const dopo = () => { segna(); stato.corrente.n = n + 1; sotto = 0; avviso = ""; salva(); disegna(); };
    const k0 = n - prove;   // numero del passo sul telefono vero
    metti(testata("blu", barra(n + 1, tot, "Avanzamento della lezione"), el("p", l.liv + " · pagina " + (n + 1) + " di " + tot, "quale")));
    if (n === 0) { const quadro = el("div", l.s, "quadro"); quadro.setAttribute("aria-hidden", "true"); metti(el("h1", l.titolo), quadro, el("p", l.serve, "scheda"), tasto("Avanti", dopo)); }
    else if (n <= prove) provaFinta(metti, l.id, dopo);
    else if (k0 <= passi.length) {
      metti(el("h1", "Sul tuo telefono"), el("p", "Passo " + k0 + " di " + passi.length, "passo"), el("p", passi[k0 - 1], "scheda"),
        disegnoLezione(l.id, k0 - 1, stato.os));
      finePasso(metti, dopo);
    } else if (n < tot - 1) {
      const k = k0 - passi.length - 1, [dom, risposte, giusta, perche] = l.q[k];
      metti(el("h1", "Domanda"), el("p", dom, "scheda"));
      const giro = (dom.length + k) % risposte.length;   // la risposta giusta non è sempre la prima
      risposte.map((r, i) => i).map(i => (i + giro) % risposte.length).forEach(i => metti(tasto(risposte[i], () => {
        if (i === giusta) { punti("q-" + l.id + "-" + k, 5); festa(); dopo(); }
        else { avviso = "Quasi! " + perche; disegna(); }
      }, "chiaro")));
    } else {
      if (!fatta(l.id)) {
        punti("lez-" + l.id, 15);
        LIVELLI_CORSO.forEach(liv => { if (ALTRE.filter(x => x.liv === liv).every(x => fatta(x.id))) punti("liv-" + liv, 20); });
        salva(); festa();
      }
      const p = prossima();
      metti(el("h1", "Lezione finita! 🏆"), traguardo());
      if (stato.presi.includes("liv-" + l.liv)) metti(tasto("🎓 Il tuo attestato", () => apriAttestato(l.liv), "verde"));
      if (p) metti(tasto("Prossima: " + p.titolo, () => { apri(p.id); }));
      metti(tasto("Torna alle lezioni", () => { stato.corrente = { id: "", n: 0 }; salva(); storia = []; vai("corsi"); }, "chiaro"));
    }
  }
};
