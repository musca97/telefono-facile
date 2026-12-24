"use strict";
const CHIAVE = "telefonofacile.v1";
const vuoto = () => ({ v: 1, os: null, grande: false, pagina: 0, punti: 0, presi: [], finita: null });
let stato = leggi();
let vista = stato.os ? "casa" : "benvenuto";
let sotto = 0;          // passo dentro una prova
let storia = [];
let avviso = "";

function pulisci(d) {
  const s = vuoto();
  if (!d || d.v !== 1) return null;
  if (d.os === "android" || d.os === "iphone") s.os = d.os;
  s.grande = d.grande === true;
  if (Number.isInteger(d.pagina) && d.pagina >= 0) s.pagina = d.pagina;
  if (Number.isInteger(d.punti) && d.punti >= 0) s.punti = d.punti;
  if (Array.isArray(d.presi)) s.presi = d.presi.filter(x => typeof x === "string");
  if (Number.isFinite(d.finita)) s.finita = d.finita;
  return s;
}
function leggi() {
  try { return pulisci(JSON.parse(localStorage.getItem(CHIAVE))) || vuoto(); } catch { return vuoto(); }
}
function salva() {
  try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); }
  catch { avviso = "Questo telefono non riesce a salvare i progressi."; }
}
function punti(nome, quanti) {
  if (!stato.presi.includes(nome)) { stato.presi.push(nome); stato.punti += quanti; }
}

/* Le pagine della lezione, nell'ordine */
function pagine() {
  const p = [{ tipo: "tocco" }, { tipo: "serve" },
    { tipo: "prova", id: "chiama" }, { tipo: "prova", id: "rispondi" }, { tipo: "prova", id: "salva" },
    { tipo: "ora" }];
  LEZIONE.veri[stato.os || "android"].forEach(([titolo, passi]) =>
    passi.forEach((testo, i) => p.push({ tipo: "vero", titolo, testo, n: i + 1, tot: passi.length })));
  p.push({ tipo: "riuscito" }, { tipo: "controllo" }, { tipo: "fine" });
  return p;
}

const el = (tag, testo, classe) => {
  const e = document.createElement(tag);
  if (testo != null) e.textContent = testo;
  if (classe) e.className = classe;
  return e;
};
const tasto = (testo, fai, classe) => {
  const b = el("button", testo, "tasto " + (classe || ""));
  b.type = "button";
  b.onclick = fai;
  return b;
};

function vai(nuova) {
  storia.push([vista, stato.pagina]);
  vista = nuova; sotto = 0; avviso = "";
  disegna();
}
function avanti() {
  storia.push([vista, stato.pagina]);
  stato.pagina = Math.min(stato.pagina + 1, pagine().length - 1);
  sotto = 0; avviso = ""; salva(); disegna();
}
function indietro() {
  if (vista === "lezione" && stato.pagina > 0) { stato.pagina--; salva(); }
  else { const prima = storia.pop(); vista = prima ? prima[0] : (stato.os ? "casa" : "benvenuto"); }
  sotto = 0; avviso = ""; disegna();
}

function disegna() {
  document.documentElement.classList.toggle("grande", stato.grande);
  const m = document.getElementById("schermo");
  m.replaceChildren();
  const metti = (...x) => m.append(...x);
  VISTE[vista](metti);
  if (avviso) { const a = el("p", avviso, "aiuto"); a.setAttribute("role", "alert"); metti(a); }
  document.getElementById("indietro").style.visibility = vista === "benvenuto" || vista === "casa" ? "hidden" : "visible";
  document.getElementById("casa").style.visibility = stato.os && vista !== "casa" ? "visible" : "hidden";
  window.scrollTo(0, 0);
}

