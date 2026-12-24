/* Disegni delle schermate, fatti da noi: niente screenshot, icone o loghi di altri.
   Il punto da toccare ha la classe "qui" e lampeggia. */
const ICONE = {
  Telefono: ["#1b7a3a", "M30 22c4-4 9-3 11 1l5 9c2 3 0 6-4 9 4 8 9 13 17 17 3-4 6-6 9-4l9 5c4 2 5 7 1 11-5 6-11 8-19 5C41 68 27 54 24 38c-1-7 1-11 6-16z"],
  Contatti: ["#1565c0", "M50 20a15 15 0 1 1 0 30 15 15 0 0 1 0-30zM22 80c2-17 13-25 28-25s26 8 28 25z"],
  Foto: ["#7b4fb0", "M18 74l22-30 14 18 9-11 19 23zM66 22a8 8 0 1 1 0 16 8 8 0 0 1 0-16z"],
  Meteo: ["#c77c02", "M50 30a20 20 0 1 1 0 40 20 20 0 0 1 0-40z"],
  Messaggi: ["#00838f", "M22 26h56v38H48L32 78V64H22z"],
  Calcolatrice: ["#555f6d", "M28 20h44v60H28zM36 28v12h28V28zM37 50h9v9h-9zM54 50h9v9h-9zM37 65h9v9h-9zM54 65h9v9h-9z"]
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

function disegno(tipo, os) {
  const d = (classe, ...figli) => { const e = document.createElement("div"); e.className = classe; e.append(...figli); return e; };
  const qui = (e, si) => { if (si) e.classList.add("qui"); return e; };
  const schermo = d("d-schermo");
  const box = d("disegno", d("d-ora", "12:00"), schermo);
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
  box.setAttribute("role", "img"); box.setAttribute("aria-label", "Disegno. " + detto);
  return box;
}
