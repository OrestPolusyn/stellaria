// Shared pieces — Stellaria brand assets as inline React components.

const StellariaWordmark = ({ width = 210, color = "#EAEFF8" }) => (
  <svg viewBox="0 0 220 48" width={width} style={{ color, display: "block" }} role="img" aria-label="Stellaria">
    <g transform="translate(4 12)">
      <circle cx="3" cy="20" r="2.5" fill="#6FE4F3"/>
      <path d="M 5 20 Q 16 2 30 10 T 44 22" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.85"/>
      <circle cx="44" cy="22" r="3.5" fill="none" stroke="#6FE4F3" strokeWidth="1.25"/>
      <circle cx="44" cy="22" r="1.2" fill="#6FE4F3"/>
    </g>
    <text x="60" y="32"
      fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif'
      fontWeight="500" fontSize="24" letterSpacing="0.06em"
      fill="currentColor">STELLARIA</text>
  </svg>
);

// Distinct DSP mark: an aperture / orbit-plane glyph.
// Two overlapping ellipses (planetary-plane + equatorial ring) + central core.
// Deliberately different language from Stellaria's arc-swoop.
const DSPLockup = ({ width = 220, color = "#EAEFF8" }) => (
  <svg viewBox="0 0 240 56" width={width} style={{ color, display: "block" }} role="img" aria-label="Deep Space Pharma">
    <g transform="translate(4 4)">
      {/* orbital plane (tilted ellipse) */}
      <ellipse cx="24" cy="24" rx="22" ry="9" fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.55" transform="rotate(-18 24 24)"/>
      {/* equatorial ring */}
      <ellipse cx="24" cy="24" rx="9" ry="22" fill="none" stroke="currentColor" strokeWidth="1.25" opacity="0.85" transform="rotate(-18 24 24)"/>
      {/* core */}
      <circle cx="24" cy="24" r="3.2" fill="#6FE4F3"/>
      {/* single bright satellite */}
      <circle cx="43" cy="18" r="1.6" fill="#6FE4F3"/>
    </g>
    <text x="58" y="24"
      fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif'
      fontWeight="700" fontSize="13" letterSpacing="0.22em"
      fill="currentColor">DEEP SPACE</text>
    <text x="58" y="42"
      fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif'
      fontWeight="700" fontSize="13" letterSpacing="0.22em"
      fill="currentColor">PHARMA</text>
    <text x="178" y="17"
      fontFamily='"Helvetica Neue", Helvetica, Arial, sans-serif'
      fontSize="8" opacity="0.65" fill="currentColor">®</text>
  </svg>
);

// Stellaria capsule — reference photo, displayed on dark starfield as hero product shot.
const StellariaCapsule = ({ width = 320, style }) => (
  <img
    src={"assets/stellaria-capsule.png?v=7"}
    alt="Stellaria capsule"
    width={width}
    style={{
      display: "block",
      width,
      height: "auto",
      filter: "drop-shadow(0 18px 40px rgba(111,228,243,0.18)) drop-shadow(0 2px 10px rgba(0,0,0,0.4))",
      ...style,
    }}
  />
);

// ---- Benefit icons — thin-line SVG, monochrome via currentColor ----
// All 48×48 viewBox, currentColor stroke 1.5, no fills. Designed for scale to 28–56px.

const IconHomeostasis = ({ size = 44, color = "#6FE4F3" }) => (
  <svg viewBox="0 0 48 48" width={size} height={size} style={{ color, display: "block" }} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {/* concentric — homeostatic balance */}
    <circle cx="24" cy="24" r="18" opacity="0.35"/>
    <circle cx="24" cy="24" r="11" opacity="0.6"/>
    {/* oscilloscope wave through center */}
    <path d="M 4 24 H 14 L 17 18 L 20 30 L 23 22 L 26 26 L 29 20 L 32 28 L 35 24 H 44"/>
    {/* cross-hair dots at cardinal points */}
    <circle cx="24" cy="6"  r="1.3" fill="currentColor"/>
    <circle cx="24" cy="42" r="1.3" fill="currentColor"/>
  </svg>
);

const IconWakeClarity = ({ size = 44, color = "#6FE4F3" }) => (
  <svg viewBox="0 0 48 48" width={size} height={size} style={{ color, display: "block" }} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {/* sunrise arc over horizon — "wake clear" */}
    <line x1="3" y1="34" x2="45" y2="34"/>
    <path d="M 10 34 A 14 14 0 0 1 38 34"/>
    {/* rising rays */}
    <line x1="24" y1="6"  x2="24" y2="12"/>
    <line x1="10" y1="14" x2="14" y2="18"/>
    <line x1="38" y1="14" x2="34" y2="18"/>
    <line x1="4"  y1="24" x2="9"  y2="24"/>
    <line x1="44" y1="24" x2="39" y2="24"/>
    {/* focal dot */}
    <circle cx="24" cy="34" r="1.6" fill="currentColor"/>
  </svg>
);

const IconFleetTested = ({ size = 44, color = "#6FE4F3" }) => (
  <svg viewBox="0 0 48 48" width={size} height={size} style={{ color, display: "block" }} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {/* shield with checkmark — fleet-tested / cleared */}
    <path d="M 24 4 L 40 10 V 24 C 40 33 33 40 24 44 C 15 40 8 33 8 24 V 10 Z"/>
    <path d="M 17 24 L 22 29 L 32 19" />
    {/* top center star point */}
    <circle cx="24" cy="4" r="1.3" fill="currentColor"/>
  </svg>
);

const BenefitIcons = [IconHomeostasis, IconWakeClarity, IconFleetTested];

const Placeholder = ({ width = "100%", height = 120, label = "PHOTO PLACEHOLDER", tone = "dark" }) => {
  const isDark = tone === "dark";
  const bg = isDark ? "#0B1426" : "#EEF1F7";
  const stripe = isDark ? "rgba(234,239,248,0.06)" : "rgba(11,20,38,0.06)";
  const border = isDark ? "rgba(234,239,248,0.22)" : "rgba(11,20,38,0.2)";
  const fg = isDark ? "#D6DCEB" : "#2A3350";
  return (
    <div style={{
      width, height,
      background: `repeating-linear-gradient(135deg, ${stripe} 0 8px, transparent 8px 16px), ${bg}`,
      border: `1px dashed ${border}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: fg,
      fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
      fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase"
    }}>{label}</div>
  );
};

Object.assign(window, {
  StellariaWordmark, DSPLockup, StellariaCapsule, Placeholder,
  IconHomeostasis, IconWakeClarity, IconFleetTested, BenefitIcons,
});
