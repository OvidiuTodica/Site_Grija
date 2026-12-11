// Placeholder content for the design phase. Real copy comes later, written with the owner.

export type Link = { label: string; href: string };

export const placeholder = {
  brand: "Grijă pentru Viață",
  nav: [
    { label: "Despre noi", href: "#despre" },
    { label: "Ce facem", href: "#ce-facem" },
    { label: "Acțiuni", href: "#actiuni" },
    { label: "Implică-te", href: "#implica-te" },
    { label: "Contact", href: "#contact" },
  ] satisfies Link[],
  hero: {
    kicker: "Asociație de prevenție în sănătate · Timiș",
    title: "Titlu principal aici, pe două rânduri",
    lead: "Un paragraf scurt care spune cine suntem și ce facem. Textul final îl scriem împreună mai târziu.",
    primary: { label: "Buton principal", href: "#implica-te" },
    secondary: { label: "Află mai multe", href: "#ce-facem" },
  },
  services: [
    { title: "Serviciu unu", text: "O frază scurtă care descrie serviciul. Text provizoriu." },
    { title: "Serviciu doi", text: "O frază scurtă care descrie serviciul. Text provizoriu." },
    { title: "Serviciu trei", text: "O frază scurtă care descrie serviciul. Text provizoriu." },
    { title: "Serviciu patru", text: "O frază scurtă care descrie serviciul. Text provizoriu." },
  ],
  stats: [
    { value: 120, suffix: "+", label: "Etichetă cifră unu" },
    { value: 8, suffix: "", label: "Etichetă cifră doi" },
    { value: 30, suffix: "+", label: "Etichetă cifră trei" },
  ],
  places: ["Gavojdia", "Știuca", "Criciova"],
  steps: [
    { title: "Pasul unu", text: "Descriere scurtă a primului pas. Text provizoriu." },
    { title: "Pasul doi", text: "Descriere scurtă a celui de-al doilea pas. Text provizoriu." },
    { title: "Pasul trei", text: "Descriere scurtă a celui de-al treilea pas. Text provizoriu." },
  ],
  news: [
    { date: "Dată", title: "Titlu acțiune unu", text: "Rezumat scurt al acțiunii. Text provizoriu." },
    { date: "Dată", title: "Titlu acțiune doi", text: "Rezumat scurt al acțiunii. Text provizoriu." },
    { date: "Dată", title: "Titlu acțiune trei", text: "Rezumat scurt al acțiunii. Text provizoriu." },
  ],
  help: [
    { title: "Donează", text: "Două rânduri despre cum ajută o donație. Text provizoriu.", cta: "Donează" },
    { title: "Devino voluntar", text: "Două rânduri despre voluntariat. Text provizoriu.", cta: "Înscrie-te" },
  ],
  partners: ["Partener 1", "Partener 2", "Partener 3", "Partener 4"],
  videos: ["Video 1", "Video 2", "Video 3", "Video 4", "Video 5"],
} as const;

export type Placeholder = typeof placeholder;