const VISTE = {
  benvenuto(metti) {
    metti(el("h1", "Ciao! 👋"),
      el("p", "Questo è «Telefono facile». Impari a usare il telefono un passo alla volta. Non puoi rompere niente."),
      el("p", "Un regalo per la mia famiglia, da Antonio.", "tenue"),
      el("p", "Per andare avanti, tocca una volta il pulsante blu qui sotto."),
      tasto("Cominciamo", () => vai("telefono"), "qui"));
  },
  telefono(metti) {
    const forse = /iPhone|iPad/.test(navigator.userAgent) ? "iphone" : /Android/.test(navigator.userAgent) ? "android" : null;
    metti(el("h1", "Che telefono hai?"));
    if (forse) metti(el("p", "Mi sembra " + (forse === "iphone" ? "un iPhone" : "un Android") + ". Tocca quello giusto.", "aiuto"));
    else metti(el("p", "Se sul retro c'è il disegno di una mela, è un iPhone. Altrimenti di solito è Android."));
    const scegli = os => {
      if (stato.os !== os) stato.pagina = 0;
      stato.os = os;
      salva(); vai("casa");
    };
    metti(tasto("iPhone (Apple)", () => scegli("iphone"), forse === "iphone" ? "" : "chiaro"),
      tasto("Android (tutti gli altri)", () => scegli("android"), forse === "android" ? "" : "chiaro"));
  },
  casa(metti) {
    metti(el("h1", "Cosa facciamo?"), el("p", "Punti: " + stato.punti, "tenue"));
    if (stato.finita && Date.now() - stato.finita > 3 * 864e5)
      metti(el("p", "È passato qualche giorno: un ripasso aiuta a ricordare.", "aiuto"));
    const inizia = () => { if (stato.pagina >= pagine().length - 1) stato.pagina = 0; salva(); vai("lezione"); };
    const nome = stato.finita ? "Ripassa: " : stato.pagina > 0 ? "Continua: " : "Inizia: ";
    metti(tasto(nome + LEZIONE.titolo, inizia),
      el("p", "Le altre lezioni arriveranno: WhatsApp, truffe, foto e altro.", "tenue"),
      tasto("Altro", () => vai("altro"), "chiaro"));
  },
  altro(metti) {
    metti(el("h1", "Altro"),
      tasto(stato.grande ? "Scritte normali" : "Scritte più grandi", () => { stato.grande = !stato.grande; salva(); disegna(); }, "chiaro"),
      tasto("Cambia telefono", () => vai("telefono"), "chiaro"),
      tasto("Salva una copia dei progressi", scarica, "chiaro"),
      tasto("Ricarica una copia", () => document.getElementById("file").click(), "chiaro"),
      tasto("Ricomincia da capo", () => {
        if (confirm("Cancello punti e progressi e ricomincio. Va bene?")) {
          stato = vuoto(); storia = []; salva(); vista = "benvenuto"; disegna();
        }
      }, "chiaro"),
      el("p", "I progressi restano solo su questo telefono. Il corso non chiede mai password o codici: non darli a nessuno.", "tenue"));
  },
  lezione(metti) {
    const tutte = pagine();
    stato.pagina = Math.min(stato.pagina, tutte.length - 1);
    const p = tutte[stato.pagina];
    metti(el("p", "Pagina " + (stato.pagina + 1) + " di " + tutte.length, "tenue"));
    PAGINE[p.tipo](metti, p);
  }
};

