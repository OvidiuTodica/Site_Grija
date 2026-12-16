/**
 * Shared content for the two homepage designs (A "Noapte", B "Zi").
 * Official facts come from docs/content/asociatie-info.md.
 * Anything marked TODO still needs the owner's confirmation.
 */

export const org = {
  name: "Asociația Grijă pentru Viață Timiș",
  short: "Grijă pentru Viață",
  cif: "55390580",
  address: "com. Gavojdia, nr. 38, jud. Timiș, România",
  phones: ["0728 550 566", "0735 310 105", "0733 073 212"],
  ibanRon: "RO89BTRLRONCRT0DG4453301",
  // TODO: 23 characters, a Romanian IBAN has 24. Confirm with the owner before launch.
  ibanEur: "RO36BTRLEURCRT0G4453301",
  bank: "Banca Transilvania",
  team: [
    { name: "Zimbrean Amalia", role: "Președinte" },
    { name: "Sava Daniela", role: "Vicepreședinte" },
    { name: "Stoica Ofelia", role: "Secretar" },
  ],
  // TODO: real TikTok handle from the owner.
  tiktok: "@grijapentruviata",
  tiktokUrl: "https://www.tiktok.com/@grijapentruviata",
  // Next deadline for income earned in 2026 (25 May of the following year).
  deadline230: "25 mai 2027",
  /** Our page on formular230.ro: donors fill and sign online, the platform sends the PDF to our account. */
  f230Url: "https://formular230.ro/asociatia-grija-pentru-viata-timis",
};

export const tel = (p: string) => `tel:+4${p.replaceAll(" ", "")}`;
export const groupIban = (s: string) => s.replace(/(.{4})/g, "$1 ").trim();

export const mission =
  "Aducem serviciile medicale mai aproape de oameni, mai ales în satele și zonele greu accesibile, unde prevenția, investigațiile și consultațiile sunt adesea greu de ajuns. Punem omul în centru: fiecare persoană merită să fie ascultată, respectată și implicată în deciziile despre propria sănătate.";

export const services = [
  {
    n: "01",
    title: "Campanii de prevenție și screening",
    text: "Venim în satele din Timiș cu analize, investigații și consult, ca boala să fie prinsă din timp, nu prea târziu.",
    image: "/story/test/03-ziua-sanatatii.png",
  },
  {
    n: "02",
    title: "Analize și consultații de specialitate",
    text: "Facilităm accesul la analize medicale și la medicul specialist, fără drumuri lungi până la oraș.",
    image: "/story/test/03a-usa-caminului.png",
  },
  {
    n: "03",
    title: "Și pentru cei fără asigurare",
    text: "Sprijinim inclusiv persoanele fără asigurare medicală. Lipsa unui card de sănătate nu trebuie să oprească pe nimeni.",
    image: "/story/test/02-sat-vara.png",
  },
  {
    n: "04",
    title: "Alături și după diagnostic",
    text: "Îndrumare pe tot traseul medical: înțelegi pașii următori și găsești resursele și serviciile de care ai nevoie.",
    image: "/story/test/04-dupa-diagnostic.png",
  },
];

export const principles = [
  "Ascultăm",
  "Respectăm alegerile tale",
  "Te implicăm în decizii",
  "Aproape de familie",
  "Fără bariere de bani",
  "Și după diagnostic",
];

/** Draft stories: shape only. Replace with real ones from the association. */
export const stories = [
  {
    id: "drum",
    label: "Drumul",
    title: "Pornim devreme.",
    text: "Până la un medic, drumul poate dura o zi întreagă. Așa că pornim noi spre sat, cu tot ce trebuie pentru un consult.",
    image: "/story/test/01-zori.png",
  },
  {
    id: "camin",
    label: "Ziua sănătății",
    title: "Ușa e deschisă pentru toți.",
    text: "Ne așezăm acolo unde satul se adună deja. Analize, consult, sfaturi. Și pentru cei fără asigurare.",
    image: "/story/test/03a-usa-caminului.png",
  },
  {
    id: "acasa",
    label: "După rezultate",
    title: "Seara, acasă, nu ești singur.",
    text: "Rezultatele vin cu întrebări. Te sunăm, îți explicăm pașii următori și mergem mai departe împreună.",
    image: "/story/test/04-dupa-diagnostic.png",
  },
  {
    id: "fereastra",
    label: "Familia",
    title: "Aproape de cei dragi.",
    text: "Vorbim și cu familia. Informația bună și încurajarea contează la fel de mult ca o programare.",
    image: "/story/test/04b-fereastra.png",
  },
  {
    id: "noapte",
    label: "Împreună",
    title: "Viața bate și departe de oraș.",
    text: "Distanța, banii sau lipsa asigurării nu trebuie să stea în calea sănătății.",
    image: "/story/test/05-noapte.png",
  },
];

/** Stand-ins until the association's TikTok links arrive: each opens on TikTok. */
export const tiktoks = [
  { id: "t1", title: "O zi de campanie în 30 de secunde", video: "/story/test/clip-03-camin.mp4", poster: "/story/test/03-ziua-sanatatii.png", pos: "45% 50%" },
  { id: "t2", title: "Drumul spre sat", video: "/story/test/clip-01-zori.mp4", poster: "/story/test/01-zori.png", pos: "60% 50%" },
  { id: "t3", title: "Ce faci după un diagnostic", video: "/story/test/clip-04-acasa.mp4", poster: "/story/test/04-dupa-diagnostic.png", pos: "55% 50%" },
  { id: "t4", title: "De ce contează prevenția", video: "/story/test/clip-02-sat.mp4", poster: "/story/test/02-sat-vara.png", pos: "60% 50%" },
];

export const faq230 = [
  {
    q: "Mă costă ceva?",
    a: "Nu. Banii vin din impozitul pe care oricum l-ai plătit. Fără formular, acești bani rămân la buget; cu formular, ajung la noi.",
  },
  {
    q: "Cine poate depune Formularul 230?",
    a: "Oricine a avut venituri din salarii în anul trecut. Pentru alte venituri (PFA, chirii, drepturi de autor) redirecționarea se face direct din Declarația unică.",
  },
  {
    q: "Pot ajuta și alte asociații?",
    a: "Da, cât timp totalul nu trece de 3,5%. Pentru mai multe asociații se completează anexa formularului.",
  },
  {
    q: "Trebuie să-l depun în fiecare an?",
    a: "Nu neapărat. Dacă bifezi opțiunea pentru 2 ani, formularul rămâne valabil și pentru anul următor.",
  },
  {
    q: "Aflați cât câștig?",
    a: "Nu. ANAF ne virează doar suma. Dacă ne dai formularul pe hârtie, îl folosim numai ca să-l depunem la ANAF.",
  },
];
