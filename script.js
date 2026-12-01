/* ==========================================================
   AVVENTO 2026 - Logica del calendario
   ----------------------------------------------------------
   PER PERSONALIZZARE IL SITO MODIFICA SOLO L'ARRAY "GIORNI":
   - image: percorso dell'immagine (es. "images/giorno-01.jpg")
   - text : testo mostrato sul retro della card
            (usa \n per andare a capo, \n\n per un paragrafo nuovo)
   Il resto del file non va toccato.
   ========================================================== */

"use strict";

/* ---------- 1. CONTENUTI (24 giorni) ---------- */
const GIORNI = [
  {
    day: 1,
    image: "images/giorno-01.jpg",
    text: "Mancavano meno di 48 ore alla mezzanotte del 25 dicembre e Babbo Natale stava spostando una pila di regali, quando un sonoro scricchiolio fece immobilizzare gli elfi che lo stavano aiutando. «Cosa succede?» chiese uno. «È un terremoto?» domandò un altro. «No, sta crollando il tetto, scappiamo!» «Ma cosa dici, siamo all’aperto.» «Allora sta crollando il cielo! Aiuto!»\nBabbo Natale sorrise ascoltando quelle buffe sciocchezze, ma intanto non riuscì a trattenere una smorfia di dolore. Poi, alzando la voce per farsi sentire da tutti, esclamò: «Non sta crollando nulla, miei piccoli amici. Temo si tratti della mia schiena».",
  },
  {
    day: 2,
    image: "images/giorno-02.jpg",
    text: "«La tua schiena?» gli fece eco Pimpy, un piccolo elfo con il cappello che gli scivolava sempre sulle orecchie. «Proprio così», rispose Babbo Natale sconsolato. «Il mio fisico non è più quello di cinquecento anni fa. Sto invecchiando, e quest’anno è peggio del solito. Credo proprio che non ce la farò a guidare la slitta per la consegna dei regali.» «Cosa?!» esclamarono gli elfi tutti insieme. «Ma i regali vanno consegnati a tutti i costi. Cosa facciamo adesso?»\n«Quello che avrei dovuto fare già qualche anno fa. Dobbiamo cercare un sostituto.»",
  },
  {
    day: 3,
    image: "images/giorno-03.jpg",
    text: "Gli elfi erano increduli. Mai avrebbero pensato che Babbo Natale, un giorno, non sarebbe più stato in grado di consegnare i regali. Per loro era la normalità, come il sole che sorge al mattino, e davano per scontato che nulla sarebbe mai cambiato. «E come si trova un sostituto?» chiese Gnammy, un elfo goffo e grassottello, «non possiamo mica diramare un annuncio.»\nBabbo Natale sorrise e rispose: «e invece è proprio ciò che faremo.»",
  },
  {
    day: 4,
    image: "images/giorno-04.jpg",
    text: "«Un annuncio non va bene, signor Natale» disse Pimpy. «I bambini potrebbero leggerlo per errore e scoprire così che non sarai tu a portare loro i regali. Sarebbe una tragedia!»\n«Suvvia Pimpy», lo redarguì bonario Babbo Natale, «non dirmi che hai scordato cosa può fare la magia del Natale. Faremo in modo che l’annuncio sia visibile solo ai candidati più promettenti, nessun bambino lo scoprirà.»",
  },
  {
    day: 5,
    image: "images/giorno-05.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 5",
  },
  {
    day: 6,
    image: "images/giorno-06.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 6",
  },
  {
    day: 7,
    image: "images/giorno-07.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 7",
  },
  {
    day: 8,
    image: "images/giorno-08.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 8",
  },
  {
    day: 9,
    image: "images/giorno-09.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 9",
  },
  {
    day: 10,
    image: "images/giorno-10.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 10",
  },
  {
    day: 11,
    image: "images/giorno-11.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 11",
  },
  {
    day: 12,
    image: "images/giorno-12.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 12",
  },
  {
    day: 13,
    image: "images/giorno-13.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 13",
  },
  {
    day: 14,
    image: "images/giorno-14.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 14",
  },
  {
    day: 15,
    image: "images/giorno-15.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 15",
  },
  {
    day: 16,
    image: "images/giorno-16.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 16",
  },
  {
    day: 17,
    image: "images/giorno-17.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 17",
  },
  {
    day: 18,
    image: "images/giorno-18.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 18",
  },
  {
    day: 19,
    image: "images/giorno-19.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 19",
  },
  {
    day: 20,
    image: "images/giorno-20.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 20",
  },
  {
    day: 21,
    image: "images/giorno-21.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 21",
  },
  {
    day: 22,
    image: "images/giorno-22.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 22",
  },
  {
    day: 23,
    image: "images/giorno-23.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 23",
  },
  {
    day: 24,
    image: "images/giorno-24.jpg",
    text: "INSERISCI QUI IL TESTO DEL GIORNO 24",
  },
];

