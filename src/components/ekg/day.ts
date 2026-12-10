// One day of the caravan, sunrise to dusk. Each stop is one section of /ekg.
// `sky` feeds both the static CSS gradient (fallback) and the 3D sky shader.

export type Stop = {
  id: string;
  label: string;
  sky: [string, string, string];
  ink: "dark" | "light";
};

export const stops: Stop[] = [
  { id: "acasa", label: "Răsărit", sky: ["#ffd3bd", "#ffc2c6", "#ffe6c4"], ink: "dark" },
  { id: "ce-facem", label: "Dimineață", sky: ["#fff1dc", "#d4ecff", "#bfe3ff"], ink: "dark" },
  { id: "actiuni", label: "Amiază", sky: ["#a9dcff", "#c8f0e0", "#b9ecb4"], ink: "dark" },
  { id: "din-teren", label: "După-amiază", sky: ["#bfeaa9", "#f3e59a", "#ffd27a"], ink: "dark" },
  { id: "despre", label: "Ora de aur", sky: ["#ffc46b", "#ff9f6e", "#ff8a6b"], ink: "dark" },
  { id: "implica-te", label: "Apus", sky: ["#e7705e", "#7a3f52", "#0e3a45"], ink: "light" },
];
