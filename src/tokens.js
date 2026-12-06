// Design tokens — de enige bron voor kleur, letter en vorm in de hele app.
//
// App.jsx gebruikt `C` inline; de Reps-, Mobiliteit- en Skills-app krijgen
// dezelfde waarden via tailwind.config.js (de `neutral`-schaal, `accent`,
// de afrondingen en het lettertype komen allemaal uit dit bestand).
// Eén accentkleur voor alles. Afgevinkt en actief zijn accent; de rest is grijs.

// Warm grafiet, van achtergrond naar tekst. De sleutels volgen de Tailwind-
// schaal, zodat `bg-neutral-900` in de apps hetzelfde is als `C.surface`.
export const NEUTRAL = {
  950: "#0F0F0E", // achtergrond
  900: "#181816", // kaart
  800: "#24231F", // lijn, kaart-in-kaart
  700: "#3A3833", // sterke lijn, uitgeschakeld
  600: "#5F5C55", // zwakke tekst
  500: "#85827A", // gedempte tekst
  400: "#A6A39A",
  300: "#C9C6BD", // lopende tekst
  200: "#DEDBD3",
  100: "#ECEAE4",
  50:  "#F5F3EE", // koppen
};

export const ACCENT = "#F26A2E";      // één signaalkleur
export const ACCENT_SOFT = "#2A1A12"; // accent als vlak achter tekst
export const ON_ACCENT = "#0F0F0E";   // tekst op een accentvlak
export const DANGER = "#E5534B";

// Categorieën (lichaamsdelen, focus van een dag, soort sessie): gedempte tinten
// die naast het accent staan zonder ermee te concurreren.
export const CAT = {
  clay:  "#C8826B",
  sand:  "#CDB07A",
  sage:  "#93AE8C",
  slate: "#86A2BF",
  mauve: "#A898BE",
  rose:  "#BE8E9A",
  stone: "#8F8C84",
};

export const RADIUS = { sm: 6, md: 8, lg: 10 };

export const C = {
  bg: NEUTRAL[950], surface: NEUTRAL[900], surfaceAlt: NEUTRAL[800], surfaceHover: NEUTRAL[700],
  border: NEUTRAL[800], borderMid: NEUTRAL[700],
  text: NEUTRAL[50], textSub: NEUTRAL[300], textMuted: NEUTRAL[500], textFaint: NEUTRAL[600],
  accent: ACCENT, accentSoft: ACCENT_SOFT, accentMid: "#4A2A18", onAccent: ON_ACCENT,
  red: DANGER, redLight: "#2A1513",
  shadow: "none",
  shadowLg: "0 12px 32px rgba(0,0,0,0.55)",
};

export const font = "'Archivo Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif";
export const mono = "ui-monospace, 'SF Mono', Menlo, monospace";

export const inp = (extra={}) => ({ fontFamily:font, fontSize:15, color:C.text, background:C.surfaceAlt, border:`1px solid ${C.border}`, borderRadius:RADIUS.md, padding:"10px 12px", outline:"none", width:"100%", boxSizing:"border-box", WebkitAppearance:"none", ...extra });
