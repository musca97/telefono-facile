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
  ]
};
