 const questions = [
  {
    question: "Imaginea alăturată reprezintă:",
    image: "imagini/01.jpg",
    formula: "",
    answers: [
      "implică un curent invers prin diodă",
      "reprezintă timpul în care dioda intră în conducție",
      "reprezintă trecerea din starea în blocare în starea de saturație",
      "reprezintă trecerea din starea în conducție în starea de blocare"
    ],
    correct: [0, 3],
    explanation: ""
  },

  {
    question: "Imaginea alăturată reprezintă:",
    image: "imagini/02.jpg",
    formula: "",
    answers: [
      "Caracteristica unei diode ce funcționează de regulă în cadranul 1 și menține la bornele sale o tensiune constantă indiferent de variațiile curentului prin aceasta",
      "Caracteristica unei diode ce funcționează de regulă în cadranul 3 și menține la bornele sale o tensiune constantă indiferent de variațiile curentului prin aceasta",
      "Caracteristica unui tranzistor ce funcționează de regulă în cadranul 3 și menține un curent stabilizat indiferent de variațiile tensiunii de la bornele acestuia"
    ],
    correct: 1,
    explanation: ""
  },

  {
    question: "Schema prezentată reprezintă:",
    image: "imagini/03.jpg",
    formula: "",
    answers: [
      "Schema generalizată a unui sistem de control în buclă deschisă",
      "Un circuit de comandă în care circuitul regulator permite alimentarea cu energie a elementului de execuție",
      "Schema generalizată a unui sistem de control în buclă închisă"
    ],
    correct: 2,
    explanation: ""
  },
  {
    question: "În figura alăturată este reprezentat:",
    image: "imagini/04.jpg",
    formula: "",
    answers: [
      "procesul de blocare la tranzistorul bipolar cu grilă izolată",
      "procesul de comutație inversă la tranzistorul bipolar",
      "procesul de comutație inversă la tranzistorul IGBT",
      "nici una dintre variante"
    ],
    correct: 2,
    explanation: ""
  },

  {
    question: "Completați formele de undă și determinați valoarea maximă a curentului I1:",
    image: "imagini/05.jpg",
    formula: "",
    answers: [
      "IOUT este dreptunghiular și sincron cu semnalul de comandă, UCE este complementar, UGE este dreptunghiular; I1max = 10 A",
      "IOUT este sinusoidal, UCE este constant, UGE este zero; I1max = 9 A",
      "IOUT este triunghiular, UCE este variabil continuu, UGE este constant; I1max = 20 A",
      "IOUT este nul, UCE este 20 V, UGE este zero; I1max = 0 A"
    ],
    correct: 0,
    explanation: ""
  },

  {
    question: "În figura alăturată este reprezentată:",
    image: "imagini/06.jpg",
    formula: "",
    answers: [
      "caracteristica statică de intrare a tiristorului",
      "caracteristica statică de ieșire a tiristorului",
      "caracteristica statică a diodei",
      "simbolurile acceptate pentru dispozitivul electronic numit tiristor"
    ],
    correct: 1,
    explanation: ""
  },
  {
    question: "Imaginea reprezintă:",
    image: "imagini/07.jpg",
    formula: "",
    answers: [
      "Simbolul tranzistorului bipolar și structura internă a acestuia",
      "Simbolul tranzistorului bipolar cu comandă prin câmp și structura internă a acestuia",
      "Caracteristicile tranzistorului IGBT",
      "Simbolul tranzistorului MOSFET și structura internă a acestuia"
    ],
    correct: 3,
    explanation: ""
  },

  {
    question: "Tranzistorul bipolar în conexiune colector comun:",
    image: "imagini/08.jpg",
    formula: "",
    answers: [
      "defazează tensiunea de la intrare față de tensiunea de la ieșire",
      "tensiunea de la intrare este în fază cu tensiunea de la sursa de alimentare",
      "este un amplificator de curent",
      "obține o amplificare unitară"
    ],
    correct: [2, 3],
    explanation: ""
  },

  {
    question: "Diodele redresoare:",
    image: "imagini/09.jpg",
    formula: "",
    answers: [
      "sunt utilizate pentru funcționare în comutație la frecvență redusă",
      "funcționează ca dispozitive de stabilizare a tensiunii",
      "sunt utilizate în circuite de transformare a tensiunii alternative în tensiune continuă",
      "sunt utilizate în circuite de transformare a tensiunii alternative în tensiune alternativă"
    ],
    correct: [0, 2],
    explanation: ""
  },

  {
    question: "Care sunt limitele tensiunii de la ieșire în cazul unui circuit electronic echipat cu amplificator operațional?",
    image: "imagini/10.jpg",
    formula: "",
    answers: [
      "valorile tensiunii semnalului de ieșire",
      "valorile tensiunii semnalului de intrare",
      "valorile tensiunii de alimentare a amplificatorului",
      "factorul de amplificare"
    ],
    correct: 2,
    explanation: ""
  },

  {
    question: "Care dintre schemele următoare reprezintă redresoare monofazate în punte?",
    image: "imagini/11.jpg",
    formula: "",
    answers: [
      "A și C",
      "B și C",
      "C și D",
      "B și D"
    ],
    correct: 2,
    explanation: ""
  },
 {
    question: "Imaginea reprezintă:",
    image: "imagini/12.jpg",
    formula: "",
    answers: [
      "are în componență circuit fundamental inversor cu amplificator operațional",
      "reprezintă ca funcție generală un circuit de scădere a două mărimi electrice",
      "are în componență circuit fundamental neinversor cu amplificator operațional",
      "are în componență circuit fundamental sumator inversor cu amplificator operațional"
    ],
    correct: [0, 1],
    explanation: ""
  },

  {
    question: "Comutația inversă a tranzistorului IGBT este caracterizată prin:",
    image: "imagini/13.jpg",
    formula: "",
    answers: [
      "puterea transferată circuitului în care se află tranzistorul",
      "puterea disipată pe tranzistor pe durata comutației",
      "timpul în care tranzistorul intră în conducție",
      "timpul în care tranzistorul este comandat"
    ],
    correct: 1,
    explanation: ""
  },

  {
    question: "Polarizarea corectă a tranzistorului din imagine reprezintă:",
    image: "imagini/14.jpg",
    formula: "",
    answers: [
      "Polarizarea directă în care potențialul negativ al sursei de alimentare este la drenă și potențialul pozitiv este la sursă",
      "Polarizarea directă în care potențialul pozitiv al sursei de alimentare este la drenă și potențialul negativ este la sursă",
      "Conectarea sursei de alimentare la tranzistor în așa fel încât funcționarea să se realizeze în cadranul 3",
      "Polarizarea inversă în care potențialul negativ al sursei de alimentare este la drenă și potențialul pozitiv este la sursă"
    ],
    correct: 1,
    explanation: ""
  },

  {
    question: "Imaginea reprezintă:",
    image: "imagini/15.jpg",
    formula: "",
    answers: [
      "echivalența între un tranzistor bipolar NPN și reprezentarea nodului de funcționare",
      "echivalența între un tranzistor bipolar PNP și reprezentarea prin diode",
      "echivalența între un tranzistor bipolar PNP și reprezentarea nodului de funcționare",
      "echivalența între un tranzistor bipolar NPN și reprezentarea prin diode"
    ],
    correct: 1,
    explanation: ""
  },

  {
    question: "Măsurând curentul în colector și tensiunea colector-emitor, se observă că un tranzistor bipolar are punctul static de funcționare în A. Atunci acesta:",
    image: "imagini/16.jpg",
    formula: "",
    answers: [
      "este în conducție",
      "nici una dintre variante",
      "este saturat",
      "este în zona activă",
      "este blocat"
    ],
    correct: 0,
    explanation: ""
  },

  {
    question: "Imaginea reprezintă:",
    image: "imagini/17.jpg",
    formula: "",
    answers: [
      "amplifică doar semnale pozitive",
      "amplifică semnale pozitive și negative",
      "reprezintă structura internă a amplificatorului",
      "reprezintă structura internă a amplificatorului operațional",
      "amplifică doar semnale negative"
    ],
    correct: [1, 3],
    explanation: ""
  },

  {
    question: "Schema prezentată reprezintă:",
    image: "imagini/18.jpg",
    formula: "",
    answers: [
      "principiul de realizare a unui regulator PID",
      "principiul de realizare a unui regulator cu proporționalitate și integrare",
      "principiul de realizare a unui regulator PI",
      "principiul de realizare a unui regulator cu proporționalitate și derivare"
    ],
    correct: 2,
    explanation: ""
  },
  {
    question: "Să se calculeze valoarea rezistorului R care limitează curentul prin dioda LED:",
    image: "imagini/19.jpg",
    formula: `
      <i>U</i><sub>R</sub> = <i>V</i><sub>cc</sub> − <i>U</i><sub>F</sub><br>
      <i>U</i><sub>R</sub> = 9 − 4 = 5&nbsp;V<br>
      <i>R</i> = <i>U</i><sub>R</sub> / <i>I</i><sub>F</sub><br>
      <i>R</i> = 5 / 0.5 = 10&nbsp;Ω
    `,
    answers: [
      "R = 13 kΩ",
      "Circuitul nu funcționează, LED invers polarizat",
      "Nu este necesar rezistorul pentru limitarea curentului prin LED",
      "R = 10 Ω"
    ],
    correct: 3
  },

  // =========================
  // 20 – Caracteristica BJT
  // =========================
  {
    question: "Măsurând curentul prin colector și tensiunea colector-emitor, se poate spune că:",
    image: "imagini/20.jpg",
    formula: "",
    answers: [
      "punctele statice de funcționare A și C se află în zona de funcționare în comutație",
      "punctele statice de funcționare A și B se află în zona de funcționare în regim de amplificare",
      "punctele statice de funcționare A și C se află în zona de funcționare în regim de amplificare",
      "punctele statice de funcționare B și C se află în zona de funcționare în regim de comutație"
    ],
    correct: 0
  },

  // =========================
  // 21 – Tiristor
  // =========================
  {
    question: "În figura alăturată:",
    image: "imagini/21.jpg",
    formula: "",
    answers: [
      "este caracteristica statică de ieșire a tiristorului",
      "sunt reprezentate simbolurile acceptate pentru dispozitivul electronic numit tiristor",
      "este caracteristica statică de intrare a tiristorului"
    ],
    correct: [0, 1]
  },

  // =========================
  // 22 – MOSFET saturat (forme de undă)
  // =========================
  {
    question: "Când tranzistorul este saturat, tensiunea drenă–sursă este:",
    image: "imagini/22.jpg",
    formula: `
      <i>U</i><sub>DS</sub> ≈ 0<br>
      Tranzistorul este ON → cădere minimă de tensiune
    `,
    answers: [
      "maximă",
      "aproape zero",
      "egală cu tensiunea de alimentare",
      "independentă de starea tranzistorului"
    ],
    correct: 1
  },

  // =========================
  // 23 – Rezistor bază BJT
  // =========================
  {
    question: "Calculați rezistorul RB pentru tranzistorul bipolar:",
    image: "imagini/23.jpg",
    formula: `
      β = I<sub>C</sub> / I<sub>B</sub><br>
      I<sub>B</sub> = 100&nbsp;mA / 100 = 1&nbsp;mA<br>
      U<sub>RB</sub> = V<sub>cc</sub> − U<sub>BE</sub> = 1.7 − 0.7 = 1&nbsp;V<br>
      R<sub>B</sub> = U<sub>RB</sub> / I<sub>B</sub> = 1 / 0.001 = 1&nbsp;kΩ
    `,
    answers: [
      "RB = 120 kΩ",
      "RB = 15 kΩ",
      "RB = 10 kΩ",
      "RB = 1 kΩ"
    ],
    correct: 3
  },

  // =========================
  // 24 – Redresor + filtru
  // =========================
  {
    question: "Modificarea formei tensiunii redresate se datorează:",
    image: "imagini/24.jpg",
    formula: "",
    answers: [
      "creșterii valorii condensatorului C sau scăderii rezistenței consumatorului",
      "modificării tensiunii de alimentare",
      "modificării tensiunii de la ieșire",
      "scăderii valorii condensatorului C și scăderii rezistenței consumatorului"
    ],
    correct: 0
  },

  // =========================
  // 25 – Condiții conducție NPN
  // =========================
  {
    question: "Care sunt condițiile pentru ca un tranzistor bipolar NPN (siliciu) să conducă?",
    image: "imagini/25.jpg",
    formula: `
      U<sub>BE</sub> &gt; 0.7&nbsp;V (siliciu)<br>
      Joncțiunea B–E polarizată direct<br>
      Joncțiunea C–B polarizată invers
    `,
    answers: [
      "U_BE ≤ 0.3 V",
      "Baza pozitivă față de emitor și colector pozitiv față de emitor",
      "U_BE ≥ 0.7 V",
      "Baza negativă față de emitor"
    ],
    correct: [1, 2]
  },
 {
    question: "Care sunt condițiile pentru ca un tranzistor bipolar NPN (germaniu) să conducă?",
    image: "imagini/25.jpg",
    formula: `
      U<sub>BE</sub> &gt; 0.7&nbsp;V (siliciu)<br>
      Joncțiunea B–E polarizată direct<br>
      Joncțiunea C–B polarizată invers
    `,
    answers: [
      "U_BE ≤ 0.3 V",
      "Baza pozitivă față de emitor și colector pozitiv față de emitor",
      "U_BE ≥ 0.7 V",
      "Baza negativă față de emitor"
    ],
    correct: [0, 1]
  },


  // =========================
  // 26 – Diode
  // =========================
  {
    question: "Din ce categorie de dispozitive electronice fac parte diodele?",
    image: "imagini/26.jpg",
    formula: "",
    answers: [
      "dispozitive electronice necomandate",
      "dispozitive electronice mixte",
      "dispozitive electronice comandate",
      "dispozitive electronice semicomandate"
    ],
    correct: 0
  },
{
  question: "Când tranzistorul este blocat, tensiunea UGS este:",
  image: "imagini/27.jpg",
  formula: `
    Tranzistor blocat ⇒ poarta nepolarizată<br>
    <i>U</i><sub>GS</sub> &lt; <i>U</i><sub>th</sub><br>
    De regulă <i>U</i><sub>GS</sub> = 0
  `,
  answers: [
    "maximă",
    "aproape zero",
    "egală cu tensiunea de alimentare",
    "independentă de starea tranzistorului"
  ],
  correct: 1
},

{
  question: "Având în vedere circuitul alăturat, se poate spune că:",
  image: "imagini/28.jpg",
  formula: `
    Amplificator în emitor comun<br>
    <i>A</i><sub>u</sub> = −β · R<sub>C</sub> / r<sub>BE</sub><br>
    Semnul minus indică defazaj de 180°
  `,
  answers: [
    "factorul de amplificare în tensiune este dependent de factorul de amplificare în curent",
    "tensiunea de ieșire este în fază cu tensiunea de intrare",
    "tensiunea de ieșire este aproximativ egală cu tensiunea de intrare"
  ],
  correct: 0
},

{
  question: "Care este dezavantajul redresorului monofazat dublă-alternanță în punte?",
  image: "imagini/29.jpg",
  formula: "",
  answers: [
    "are nevoie de transformator cu priză mediană",
    "randament scăzut datorat circulației curentului prin 2 diode pentru fiecare semialternanță",
    "tensiunea inversă pe diodă este de 3 ori mai mare",
    "este ideal, nu are nici un dezavantaj"
  ],
  correct: 1
},

{
  question: "Imaginea reprezintă:",
  image: "imagini/30.jpg",
  formula: "",
  answers: [
    "reprezentarea diodei și a caracteristicii active",
    "reprezentarea diodei și a caracteristicii ideale de funcționare în comutație",
    "reprezentarea diodei ca element comutator și a caracteristicii reale de funcționare în comutație",
    "reprezentarea diodei și a caracteristicii ideale de funcționare în cadranele I și III"
  ],
  correct: 2
},

{
  question: "Care este diferența fundamentală între tensiunea alternativă și cea continuă?",
  image: "imagini/31.jpg",
  formula: "",
  answers: [
    "tensiunea alternativă are frecvență iar cea continuă nu are",
    "tensiunea alternativă este bipolară iar cea continuă este unipolară",
    "tensiunea alternativă este sinusoidală iar cea continuă este o linie constantă"
  ],
  correct: 1
},

{
  question: "Când tranzistorul este saturat, tensiunea Uout este:",
  image: "imagini/32.jpg",
  formula: `
    Tranzistor saturat ⇒ <i>U</i><sub>DS</sub> ≈ 0<br>
    <i>U</i><sub>out</sub> ≈ <i>U</i><sub>alimentare</sub>
  `,
  answers: [
    "zero",
    "aproape egală cu tensiunea de alimentare",
    "maximă",
    "independentă de starea tranzistorului"
  ],
  correct: 1
},
{
  question: "În urma a două măsurători consecutive (I, II) se constată că la ieșirea redresorului forma tensiunii redresate s-a modificat. Modificarea observată de la starea I la starea II se datorează:",
  image: "imagini/33.jpg",
  formula: `
    Ondulația tensiunii redresate:<br>
    ΔU ≈ I<sub>cons</sub> / (f · C)<br>
    Creșterea lui C sau creșterea rezistenței R ⇒ ondulație mai mică
  `,
  answers: [
    "creșterii valorii condensatorului C sau scăderii rezistenței consumatorului",
    "modificării tensiunii de alimentare",
    "modificării tensiunii de la ieșire",
    "scăderii valorii condensatorului C și scăderii rezistenței consumatorului"
  ],
  correct: 0
},

{
  question: "Imaginea alăturată reprezintă:",
  image: "imagini/34.jpg",
  formula: "",
  answers: [
    "caracteristica unei diode ce funcționează de regulă în cadranul 3 și menține la bornele sale o tensiune constantă indiferent de variațiile curentului",
    "caracteristica unei diode ce funcționează de regulă în cadranul 1 și menține la bornele sale o tensiune constantă indiferent de variațiile curentului",
    "caracteristica unui tranzistor ce funcționează de regulă în cadranul 3 și menține un curent stabilizat indiferent de variațiile tensiunii"
  ],
  correct: 1
},

{
  question: "Când tranzistorul este blocat, tensiunea drenă–sursă este:",
  image: "imagini/35.jpg",
  formula: `
    Tranzistor blocat ⇒ I<sub>D</sub> = 0<br>
    <i>U</i><sub>DS</sub> ≈ <i>U</i><sub>alimentare</sub>
  `,
  answers: [
    "aproape zero",
    "maximă",
    "egală cu UGS",
    "independentă de starea tranzistorului"
  ],
  correct: 1
},

{
  question: "Circuitul alăturat reprezintă:",
  image: "imagini/36.jpg",
  formula: "",
  answers: [
    "reacție serie de tensiune",
    "reacție paralelă de curent",
    "reacție paralelă de tensiune",
    "reacție serie de curent"
  ],
  correct: 0
},

{
  question: "Care sunt condițiile ce trebuie îndeplinite pentru ca un tranzistor bipolar de tip NPN să lase să treacă curentul și cum vă dați seama dacă acesta este pe substrat semiconductor de germaniu?",
  image: "imagini/37.jpg",
  formula: `
    Pentru Si: <i>U</i><sub>BE</sub> ≈ 0,7V<br>
    Pentru Ge: <i>U</i><sub>BE</sub> ≈ 0,3V<br>
    Polarizare directă BE și polarizare inversă BC
  `,
  answers: [
    "valoarea tensiunii bază–emitor să fie UBE ≤ 0,3V",
    "UBE să prezinte polaritate + la bază și − la emitor, respectiv UCE să prezinte polaritate + la colector și − la emitor",
    "valoarea tensiunii bază–emitor să fie UBE ≥ 0,7V",
    "UBE să prezinte polaritate − la bază și + la emitor, respectiv UCE să prezinte polaritate − la colector și + la emitor"
  ],
  correct: [0, 1]
},

{
  question: "Când tranzistorul este saturat, tensiunea Uout este:",
  image: "imagini/38.jpg",
  formula: `
    Tranzistor saturat ⇒ <i>U</i><sub>DS</sub> ≈ 0<br>
    <i>U</i><sub>out</sub> ≈ <i>U</i><sub>alimentare</sub>
  `,
  answers: [
    "zero",
    "aproape egală cu tensiunea de alimentare",
    "maximă",
    "independentă de starea tranzistorului"
  ],
  correct: 1
},

{
  question: "Care este reprezentarea corectă a filtrului trece jos?",
  image: "imagini/39.jpg",
  formula: `
    Filtru trece jos RC:<br>
    R în serie, C la masă<br>
    f<sub>t</sub> = 1 / (2πRC)
  `,
  answers: [
    "A",
    "B",
    "C",
    "D"
  ],
  correct: 3
},

{
  question: "Care este diferența fundamentală între tensiunea alternativă și cea continuă?",
  image: "imagini/40.jpg",
  formula: "",
  answers: [
    "tensiunea alternativă are frecvență iar cea continuă nu are",
    "tensiunea alternativă este bipolară iar cea continuă este unipolară",
    "tensiunea alternativă este sinusoidală iar cea continuă este o linie constantă"
  ],
  correct: 1
},
{
  question: "Imaginea reprezintă:",
  image: "imagini/41.jpg",
  formula: "",
  answers: [
    "simbolul tranzistorului bipolar cu comandă în tensiune",
    "simbolul tranzistorului bipolar comandat în curent și schema echivalentă",
    "simbolul tranzistorului bipolar cu comandă în tensiune și schema echivalentă",
    "simbolul tranzistorului bipolar cu grilă izolată și schema echivalentă"
  ],
  correct: 1
},

{
  question: "Dioda este o componentă electronică:",
  image: "imagini/42.jpg",
  formula: "",
  answers: [
    "necomandată",
    "semi-comandată",
    "complet comandată",
    "nu este o componentă electronică"
  ],
  correct: 0
},

{
  question: "Când tranzistorul este blocat, tensiunea drenă–sursă este:",
  image: "imagini/43.jpg",
  formula: `
    Tranzistor blocat ⇒ I<sub>D</sub> = 0<br>
    <i>U</i><sub>DS</sub> ≈ <i>U</i><sub>alimentare</sub>
  `,
  answers: [
    "aproape zero",
    "maximă",
    "egală cu UGS",
    "independentă de starea tranzistorului"
  ],
  correct: 1
},

{
  question: "Să se calculeze valoarea rezistorului R care limitează curentul prin dioda LED la If = 500 mA, cunoscând UF = 4 V și Vcc = 9 V:",
  image: "imagini/44.jpg",
  formula: `
    <i>U</i><sub>R</sub> = <i>V</i><sub>cc</sub> − <i>U</i><sub>F</sub><br>
    R = <i>U</i><sub>R</sub> / <i>I</i><sub>F</sub> = (9 − 4) / 0,5 = 10 Ω
  `,
  answers: [
    "R = 13 kΩ",
    "circuitul nu funcționează, LED invers polarizat",
    "nu este necesar rezistorul R",
    "R = 10 Ω"
  ],
  correct: 3
},

{
  question: "Când tranzistorul este blocat, tensiunea UGS este:",
  image: "imagini/45.jpg",
  formula: `
    Tranzistor blocat ⇒ poarta nepolarizată<br>
    <i>U</i><sub>GS</sub> &lt; <i>U</i><sub>th</sub><br>
    De regulă <i>U</i><sub>GS</sub> = 0
  `,
  answers: [
    "maximă",
    "aproape zero",
    "egală cu tensiunea de alimentare",
    "independentă de starea tranzistorului"
  ],
  correct: 1
},

{
  question: "Despre comutația tranzistorului bipolar cu comandă prin câmp din imaginea alăturată putem afirma:",
  image: "imagini/46.jpg",
  formula: `
    P<sub>off</sub> = <i>U</i><sub>CE</sub> · <i>I</i><sub>C</sub><br>
    Reprezintă puterea disipată în timpul comutației
  `,
  answers: [
    "puterea Poff reprezintă puterea transferată circuitului",
    "puterea Poff reprezintă puterea disipată pe tranzistor pe durata comutației",
    "reprezintă comutația inversă",
    "este ilustrat timpul în care tranzistorul intră în conducție"
  ],
  correct: 1
},

{
  question: "Ce este o diodă stabilizatoare de tensiune?",
  image: "imagini/47.jpg",
  formula: "",
  answers: [
    "un tip de diodă ce funcționează de regulă în cadranul 1 și menține o tensiune constantă",
    "un tip de diodă ce funcționează de regulă în cadranul 3 și menține un curent stabilizat",
    "un tip de diodă ce funcționează de regulă în cadranul 3 și menține la bornele sale o tensiune constantă"
  ],
  correct: 2
},

{
  question: "Un tranzistor bipolar prezintă următoarele caracteristici statice principale:",
  image: "imagini/48.jpg",
  formula: "",
  answers: [
    "caracteristica statică IB = f(UBE) la UCE = const. – de intrare",
    "caracteristica statică IC = f(UCE) la IB = const. – de ieșire",
    "caracteristica statică IB = f(UCE) la UBE = const. – de intrare",
    "caracteristica statică IC = f(IE) la IB = const. – de ieșire"
  ],
  correct: [0, 1]
},

{
  question: "Care sunt limitele tensiunii de la ieșire în cazul unui circuit electronic echipat cu amplificator operațional?",
  image: "imagini/49.jpg",
  formula: "",
  answers: [
    "valorile tensiunii de alimentare a amplificatorului",
    "valorile tensiunii semnalului de intrare",
    "valorile tensiunii semnalului de ieșire",
    "factorul de amplificare"
  ],
  correct: 0
},

{
  question: "Imaginea alăturată reprezintă:",
  image: "imagini/50.jpg",
  formula: "",
  answers: [
    "caracteristica unei diode ce funcționează de regulă în cadranul 3 și menține la bornele sale o tensiune constantă",
    "caracteristica unei diode ce funcționează de regulă în cadranul 1 și menține la bornele sale o tensiune constantă",
    "caracteristica unui tranzistor ce funcționează de regulă în cadranul 3 și menține un curent stabilizat"
  ],
  correct: 0
},
{
  question: "Care este reprezentarea corectă a filtrului trece jos?",
  image: "imagini/51.jpg",
  formula: `
    Filtru RC trece-jos:<br>
    R în serie, C la masă<br>
    f<sub>t</sub> = 1 / (2πRC)
  `,
  answers: ["B", "A", "C", "D"],
  correct: 1
},

{
  question: "Dioda este o componentă electronică:",
  image: "imagini/52.jpg",
  formula: "",
  answers: [
    "necomandată",
    "nu este o componentă electronică",
    "semi-comandată",
    "complet comandată"
  ],
  correct: 0
},

{
  question: "Ce este o diodă stabilizatoare de tensiune?",
  image: "imagini/53.jpg",
  formula: "",
  answers: [
    "funcționează în cadranul 3 și menține un curent stabilizat",
    "funcționează în cadranul 3 și menține o tensiune constantă",
    "funcționează în cadranul 1 și menține o tensiune constantă"
  ],
  correct: 1
},

{
  question: "Circuitul alăturat prezintă:",
  image: "imagini/54.jpg",
  formula: "",
  answers: [
    "reacție serie de tensiune",
    "reacție paralelă de curent",
    "reacție paralelă de tensiune",
    "reacție serie de curent"
  ],
  correct: 0
},

{
  question: "Când tranzistorul este saturat, tensiunea drenă–sursă este:",
  image: "imagini/55.jpg",
  formula: "<i>U</i><sub>DS</sub> ≈ 0",
  answers: [
    "maximă",
    "aproape zero",
    "egală cu tensiunea de alimentare",
    "independentă de starea tranzistorului"
  ],
  correct: 1
},

{
  question: "Dioda este o componentă electronică:",
  image: "imagini/56.jpg",
  formula: "",
  answers: [
    "necomandată",
    "nu este o componentă electronică",
    "semi-comandată",
    "complet comandată"
  ],
  correct: 0
},

{
  question: "Ce este o diodă stabilizatoare de tensiune?",
  image: "imagini/57.jpg",
  formula: "",
  answers: [
    "menține un curent stabilizat",
    "menține o tensiune constantă în cadranul 3",
    "menține o tensiune constantă în cadranul 1"
  ],
  correct: 1
},

{
  question: "Care este diferența fundamentală între tensiunea alternativă și cea continuă?",
  image: "imagini/58.jpg",
  formula: "",
  answers: [
    "tensiunea alternativă este bipolară, cea continuă este unipolară",
    "tensiunea alternativă este sinusoidală, cea continuă este constantă",
    "tensiunea alternativă are frecvență, cea continuă nu"
  ],
  correct: 0
},

{
  question: "Imaginea alăturată reprezintă:",
  image: "imagini/59.jpg",
  formula: "",
  answers: [
    "reprezentarea diodei și a caracteristicii active",
    "reprezentarea diodei și a caracteristicii ideale de funcționare în comutație",
    "reprezentarea diodei ca element comutator și caracteristica reală",
    "reprezentarea diodei în cadranele I și III"
  ],
  correct: 1
},
{
  id: 60,
  question: "În circuitul alăturat:",
  image: "imagini/60.jpg",
  answers: [
    "este reprezentată alimentarea cu tensiune a amplificatorului operațional",
    "este reprezentată alimentarea unipolară a amplificatorului operațional",
    "este reprezentată polarizarea directă a circuitului",
    "este reprezentată alimentarea în curent a amplificatorului operațional"
  ],
  correct: 0,
  formula: ""
},
{
    question: "Din punct de vedere funcțional la ieșirea circuitului sumator echipat cu Amplificator Operațional se regăsește expresia:",
    image: "imagini/61.jpg",
    answers: [
      "ue(t) = (R/R1 u1 + R/R2 u2 + R/R3 u3 + R/R4 u4)",
      "ue(t) = −(R/R1 u1 + R/R2 u2 + R/R3 u3 + R/R4 u4)",
      "ue(t) = (Rr/R4)(R/R1 u1 + R/R2 u2 + R/R3 u3)",
      "ue(t) = −1/RC ∫ (Rr/R1 U1 sin ωt + Rr/R2 U2 sin ωt)"
    ],
    correct: 1,
    formula: ""
  },
  {
    question: "Ce se înțelege prin comutația dispozitivelor electronice?",
    image: "imagini/62.jpg",
    answers: [
      "Regimul tranzitoriu de trecere a unui dispozitiv electronic din stare de blocare în stare de conducție sau invers",
      "Blocarea sau permiterea trecerii curentului electric printr-o ramură de circuit",
      "Starea de conducție sau de blocare a unui dispozitiv electronic",
      "Funcționarea tranzistorului în zona activă"
    ],
    correct: 0,
    formula: ""
  },
  {
    question: "Imaginea:",
    image: "imagini/63.jpg",
    answers: [
      "reprezintă trecerea din starea în conducție în starea de blocare",
      "implică un curent invers prin diodă",
      "reprezintă trecerea din starea de blocare în starea de saturație"
    ],
    correct: [0, 1],
    formula: ""
  },
  {
    question: "Când tranzistorul este saturat tensiunea Uout este:",
    image: "imagini/64.jpg",
    answers: [
      "aproximativ egală cu tensiunea de alimentare",
      "aproximativ zero",
      "mai mare decât tensiunea de intrare",
      "dependentă de curentul de bază"
    ],
    correct: 1,
    formula: ""
  },
  {
    question: "Despre comutația tranzistorului bipolar cu comandă prin câmp se poate afirma:",
    image: "imagini/65.jpg",
    answers: [
      "Puterea Poff reprezintă puterea transferată circuitului",
      "Puterea Poff reprezintă puterea disipată pe tranzistor pe durata comutației",
      "Reprezintă comutația inversă",
      "Este ilustrat timpul de intrare în conducție"
    ],
    correct: [1, 2],
    formula: ""
  },
  {
    question: "Având în vedere circuitul alăturat, se poate spune că:",
    image: "imagini/66.jpg",
    answers: [
      "Factorul de amplificare în tensiune este dependent de factorul de amplificare în curent",
      "Tensiunea de ieșire este în fază cu tensiunea de intrare",
      "Tensiunea de ieșire este aproximativ egală cu tensiunea de intrare"
    ],
    correct: 0,
    formula: "AU = duies / duin = −β · RC / rBE"
  },
  {
    question: "Măsurând curentul prin colector și tensiunea colector-emitor se observă caracteristica din imagine. Se poate spune că:",
    image: "imagini/67.jpg",
    answers: [
      "Punctele A și C sunt în regim de comutație",
      "Punctele A și B sunt în regim de amplificator",
      "Punctele A și C sunt în regim de amplificator",
      "Punctele B și C sunt în regim de comutație"
    ],
    correct: 1,
    formula: ""
  },
  {
    question: "Un tranzistor bipolar prezintă următoarele caracteristici statice principale:",
    image: "imagini/68.jpg",
    answers: [
      "Caracteristica IB = f(UBE) la UCE = const – de intrare",
      "Caracteristica IC = f(UCE) la IB = const – de ieșire",
      "Caracteristica IB = f(UBC) la UCE = const",
      "Caracteristica IC = f(UCE) la IE = const"
    ],
    correct: [0, 1],
    formula: ""
  },
  {
    question: "În circuitul dat, valoarea rezistenței RB este:",
    image: "imagini/69.jpg",
    answers: [
      "RB = 15 kΩ",
      "RB = 120 kΩ",
      "RB = 1.1 Ω",
      "RB = 1 kΩ"
    ],
    correct: 3,
    formula: ""
  },
  {
    question: "Care este diferența fundamentală între tensiunea alternativă și cea continuă?",
    image: "imagini/70.jpg",
    answers: [
      "Tensiunea alternativă este bipolară iar cea continuă unipolară",
      "Tensiunea alternativă este sinusoidală iar cea continuă este constantă",
      "Tensiunea alternativă are frecvență iar cea continuă nu are frecvență"
    ],
    correct: 2,
    formula: ""
  },
{
    question: "Care este dezavantajul redresorului monofazat dublă-alternanță în punte?",
    image: "imagini/71.jpg",
    answers: [
      "Tensiunea inversă pe diodă când este blocată este de 3 ori mai mare",
      "Randament scăzut datorat circulației curentului prin 2 diode pentru fiecare semi-alternanță",
      "Are nevoie de transformator cu priză mediană",
      "Este ideal, nu are nici un dezavantaj"
    ],
    correct: 1,
    formula: ""
  },
  {
    question: "Care sunt limitele tensiunii de la ieșire în cazul unui circuit electronic echipat cu amplificator operațional?",
    image: "imagini/72.jpg",
    answers: [
      "valorile tensiunii de alimentare a amplificatorului",
      "valorile tensiunii semnalului de intrare",
      "valorile tensiunii semnalului de ieșire",
      "factorul de amplificare"
    ],
    correct: 0,
    formula: ""
  },
  {
    question: "Din ce categorie de dispozitive electronice fac parte diodele?",
    image: "imagini/73.jpg",
    answers: [
      "Dispozitive electronice mixte",
      "Dispozitive electronice semicomandate",
      "Dispozitive electronice necomandate",
      "Dispozitive electronice comandate"
    ],
    correct: 2,
    formula: ""
  },
  {
    question: "Un tranzistor bipolar prezintă următoarele caracteristici statice principale:",
    image: "imagini/74.jpg",
    answers: [
      "Caracteristica IB = f(UBE) la UCE = const – de intrare",
      "Caracteristica IC = f(UCE) la IB = const – de ieșire",
      "Caracteristica IB = f(UBC) la UCE = const",
      "Caracteristica IC = f(UCE) la IE = const"
    ],
    correct: [0,1],
    formula: ""
  },
  {
    question: "Când tranzistorul este saturat tensiunea drenă–sursă este:",
    image: "imagini/75.jpg",
    answers: [
      "aproximativ egală cu tensiunea de alimentare",
      "aproximativ zero",
      "mai mare decât tensiunea de intrare",
      "dependentă de curentul de drenă"
    ],
    correct: 1,
    formula: ""
  },
  {
    question: "Care sunt condițiile pentru ca un tranzistor bipolar NPN pe substrat de germaniu să conducă?",
    image: "imagini/76.jpg",
    answers: [
      "UBE ≥ 0.7 V",
      "UBE ≤ 0.3 V",
      "Polaritate + la bază și − la emitor; + la colector și − la emitor",
      "Polaritate − la bază și + la emitor"
    ],
    correct: [1,2],
    formula: ""
  },
  {
    question: "Conexiunea emitor comună a tranzistorului bipolar are următoarele caracteristici:",
    image: "imagini/77.jpg",
    answers: [
      "Amplificare bună în curent a semnalului de intrare",
      "Semnalul de ieșire este defazat cu 180° față de cel de intrare",
      "Toate variantele de mai sus",
      "Amplificare bună în tensiune a semnalului de intrare"
    ],
    correct: 2,
    formula: ""
  },
  {
    question: "În figura alăturată:",
    image: "imagini/78.jpg",
    answers: [
      "este caracteristica statică de ieșire a tiristorului",
      "sunt reprezentate simbolurile acceptate pentru dispozitivul electronic numit tiristor",
      "este caracteristica statică de intrare a tiristorului",
      "este caracteristica statică a diodei"
    ],
    correct: [0,1],
    formula: ""
  },
  {
    question: "Când tranzistorul este blocat tensiunea drenă–sursă este:",
    image: "imagini/79.jpg",
    answers: [
      "aproximativ zero",
      "aproximativ egală cu tensiunea de alimentare",
      "dependentă de curentul de poartă",
      "mai mică decât tensiunea de ieșire"
    ],
    correct: 1,
    formula: ""
  },

  {
    question: "Când tranzistorul este blocat tensiunea UGS este:",
    image: "imagini/80.jpg",
    answers: [
      "aproximativ zero",
      "mai mare decât tensiunea de prag",
      "egală cu tensiunea de alimentare",
      "dependentă de curentul de drenă"
    ],
    correct: 0,
    formula: ""
  },
  {
    question: "În circuitul cu LED din imagine, valoarea rezistenței R este:",
    image: "imagini/81.jpg",
    answers: [
      "Nu este necesar rezistorul R pentru limitarea curentului prin LED",
      "R = 13 kΩ",
      "Circuitul nu funcționează, LED invers polarizat",
      "R = 10 Ω"
    ],
    correct: 3,
    formula: ""
  },
  {
    question: "Imaginea reprezintă:",
    image: "imagini/82.jpg",
    answers: [
      "Simbolul tranzistorului bipolar cu comandă în tensiune",
      "Simbolul tranzistorului bipolar comandat în curent și schema echivalentă",
      "Simbolul tranzistorului bipolar cu comandă în tensiune și schema echivalentă",
      "Simbolul tranzistorului bipolar cu grilă izolată și schema echivalentă"
    ],
    correct: 1,
    formula: ""
  },
  {
    question: "Circuitul alăturat reprezintă:",
    image: "imagini/83.jpg",
    answers: [
      "circuitul cu IGBT în conexiune colector comun",
      "circuitul cu tranzistor PNP în conexiune colector comun",
      "circuitul cu tranzistor NPN în conexiune colector comun",
      "circuitul cu amplificare în curent",
      "circuitul cu amplificare în tensiune"
    ],
    correct: [2,4],
    formula: ""
  },
  {
    question: "Modificarea formei tensiunii redresate de la starea I la starea II se datorează:",
    image: "imagini/84.jpg",
    answers: [
      "modificării tensiunii de alimentare",
      "creșterii valorii condensatorului C sau scăderii rezistenței consumatorului",
      "scăderii valorii condensatorului C și a rezistenței consumatorului",
      "modificării tensiunii de la ieșire"
    ],
    correct: 1,
    formula: ""
  },
  {
    question: "Caracteristica statică a tranzistorului bipolar:",
    image: "imagini/85.jpg",
    answers: [
      "de intrare și de ieșire prezintă limitele de funcționare în regim de amplificare",
      "de ieșire reprezintă dependența tensiunii bază–emitor de curentul de bază",
      "de ieșire reprezintă variația tensiunii colector–emitor în funcție de curentul de bază",
      "de ieșire prezintă limitele de funcționare în regim de comutație",
      "de ieșire subliniază tensiunea maximă în cadranul III și curentul maxim în cadranul I"
    ],
    correct: [2,3],
    formula: ""
  },
  {
    question: "La tranzistorul bipolar comutația:",
    image: "imagini/86.jpg",
    answers: [
      "directă este trecerea din blocare în conducție pe latura colector–emitor",
      "indirectă implică pierderi de energie mai mari decât comutația directă",
      "directă este trecerea din conducție în blocare pe latura colector–emitor",
      "indirectă este trecerea din conducție în blocare",
      "directă și indirectă evidențiază pierderile de energie în regim de comutație"
    ],
    correct: [0,1,4],
    formula: ""
  },
  {
    question: "Funcția tranzistorului bipolar:",
    image: "imagini/87.jpg",
    answers: [
      "în regim de comutație este exemplificată prin caracteristica de ieșire în zona de curent redus",
      "de comutație se regăsește în zona B a graficului",
      "de amplificare este exemplificată prin variația rezistenței interne colector–bază în corelare cu curentul de comandă",
      "de comutație (zonele A și C) nu prezintă pierderi semnificative de energie"
    ],
    correct: 3,
    formula: ""
  },
  {
    question: "Determinarea tensiunii u2 pentru circuitul cu amplificatoare operaționale:",
    image: "imagini/88.jpg",
    answers: [
      "u2 = −2 V",
      "u2 = 2 V",
      "u2 = −4 V",
      "u2 = 4 V"
    ],
    correct: 0,
    formula: "u2 = −(R3/R4)·u1"
  },
  {
    question: "Considerând circuitul alăturat:",
    image: "imagini/89.jpg",
    answers: [
      "este un circuit sumator a cărui amplificare depinde de raportul dintre rezistențele de intrare și rezistența de reacție",
      "tensiunea de la ieșire este 3 V dacă toate rezistențele sunt egale și u1 = 1 V, u2 = −1 V, u3 = 4 V și u4 = −1 V",
      "tensiunea maximă de la ieșire depinde sursa de alimentare și factorul de amplificare",
      "tensiunea de la ieșire este −5 V dacă toate rezistențele sunt egale"
    ],
    correct: [0,2],
    formula: ""
  },
  {
    question: "Stabilizarea tensiunii:",
    image: "imagini/90.jpg",
    answers: [
      "nu este necesară în circuite de alimentare a diodelor LED",
      "este un proces ce implică controlul curentului pentru menținerea tensiunii pe dioda Zener",
      "se poate realiza cu diode Zener ce funcționează în cadranul I",
      "cu diode Zener se realizează cu randament scăzut al conversiei energiei",
      "se poate realiza cu diode Zener ce funcționează în cadranul III, cu limitarea curentului sarcinii",
      "este necesară în aplicații de procesare a informației analogice",
      "este necesară în aplicații de procesare a informației digitale"
    ],
    correct: [1,3,4,6],
    formula: ""
  },
  {
    question: "În corespondență cu imaginea alăturată se poate spune că:",
    image: "imagini/91.jpg",
    answers: [
      "este evidențiat procesul de determinare a pierderilor la comutația inversă a diodelor",
      "dispozitivul electronic este în regim de comutație inversă",
      "curentul la blocarea diodei este un curent pozitiv",
      "dioda este în proces de comutație directă",
      "dispozitivul electronic este în regim de comutație directă"
    ],
    correct: [0,1],
    formula: ""
  },
  {
    question: "Comutația:",
    image: "imagini/92.jpg",
    answers: [
      "directă și inversă arată performanțele diodei în regim de conducție",
      "inversă este trecerea diodei din conducție în blocare",
      "directă este trecerea dispozitivului electronic din conducție în blocare",
      "directă la diodă implică pierderi de energie mai mari decât comutația inversă",
      "inversă este trecerea diodei din blocare în conducție",
      "directă este trecerea dispozitivului electronic din blocare în conducție"
    ],
    correct: [1,5],
    formula: ""
  },
  {
    question: "Polarizarea la tranzistorul bipolar:",
    image: "imagini/93.jpg",
    answers: [
      "de tip PNP este incorectă atunci când tensiunea colector–emitor este pozitivă",
      "de tip PNP este corectă atunci când tensiunea colector–emitor este pozitivă",
      "de tip NPN este corectă atunci când tensiunea colector–emitor este pozitivă",
      "de tip NPN este corectă atunci când tensiunea bază–emitor este pozitivă",
      "de tip PNP este incorectă atunci când tensiunea bază–emitor este pozitivă",
      "de tip NPN este incorectă atunci când tensiunea colector–emitor este pozitivă"
    ],
    correct: [2,3,5],
    formula: ""
  },
  {
    question: "Redresorul:",
    image: "imagini/94.jpg",
    answers: [
      "în punte este un circuit dublă alternanță ce transformă tensiunea alternativă în tensiune continuă",
      "cu priză mediană monoalternanță este utilizat pentru transformarea cu pierderi mici",
      "în punte are performanțe inferioare din perspectiva pierderilor de conversie față de cel cu priză mediană",
      "cu priză mediană nu necesită transformator",
      "cu priză mediană și filtrare capacitivă are riplul tensiunii redus la sarcini mici",
      "cu priză mediană monoalternant este utilizat pentru transformarea cu pierderi mici"
    ],
    correct: [0,2,5],
    formula: ""
  },
  {
    question: "Caracteristica statică:",
    image: "imagini/95.jpg",
    answers: [
      "de ieșire subliniază tensiunea maximă de funcționare în cadranul III și curentul maxim în cadranul I",
      "de ieșire a tranzistorului bipolar reprezintă variația tensiunii colector–emitor în funcție de curentul din bază",
      "de ieșire a tranzistorului bipolar reprezintă dependența tensiunii bază–emitor de curentul din bază",
      "de ieșire prezintă limitele de funcționare în regim de comutație",
      "de intrare și de ieșire prezintă limitele de funcționare în regim de amplificare"
    ],
    correct: [1,3],
    formula: ""
  },
  {
    question: "La tranzistorul bipolar comutația:",
    image: "imagini/96.jpg",
    answers: [
      "indirectă este trecerea din conducție în blocare",
      "directă este trecerea din conducție în blocare pe latura colector–emitor",
      "directă este trecerea din blocare în conducție pe latura colector–emitor",
      "indirectă implică pierderi de energie mai mari decât comutația directă",
      "directă este trecerea din conducție în blocare pe latura colector–bază",
      "directă și indirectă evidențiază pierderile de energie pe dispozitiv"
    ],
    correct: [2,4,6],
    formula: ""
  },
  {
    question: "Funcția tranzistorului bipolar:",
    image: "imagini/97.jpg",
    answers: [
      "de amplificare este exemplificată prin variația rezistenței interne colector–bază",
      "în regim de comutație este exemplificată prin caracteristica de ieșire în zona de curent redus",
      "de comutație (zonele A și C) nu prezintă pierderi semnificative de energie",
      "de comutație se regăsește în zona B a graficului"
    ],
    correct: 2,
    formula: ""
  },
  {
    question: "Tranzistorul IGBT se folosește în aplicații:",
    image: "imagini/98.jpg",
    answers: [
      "De puteri mari și tensiuni mari",
      "De curenți mari și tensiuni mici",
      "De puteri mari și tensiuni mici"
    ],
    correct: 0,
    formula: ""
  },
  {
    question: "Ce conține un regulator electronic PID:",
    image: "imagini/99.jpg",
    answers: [
      "circuit cu funcție de proporționalitate, circuit cu funcție de derivare și circuit cu funcție de însumare",
      "circuit cu funcție de amplificare, circuit cu funcție de derivare și circuit cu funcție de integrare",
      "circuit cu funcție de amplificare, circuit cu funcție de derivare și circuit cu funcție de însumare"
    ],
    correct: 1,
    formula: ""
  }
];/************* SFARSIT INTREBARI *************/

