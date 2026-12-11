export type Chapter = {
  id: string;
  kicker: string;
  title: string;
  text: string;
  /** shown when motion is off, and until the film is ready */
  image: string;
  /**
   * the film time (seconds) of this chapter's resting scene: the picture holds
   * there while the chapter's words are on screen, then moves on to the next
   */
  at: number;
  alt: string;
  /** object-position, so phones crop toward the subject */
  pos: string;
  side: "left" | "right";
};

/**
 * The whole story is one film: the five AI clips joined end to end, each one
 * starting on the last frame of the one before, with a 6-frame blend at each
 * seam. It is served as still frames (12 per second, WebP) that are drawn on a
 * canvas, so nothing switches when a chapter changes and every scroll position
 * shows at once. The joined 720p film was AI-upscaled to 1080p (Higgsfield,
 * ByteDance upscaler, "aigc" preset; same 1128 frames, same timing), then cut
 * into frames with ffmpeg (lanczos, libwebp compression_level 6):
 *   fps=12, scale=1920 (q70) → frames/h, scale=1280 (q72) → frames/d,
 *   scale=960 (q65) → frames/m
 * The tall phone film is the 1080p film AI-reframed to 9:16 at 720×1280
 * (Higgsfield reframe). It came back as four pieces (15 + 15 + 13 + 4 s), each
 * one frame long; they were trimmed to 360/360/312/96 frames and joined with a
 * 0.5 s crossfade at each seam (hiding a small jump in framing), so it keeps
 * the 1128 frames and the timing of the wide film:
 *   fps=12 (q68) → frames/p
 */
export const film = {
  end: 47,
  fps: 12,
  count: 564,
  /** 720×1280 frames for upright phones and tablets (about 30 MB) */
  tall: "/story/frames/p",
  /** 960px frames for other small screens (about 25 MB) */
  small: "/story/frames/m",
  /** 1280px frames for laptops and small desktops (about 37 MB) */
  medium: "/story/frames/d",
  /** 1920px frames for screens wider than 1440 device pixels (about 56 MB) */
  large: "/story/frames/h",
};

export const chapters: Chapter[] = [
  {
    id: "zori",
    kicker: "01 · Zori",
    title: "Sănătatea începe cu prevenția.",
    text: "În multe sate din Timiș, drumul până la un medic e lung. Așa că pornim noi la drum.",
    image: "/story/test/01-zori.png",
    at: 0,
    alt: "Drum de țară gol, în zori, printre câmpuri și salcâmi, care duce spre sat.",
    pos: "60% 50%",
    side: "left",
  },
  {
    id: "satul",
    kicker: "02 · Satul",
    title: "Acolo unde medicul e departe.",
    text: "În mediul rural și în zonele izolate, prevenția, investigațiile și consultațiile sunt adesea greu de ajuns.",
    image: "/story/test/02-sat-vara.png",
    at: 8.083,
    alt: "Stradă liniștită de sat bănățean vara; camera trece pe lângă o bancă goală și ajunge la ușa deschisă a căminului cultural.",
    pos: "60% 50%",
    side: "left",
  },
  {
    id: "ziua-sanatatii",
    kicker: "03 · Ziua sănătății",
    title: "Aducem medicul mai aproape.",
    text: "Campanii de prevenție și screening: analize, consultații de specialitate, EKG. Inclusiv pentru persoanele fără asigurare medicală.",
    image: "/story/test/03-ziua-sanatatii.png",
    at: 23.667,
    alt: "Camera intră în căminul cultural, printre scaune, până la masa cu stetoscop, tensiometru, eprubete și o bandă EKG.",
    pos: "40% 50%",
    side: "right",
  },
  {
    id: "dupa-diagnostic",
    kicker: "04 · După diagnostic",
    title: "Nu ești singur.",
    text: "Implicarea noastră nu se oprește la diagnostic. Te ajutăm să înțelegi pașii următori și să găsești sprijinul de care ai nevoie, pe tot traseul medical.",
    image: "/story/test/04-dupa-diagnostic.png",
    at: 31.417,
    alt: "Banda EKG devine un dosar cu rezultate pe masa unei bucătării, la apus; ceaiul aburește, telefonul se aprinde, camera merge spre fereastră.",
    pos: "62% 50%",
    side: "left",
  },
  {
    id: "noapte",
    kicker: "05 · Împreună",
    title: "Distanța nu trebuie să stea în calea sănătății.",
    text: "Nici lipsa banilor, nici lipsa asigurării. Suntem aici ca să prevenim boala și ca să fim alături de oameni când au cea mai mare nevoie.",
    image: "/story/test/05-furtuna-ekg-v2.png",
    at: 46.917,
    alt: "Camera iese pe fereastră și urcă deasupra satului; vine furtuna, iar pe cer apare un fulger turcoaz în forma liniei inimii.",
    pos: "50% 50%",
    side: "left",
  },
];