/* ---------- 2. IMPOSTAZIONI ---------- */
const FUSO_ORARIO = "Europe/Rome"; // la data si calcola sempre in ora italiana
const ANNO_AVVENTO = 2026;
const MESE_AVVENTO = 12; // dicembre
const ULTIMO_GIORNO = 24;

/* Per fare prove: scrivi una data tra le virgolette, es. "2026-12-10".
   Lascia null per usare la data reale. In alternativa, aggiungi
   all'indirizzo ?data=2026-12-10 (vedi la guida). */
const DATA_SIMULATA = null;

/* ---------- 3. CALCOLO DELLA DATA ---------- */

/* Restituisce { anno, mese, giorno } nel fuso Europe/Rome. */
function ottieniDataItaliana(data) {
  const parti = new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO_ORARIO,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(data);
  const valore = (tipo) => Number(parti.find((p) => p.type === tipo).value);
  return { anno: valore("year"), mese: valore("month"), giorno: valore("day") };
}

/* Legge una data di prova ("AAAA-MM-GG"), se presente. */
function leggiDataSimulata() {
  const testo =
    DATA_SIMULATA || new URLSearchParams(window.location.search).get("data");
  const trovato = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(testo || "");
  if (!trovato) return null;
  return {
    anno: Number(trovato[1]),
    mese: Number(trovato[2]),
    giorno: Number(trovato[3]),
  };
}

function ottieniDataCorrente() {
  return leggiDataSimulata() || ottieniDataItaliana(new Date());
}

/* Quante caselle sono sbloccate (da 0 a 24). Si controllano anno, mese e giorno. */
function calcolaGiorniSbloccati({ anno, mese, giorno }) {
  if (anno < ANNO_AVVENTO) return 0; // anni precedenti
  if (anno > ANNO_AVVENTO) return ULTIMO_GIORNO; // anni successivi: tutto aperto
  if (mese < MESE_AVVENTO) return 0; // prima di dicembre
  return Math.min(giorno, ULTIMO_GIORNO); // dicembre (dopo il 24: tutte)
}

/* ---------- 4. GRIGLIA ---------- */
const griglia = document.getElementById("griglia");
const caselle = [];

function creaGriglia() {
  GIORNI.forEach((voce) => {
    const elemento = document.createElement("li");
    const bottone = document.createElement("button");
    bottone.type = "button";
    bottone.className = "casella";
    bottone.textContent = voce.day;
    bottone.addEventListener("click", () => apriCard(voce.day));
    elemento.appendChild(bottone);
    griglia.appendChild(elemento);
    caselle.push(bottone);
  });
}

/* Aggiorna lo stato (sbloccata / bloccata) di ogni casella. */
function aggiornaCaselle() {
  const sbloccate = calcolaGiorniSbloccati(ottieniDataCorrente());
  caselle.forEach((bottone, indice) => {
    const giorno = indice + 1;
    const aperta = giorno <= sbloccate;
    bottone.disabled = !aperta;
    bottone.classList.toggle("oggi", aperta && giorno === sbloccate);
    bottone.setAttribute(
      "aria-label",
      aperta
        ? `Giorno ${giorno}: apri la sorpresa`
        : `Giorno ${giorno}: non ancora disponibile`,
    );
  });
}

