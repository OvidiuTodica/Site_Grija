import { placeholder } from "@/content/placeholder";

// Stylized positions (viewBox 0..800 x 0..520), spread for legibility; not to scale.
export const placeDots = [
  { name: placeholder.places[0], x: 450, y: 250 },
  { name: placeholder.places[1], x: 560, y: 370 },
  { name: placeholder.places[2], x: 670, y: 190 },
];

// A pulse (ECG) that turns into a route through the dots.
export const routeD =
  "M30 270 H130 l18 -40 l22 90 l20 -120 l18 70 H290 C360 270 390 250 450 250 C520 250 500 362 560 370 C620 378 630 250 670 190";
