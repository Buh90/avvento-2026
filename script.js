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
    text: "Pimpy ancora non era sicuro che quel piano potesse funzionare, ma il capo era Babbo Natale e lui lo avrebbe ascoltato. Si fidava ciecamente di lui e lo avrebbe aiutato, così come tutti i suoi compagni. Tutti insieme si misero quindi a scrivere l’annuncio. Ognuno proponeva una frase da inserire, una virgola da spostare, una parola da correggere. Babbo Natale scriveva, cancellava e modificava. Alla fine, quando tutti furono soddisfatti, rilessero l’annuncio un’ultima volta.",
  },
  {
    day: 6,
    image: "images/giorno-06.jpg",
    text: "Sostituto di Babbo Natale cercasi. Il candidato dovrà presentarsi il giorno 24 dicembre 2026 alle ore 12,00 in punto presso l’abitazione del sig. Natale, in Via dei Fiocchi 0, Lapponia, Polo Nord. Verranno esaminati tutti i candidati senza preferenze di genere, specie e provenienza. È requisito indispensabile l’amore per il Natale e per i bambini, mentre sono considerate un plus esperienze precedenti nel settore della grande distribuzione. La retribuzione, consistente in sacchi di dolciumi, sarà commisurata alla dimensione e alla golosità del candidato.",
  },
  {
    day: 7,
    image: "images/giorno-07.jpg",
    text: "«Mi sembra perfetto!» esclamò Babbo Natale. «Non resta che pubblicarlo.» «Quali canali vuoi utilizzare?» domandò Chippy, un elfo dall’aria intelligente e grossi occhiali rotondi. «Tutti quanti, ovvio.» rispose Babbo Natale. «Radio Polo, TV Nord, La Gazzetta del Ghiacciaio, Chefreed, Slittedin. Voglio la massima diffusione possibile». Chippy si mise sull’attenti ed esclamò: «Procedo subito, signor Natale!» E così fece. Pochi minuti dopo l’annuncio già viaggiava veloce in tutto il Polo Nord.",
  },
  {
    day: 8,
    image: "images/giorno-08.jpg",
    text: "Il giorno dopo, già di prima mattina, una lunga fila di aspiranti Babbi Natale si snodava sul vialetto di casa Natale. Tutti fremevano, attendendo impazienti il loro turno per essere valutati. Alle 12,00, come indicato dall’annuncio che era stato diffuso, le selezioni ebbero ufficialmente inizio. Babbo Natale, seduto a un tavolo con alcuni degli elfi più anziani e saggi accanto a lui, esclamò a gran voce: «Si faccia avanti il primo candidato!», e la fila cominciò a muoversi.",
  },
  {
    day: 9,
    image: "images/giorno-09.jpg",
    text: "La prima a presentarsi fu una civetta delle nevi. Aveva esperienza nella consegna di piccoli pacchi e un’autonomia di volo di più di 12 ore. Inoltre era un animale notturno e non avrebbe avuto problemi a stare sveglia tutta la notte. Babbo Natale e i suoi elfi non credevano a tanta fortuna: avevano trovato una sostituta perfetta al primo colloquio! «Prego, signora Civetta, mi segua», disse Babbo Natale. «Le mostrerò subito la slitta e il sacco dei regali.»",
  },
  {
    day: 10,
    image: "images/giorno-10.jpg",
    text: "Quando la civetta vide il sacco pieno di doni, si bloccò di colpo. «Io dovrei trasportare quel sacco enorme giù per i camini?» chiese. «Ehm… In effetti sì» rispose Babbo Natale, rendendosi conto solo in quel momento di quanto piccola fosse la civetta. «Oh, ma non ce la farò mai. Le mie ali non sono abbastanza forti. Mi dispiace, ma devo rifiutare l’incarico.» sospirò triste la civetta. «Oh, capisco», disse Babbo Natale. «La ringrazio comunque per il tempo che ci ha dedicato.» Poi, mentre la civetta si allontanava, gridò: «Avanti il prossimo!»",
  },
  {
    day: 11,
    image: "images/giorno-11.jpg",
    text: "Si fece avanti un giovane alce. Aveva un’aria altezzosa, ma era muscoloso, con splendide corna e un mantello lucente che denotavano una forma fisica invidiabile. «Lei di certo non faticherà a sollevare il sacco dei regali!» esclamò Babbo Natale. «Sono sicuro di no», replicò l’alce con malcelata tracotanza. «Venga, le mostro la slitta.» si offrì un elfo. Ma quando l’alce vide le renne si indignò. «E io dovrei farmi scorrazzare in cielo da queste alci venute male? Nossignore!» E lasciando tutti a bocca aperta se ne andò senza voltarsi indietro.",
  },
  {
    day: 12,
    image: "images/giorno-12.jpg",
    text: "Il candidato successivo era un grosso tricheco dall’aspetto impacciato e goffo. Leggendo il suo curriculum Babbo Natale disse: «Vedo che lei ha lavorato per moltissime aziende di spedizioni, bene. Ma come mai tutti i contratti sono durati pochi giorni?» Il tricheco arrossì di colpo e guardando per terra rispose: «be’, ecco… è che ogni volta che mi giro buco i pacchi con i miei dentoni e perdo tutto il contenuto.» Babbo Natale represse un gemito di preoccupazione e con tutto il tatto di cui era capace replicò: «Ora stiamo valutando altri candidati, le faremo sapere la nostra decisione.» Il tricheco ringraziò e caracollò via.",
  },
  {
    day: 13,
    image: "images/giorno-13.jpg",
    text: "Mentre Babbo Natale tirava una riga sul nome del tricheco, il sole scomparve gettando un’ombra scura sul tavolo. «Strano», mugugnò Babbo Natale. «Fino a un attimo fa in cielo non c’era nemmeno una nuvola!» Un elfo avvicinò la testa all’orecchio di Babbo Natale e bisbigliò: «Non credo si tratti di una nuvola, signor Natale.»\nBabbo Natale alzò allora lo sguardo dal foglio e si trovò a fissare la balena più grossa che avesse mai visto. «Salve!» esclamò allegramente la balena. «Sono qui per il colloquio!»",
  },
  {
    day: 14,
    image: "images/giorno-14.jpg",
    text: "La balena sembrava un’ottima candidata e rispose in modo preciso e soddisfacente a tutte le domande. Alla fine del colloquio Babbo Natale proclamò felice: «Signora Balena, sono lieto di annunciarle che il posto è suo. Questa notte potrà portare i regali nelle case di tutti i bimbi del mondo!» La balena impallidì. «Case?» domandò. «Ma sono troppo grossa! Non riuscirei mai a passare nei camini. Io consegno pacchi solo agli operai delle fabbriche, entrando dalle ciminiere!» Babbo Natale squadrò nuovamente la balena e si arrese all’evidenza, quindi la ringraziò tristemente e chiamò un altro candidato.",
  },
  {
    day: 15,
    image: "images/giorno-15.jpg",
    text: "Si presentò un fiero lupo grigio cenere, con gli occhi vivi e intelligenti. Quando sorrise, gli elfi, spaventati dal luccichio di tutti quei denti appuntiti, si ritrassero spaventati. «Oh, mi dispiace», disse il lupo, affrettandosi a chiudere la bocca. «Ma non dovete temere, sono vegetariano!» Gli elfi, ora più tranquilli, si scusarono per la loro reazione e il colloquio cominciò. Quando tutti furono soddisfatti dalle credenziali del lupo, Babbo Natale lo accompagnò a vedere la slitta. «Allora, che ne pensa, signor Lupo?» chiese Babbo Natale mostrando il sacco pieno di regali.",
  },
  {
    day: 16,
    image: "images/giorno-16.jpg",
    text: "«Signor Lupo?» ripetè Babbo Natale, non ottenendo risposta. Ma il lupo sembrava perso in un altro mondo e un sottile filo di bava cominciò a colargli dalle labbra dischiuse. A quel punto Babbo Natale alzò la voce e schioccando le dita gridò: «Insomma, signor Lupo, cosa le prende?». Lui sembrò destarsi da un sogno ad occhi aperti e rispose: «Mi spiace molto, signor Natale, ma vede… sono vegetariano solo da sei ore e queste renne sembrano così succulente! Potessi… giusto un assaggino… Ma no, che dico? Forse è meglio se rinunciò al lavoro.» Babbo Natale si apprestò a dichiararsi d’accordo e tirando un sospiro di sollievo lo guardò allontanarsi.",
  },
  {
    day: 17,
    image: "images/giorno-17.jpg",
    text: "Si presentò un pinguino dall’aria spaventata. Sembrava avere paura anche della propria ombra e a tutte le domande che Babbo Natale gli fece, rispose balbettando e tremolando. Disse tuttavia di essere in grado di compiere lunghi viaggi senza stancarsi e Babbo Natale decise di dargli una possibilità. Accompagnandolo verso la stalla dichiarò con orgoglio: «Quella è la mia slitta volante. Non è una meraviglia?» «Volante?» fece eco il pinguino. «Ma io soffro terribilmente di vertigini!». Babbo Natale non riuscì a trattenersi: «Ma lei è un uccello!» «Sì, signor Natale, ma ha mai visto un pinguino volare? Noi abbiamo paura dell’altezza. Mi dispiace…» E con gli occhi bassi per l’imbarazzo se ne andò.",
  },
  {
    day: 18,
    image: "images/giorno-18.jpg",
    text: "La candidata successiva era una splendida volpe artica dal pelo così candido che al confronto perfino la neve sembrava grigia. La sua coda era soffice e voluminosa e tutti gli elfi si incantarono a guardarla. La volpe se ne accorse e accennò un sorriso che non riusciva a nascondere del tutto una traccia di vanità. L’effetto di quel sorriso fu contrario a quello del lupo e gli elfi si sporsero in avanti per potersi avvicinare anche solo di qualche centimetro, rapiti da quell’incredibile bellezza. A quel punto Babbo Natale si schiarì rumorosamente la gola e rivolgendosi ai suoi aiutanti disse: «Non scordatevi perché siamo qui!»",
  },
  {
    day: 19,
    image: "images/giorno-19.jpg",
    text: "Gli elfi ritrovarono subito la loro compostezza e cominciarono a fare domande mirate alla volpe, che rispondeva facendo ondeggiare la folta coda. Tutto procedeva a meraviglia, fino a quando la volpe scoprì che avrebbe dovuto entrare nelle case dei bambini passando per il camino. «È uno scherzo, spero?» esclamò, senza più l’ombra di un sorriso. «Qualcosa non va, signora Volpe?» domandò Babbo Natale. «Come osate chiedermi di entrare in un camino? Il mio magnifico pelo si sporcherebbe tutto di fuliggine! Che affronto!» E puntando il naso in alto per lo sdegno si allontanò fino a mimetizzarsi nella neve.",
  },
  {
    day: 20,
    image: "images/giorno-20.jpg",
    text: "In fila restava un ultimo candidato, un maestoso orso bianco. Ormai demoralizzati, Babbo Natale e gli elfi cominciarono con le domande, premurandosi di verificare che l’orso non avesse gli stessi impedimenti di chi lo aveva preceduto. «Ce la fa a sollevare il sacco?» gli chiesero. «Certo, sono molto forte». «Sa che il sacco deve rimanere integro fino all’ultima casa?» «Nessun problema, sono anche attento sul lavoro.» «Prova per caso il desiderio di mangiare le nostre renne?» «Non lo farei mai, io amo il pesce!» E così via. Ogni risposta dell’orso dava una speranza in più a Babbo Natale. Forse non tutto era perduto!",
  },
  {
    day: 21,
    image: "images/giorno-21.jpg",
    text: "Quando l’orso rispose all’ultima domanda dicendo che non gli importava di sporcarsi il pelo, Babbo Natale esultò e gli strinse la zampa, dicendo: «Complimenti, lei è assunto!» «Grazie signor Natale,» rispose l’orso, «non vi deluderò.» A quel punto Babbo Natale gli disse di ripresentarsi a mezzanotte in punto per la partenza. «Stasera?» chiese l’orso. «Be’, certo, i regali vanno consegnati la notte di Natale.» risposero gli elfi. «Oh, capisco… Niente da fare allora. Passo le vacanze natalizie alle Maldive da mio cugino Bruno. Anzi, ora devo proprio scappare, o rischio di perdere l’iceberg.» E così dicendo li piantò in asso.",
  },
  {
    day: 22,
    image: "images/giorno-22.jpg",
    text: "Con la rinuncia dell’ultimo candidato ogni speranza morì. Babbo Natale e i sui elfi non erano riusciti a trovare un sostituto e quell’anno consegnare i regali sarebbe stato impossibile. Tutti erano sconsolati e senza idee, rassegnati al fatto che per la prima volta nella storia i bambini non avrebbero ricevuto i loro regali. Tutti tranne Pimpy, che arrossendo di timidezza e tirando la manica di Babbo Natale gli sussurrò all'orecchio le stesse parole che si era sentito rivolgere il giorno prima: «Non dirmi che hai scordato cosa può fare la magia del Natale.»",
  },
  {
    day: 23,
    image: "images/giorno-23.jpg",
    text: "«Che intendi?» chiese Babbo Natale, immaginando però dove volesse andare a parare Pimpy. Il piccolo elfo rispose: «L’amore per i bimbi e la magia del Natale non sono forse le migliori medicine? Io credo che possano rimettere in sesto la tua schiena.»\n«Per tutti i fiocchi di neve, hai ragione!» esclamò Babbo Natale. «Come ho fatto a non pensarci io? Presto Pimpy, corri in dispensa e prendi la magia del Natale più potente che abbiamo! E per quanto riguarda l’amore per i bambini… be’, di quello ne ho già un’infinità.»",
  },
  {
    day: 24,
    image: "images/giorno-24.jpg",
    text: "La magia del Natale ebbe un effetto immediato sulla povera schiena di Babbo Natale, che rinvigorito partì subito per il suo viaggio intorno al mondo. Nonostante le preoccupazioni iniziali, i regali furono così consegnati in tempo, Pimpy ricevette una menzione d’onore per la sua idea e tutto fu perfetto come sempre. Perché in fondo lo sappiamo tutti: si possono cercare sostituti per secoli, in ogni angolo dell’universo e con ogni mezzo a disposizione, ma di Babbo Natale, alla fine, ne esiste soltanto uno.",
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