/* ---------- 5. CARD ---------- */
const contenuto = document.getElementById("contenuto-principale");
const sovrapposizione = document.getElementById("sovrapposizione");
const carta = document.getElementById("carta");
const fronte = document.getElementById("fronte");
const retro = document.getElementById("retro");
const immagine = document.getElementById("carta-immagine");
const numero = document.getElementById("carta-numero");
const titolo = document.getElementById("carta-titolo");
const testo = document.getElementById("carta-testo");
const bottoneChiudi = document.getElementById("chiudi");
const bottoneGira = document.getElementById("gira");

let cardAperta = false;
let elementoPrecedente = null;

function apriCard(giorno) {
  const voce = GIORNI.find((v) => v.day === giorno);
  // Controllo di sicurezza: non si apre mai un giorno non ancora sbloccato
  if (!voce || giorno > calcolaGiorniSbloccati(ottieniDataCorrente())) return;

  elementoPrecedente = document.activeElement;

  fronte.classList.remove("senza-immagine");
  immagine.onerror = () => fronte.classList.add("senza-immagine");
  immagine.alt = `Immagine del giorno ${voce.day}`;
  immagine.src = voce.image;
  numero.textContent = voce.day;
  titolo.textContent = `${voce.day} Dicembre`;
  testo.textContent = voce.text;

  mostraFaccia(true);
  carta.style.transitionDuration = "0s"; // nessuna animazione alla riapertura
  sovrapposizione.hidden = false;
  void carta.offsetWidth;
  carta.style.transitionDuration = "";

  contenuto.inert = true; // blocca le caselle sottostanti
  document.body.classList.add("blocca-scroll");
  cardAperta = true;
  bottoneGira.focus();
}

function chiudiCard() {
  if (!cardAperta) return;
  sovrapposizione.hidden = true;
  contenuto.inert = false;
  document.body.classList.remove("blocca-scroll");
  cardAperta = false;
  if (elementoPrecedente) elementoPrecedente.focus();
}

/* Mostra il retro (true) o il fronte (false). */
function mostraFaccia(retroVisibile) {
  carta.classList.toggle("girata", retroVisibile);
  fronte.setAttribute("aria-hidden", String(retroVisibile));
  retro.setAttribute("aria-hidden", String(!retroVisibile));
  bottoneGira.textContent = retroVisibile
    ? "Mostra l'immagine"
    : "Mostra il testo";
}

function giraCard() {
  mostraFaccia(!carta.classList.contains("girata"));
}

/* ---------- 6. EVENTI ---------- */
carta.addEventListener("click", giraCard);
bottoneGira.addEventListener("click", giraCard);
bottoneChiudi.addEventListener("click", chiudiCard);

// Clic sullo sfondo scuro fuori dalla card = chiusura
sovrapposizione.addEventListener("click", (evento) => {
  if (evento.target === sovrapposizione) chiudiCard();
});

document.addEventListener("keydown", (evento) => {
  if (!cardAperta) return;
  if (evento.key === "Escape") {
    chiudiCard();
  } else if (evento.key === "Tab") {
    // Il focus resta dentro la card (solo due controlli: Chiudi e Gira)
    const controlli = [bottoneChiudi, bottoneGira];
    const indice = controlli.indexOf(document.activeElement);
    const prossimo = evento.shiftKey
      ? indice <= 0
        ? controlli.length - 1
        : indice - 1
      : indice === controlli.length - 1
        ? 0
        : indice + 1;
    evento.preventDefault();
    controlli[prossimo].focus();
  }
});

/* ---------- 7. AVVIO ---------- */
creaGriglia();
aggiornaCaselle();
// Aggiorna le caselle se la pagina resta aperta oltre la mezzanotte
setInterval(aggiornaCaselle, 60000);
document.addEventListener("visibilitychange", aggiornaCaselle);
