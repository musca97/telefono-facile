if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function (...n) { while (this.lastChild) this.lastChild.remove(); this.append(...n); }; // browser vecchi
/* Controllati anche con una ricerca di Gemini del 24/12/2026 (fonte non ufficiale).
   Testi della lezione. "android" e "iphone" hanno passi scritti a parte.
   Fonti: guida di iPhone (Apple) e guida "Effettuare e ricevere chiamate" (Google), lette il 24/12/2026.
   Non verificati su guide ufficiali: salvataggio di un numero su Android, differenze tra marche Android (scelto un solo Android per tutti). */
const LEZIONE = {
  titolo: "Chiamare e rispondere",
  serve: "In questa lezione impari a telefonare, a rispondere e a salvare un numero. Così puoi chiamare tua figlia senza cercare il numero sul foglietto.",
  veri: {
    android: [
      ["Chiamare una persona", [
        "Trova il disegno della cornetta, chiamato «Telefono», e toccalo una volta.",
        "Tocca le tre righe in alto a sinistra, poi «Contatti». Su alcuni telefoni «Contatti» (o «Rubrica») è già in basso.",
        "Tocca il nome di un parente che vuoi salutare.",
        "Tocca «Chiama».",
        "Per chiudere, tocca il pulsante rosso."]],
      ["Rispondere", [
        "Chiedi a un parente di chiamarti adesso.",
        "Se lo schermo era spento, metti il dito sul pulsante tondo con la cornetta e fallo scorrere verso destra. Se stavi usando il telefono: tocca «Rispondi».",
        "Parla. Per chiudere, tocca il pulsante rosso."]],
      ["Salvare un numero", [
        "Apri «Contatti» (o «Rubrica»), il disegno di una persona.",
        "Tocca il segno «+», oppure «Crea contatto».",
        "Scrivi il nome e il numero.",
        "Tocca «Salva»."]]
    ],
    iphone: [
      ["Chiamare una persona", [
        "Trova il quadratino verde con la cornetta, chiamato «Telefono», e toccalo una volta.",
        "Tocca «Contatti». Se non lo vedi, torna indietro e apri l'app «Contatti».",
        "Tocca il nome di un parente che vuoi salutare.",
        "Tocca il numero, oppure il pulsante «Chiama».",
        "Per chiudere, tocca il pulsante rosso."]],
      ["Rispondere", [
        "Chiedi a un parente di chiamarti adesso.",
        "Se lo schermo era bloccato: metti il dito sul cursore e trascinalo verso destra. Se stavi usando il telefono: tocca il pulsante verde.",
        "Parla. Per chiudere, tocca il pulsante rosso."]],
      ["Salvare un numero", [
        "Apri «Contatti».",
        "Tocca il segno «+».",
        "Scrivi il nome e il numero.",
        "Tocca «Fine», o il segno di spunta in alto a destra."]]
    ]
  },
  aiuti: {
    nontrovo: [
      "Torna alla schermata principale: fai scorrere il dito dal bordo in basso verso l'alto, oppure premi il tasto in basso al centro.",
      "Fai scorrere il dito a destra e a sinistra per vedere le altre pagine.",
      "I nomi e le posizioni cambiano un po' da un telefono all'altro. Se non lo trovi, chiedi a un parente di guardare con te."],
    diverso: [
      "Va bene, non hai rotto niente.",
      "Se è partita una chiamata che non volevi, tocca il pulsante rosso.",
      "Torna alla schermata principale e riprova dal primo passo."]
  },
  notaRispondi: "Se non succede niente, trascina il cerchio verde, oppure fai scorrere il dito verso l'alto.",
  controllo: {
    domanda: "Apri «Telefono» sul tuo telefono e guarda. Di che colore è il pulsante che fa partire una chiamata?",
    risposte: ["Rosso", "Verde", "Giallo"],
    giusta: 1,
    spiega: "Di solito verde fa partire o accetta la chiamata, rosso la chiude."
  }
};