const PAGINE = {
  tocco(metti) {
    metti(el("h1", "Prima prova: toccare e scorrere"),
      el("p", "Appoggia il dito sul riquadro e spingilo verso l'alto, piano. Si chiama «scorrere». Cerca il pulsante in fondo."));
    const box = el("div", null, "scorri");
    ["Uno", "Due", "Tre", "Quattro", "Cinque", "Sei"].forEach(t => box.append(el("p", t)));
    box.append(tasto("Trovato! Toccami", () => { punti("tocco", 5); avanti(); }, "verde"));
    metti(box, el("p", "In alto c'è «Indietro»: se sbagli, toccalo.", "tenue"));
  },
  serve(metti) {
    metti(el("h1", LEZIONE.titolo), el("p", LEZIONE.serve, "scheda"), tasto("Avanti", avanti));
  },
  prova(metti, p) {
    const passi = PROVE[p.id](stato.os);
    if (sotto >= passi.length) {
      punti("prova-" + p.id, 10); salva();
      metti(el("h1", "Ottimo! 🎉"), el("p", "Prova superata."), tasto("Avanti", avanti));
      return;
    }
    const s = passi[sotto];
    const prosegui = () => { sotto++; avviso = ""; disegna(); };
    metti(el("h1", "Prova qui (è tutto finto)"), el("p", s.t, "scheda"));
    const tel = el("div", null, "finto");
    if (s.scena) { const c = el("p", s.scena); c.style.whiteSpace = "pre-line"; tel.append(c); }
    if (s.cursore) {
      const r = el("input");
      r.type = "range"; r.min = 0; r.max = 100; r.value = 0;
      r.setAttribute("aria-label", "Trascina a destra per rispondere");
      r.onchange = () => { if (+r.value > 85) prosegui(); else r.value = 0; };
      tel.append(r, el("p", "➡️ trascina"));
    } else s.tasti.forEach((t, i) => { const b = tasto(t, () => {
      if (i === s.g) prosegui();
      else { avviso = "Non è quello, ma non succede niente. Cerca il pulsante che lampeggia."; disegna(); }
    }, ((s.colori && s.colori[i]) || "chiaro") + (i === s.g ? " qui" : "")); if (ICONE[t]) b.prepend(icona(t)); tel.append(b); });
    metti(tel);
  },
  ora(metti) {
    metti(el("h1", "Ora sul tuo telefono"),
      el("p", "Farai le stesse cose davvero. Leggi un passo, esci da qui, fallo, poi torna: ti ritrovo allo stesso punto.", "scheda"),
      el("p", "Chiama solo un parente. Non fare prove con i numeri di emergenza (112, 118, 115…).", "aiuto"),
      tasto("Sono pronto", avanti));
  },
  vero(metti, p) {
    metti(el("h1", p.titolo), el("p", "Passo " + p.n + " di " + p.tot, "tenue"), el("p", p.testo, "scheda"), disegno(PASSI_DISEGNATI[p.titolo][p.n - 1], stato.os),
      el("p", "È un disegno: il tuo telefono può essere un po' diverso.", "tenue"));
    const nota = LEZIONE.notaRispondi;
    if (stato.os === "android" && p.titolo === "Rispondere" && p.n === 2) metti(el("p", nota, "tenue"));
    metti(tasto("Fatto, avanti", avanti, "verde"),
      tasto("Non trovo la voce", () => aiuto("nontrovo"), "chiaro"),
      tasto("È andata diversamente", () => aiuto("diverso"), "chiaro"));
  },
  riuscito(metti) {
    metti(el("h1", "Ci sei riuscito?"),
      tasto("Sì, ho fatto tutto", () => { punti("vero", 20); avanti(); }, "verde"),
      tasto("Non trovo una voce", () => aiuto("nontrovo"), "chiaro"),
      tasto("È andata diversamente", () => aiuto("diverso"), "chiaro"),
      tasto("Vado avanti lo stesso", avanti, "chiaro"));
  },
  controllo(metti) {
    const c = LEZIONE.controllo;
    metti(el("h1", "Ultima domanda"), el("p", c.domanda, "scheda"));
    c.risposte.forEach((r, i) => metti(tasto(r, () => {
      if (i === c.giusta) { punti("controllo", 10); avanti(); }
      else { avviso = "Guarda ancora. " + c.spiega; disegna(); }
    }, "chiaro")));
  },
  fine(metti) {
    if (!stato.finita) { stato.finita = Date.now(); salva(); }
    metti(el("h1", "Lezione finita! 🏆"), el("p", "Punti: " + stato.punti, "scheda"), el("p", LEZIONE.controllo.spiega),
      el("p", "Tra qualche giorno riaprimi per un ripasso."),
      tasto("Torna all'inizio", () => { stato.finita = Date.now(); stato.pagina = 0; salva(); storia = []; vai("casa"); }));
  }
};

function aiuto(quale) {
  avviso = LEZIONE.aiuti[quale].join(" ");
  disegna();
  document.querySelector("[role=alert]").scrollIntoView({ block: "nearest" });
}

function scarica() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(stato)], { type: "application/json" }));
  a.download = "telefono-facile-copia.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  avviso = "Copia salvata nella cartella dei download."; disegna();
}
document.getElementById("file").onchange = async e => {
  const f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  let nuovo = null;
  try { nuovo = pulisci(JSON.parse(await f.text())); } catch { }
  if (!nuovo || !nuovo.os) avviso = "Questo file non è una copia del corso. Non ho cambiato niente.";
  else { stato = nuovo; salva(); avviso = "Copia ricaricata."; }
  disegna();
};
document.getElementById("indietro").onclick = indietro;
document.getElementById("casa").onclick = () => { storia = []; vista = "casa"; sotto = 0; avviso = ""; disegna(); };
if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
  navigator.serviceWorker.register("service-worker.js").catch(() => { });
disegna();
