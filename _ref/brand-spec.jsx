// ============================================================
// BRAND & DESIGN TOKENS SPEC PANEL
// Colors + Typography only (spacing + CTA card removed)
// ============================================================

const brandStyles = {
  section: { padding: "48px 48px 64px", background: "var(--ds-obsidian-900)" },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 },
  grid3: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 },
  card: {
    background: "var(--ds-obsidian-800)",
    border: "1px solid var(--ds-obsidian-600)",
    padding: 24,
  },
  cardTitle: {
    fontFamily: "var(--ds-font-mono)",
    fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase",
    color: "var(--ds-ice-200)", marginBottom: 20,
  },
};

const Swatch = ({ name, hex, usage, fg = "#EAEFF8" }) => (
  <div style={{
    background: hex, color: fg, padding: "20px 16px",
    border: "1px solid var(--ds-obsidian-600)",
    display: "flex", flexDirection: "column", justifyContent: "space-between",
    minHeight: 120,
  }}>
    <div style={{
      fontFamily: "var(--ds-font-mono)", fontSize: 10,
      letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.95
    }}>{name}</div>
    <div>
      <div style={{ fontFamily: "var(--ds-font-mono)", fontSize: 13, marginBottom: 4, opacity: 0.95 }}>{hex}</div>
      <div style={{ fontSize: 11, opacity: 0.9, lineHeight: 1.4 }}>{usage}</div>
    </div>
  </div>
);

const TypeRow = ({ label, size, weight, sample, tracking = 0 }) => (
  <div style={{
    display: "grid", gridTemplateColumns: "160px 1fr",
    gap: 24, alignItems: "baseline",
    padding: "16px 0", borderBottom: "1px solid var(--ds-obsidian-600)"
  }}>
    <div>
      <div style={{
        fontFamily: "var(--ds-font-mono)", fontSize: 10,
        letterSpacing: "0.14em", textTransform: "uppercase",
        color: "var(--ds-ice-200)", marginBottom: 4
      }}>{label}</div>
      <div style={{
        fontFamily: "var(--ds-font-mono)", fontSize: 11, color: "var(--ds-ice-400)"
      }}>{size}/{weight}</div>
    </div>
    <div style={{
      fontFamily: 'var(--ds-font-display)', fontSize: parseInt(size), fontWeight: weight,
      letterSpacing: tracking, color: "var(--ds-ice-050)", lineHeight: 1.1
    }}>{sample}</div>
  </div>
);

// ============================================================
// IDENTITY · MARKS — compact strip: wordmark, parent lockup, capsule
// ============================================================
const IdentitySystem = () => (
  <div style={{ padding: "16px 48px 32px", background: "var(--ds-obsidian-900)" }}>
    <div style={{ marginBottom: 16 }}>
      <div className="ds-eyebrow" style={{ marginBottom: 6, color: "var(--ds-plasma-500)" }}>Identity · Marks</div>
      <h3 style={{
        fontFamily: "var(--ds-font-display)", fontSize: 22, fontWeight: 700,
        letterSpacing: "-0.01em", color: "var(--ds-ice-050)", margin: 0, lineHeight: 1.1
      }}>Wordmark, parent-brand lockup, product capsule</h3>
    </div>

    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1.2fr",
      gap: 16,
    }}>
      <div style={{
        background: "var(--ds-obsidian-800)",
        border: "1px solid var(--ds-obsidian-600)",
        padding: 14,
      }}>
        <div style={{ ...brandStyles.cardTitle, marginBottom: 10 }}>Stellaria Wordmark</div>
        <div style={{
          padding: "18px 12px", background: "var(--ds-obsidian-900)",
          border: "1px solid var(--ds-obsidian-600)",
          display: "flex", alignItems: "center", justifyContent: "center",
          minHeight: 96,
        }}>
          <StellariaWordmark width={200} />
        </div>
      </div>

      <div style={{
        background: "var(--ds-obsidian-800)",
        border: "1px solid var(--ds-obsidian-600)",
        padding: 14,
      }}>
        <div style={{ ...brandStyles.cardTitle, marginBottom: 10 }}>Deep Space Pharma Lockup</div>
        <div style={{
          padding: "18px 12px", background: "var(--ds-obsidian-900)",
          border: "1px solid var(--ds-obsidian-600)",
          display: "flex", alignItems: "center", justifyContent: "center",
          minHeight: 96,
        }}>
          <DSPLockup width={170} />
        </div>
      </div>

      <div style={{
        background: "var(--ds-obsidian-800)",
        border: "1px solid var(--ds-obsidian-600)",
        padding: 14,
      }}>
        <div style={{ ...brandStyles.cardTitle, marginBottom: 10 }}>Stellaria Capsule</div>
        <div className="ds-starfield" style={{
          padding: 8, border: "1px solid var(--ds-obsidian-600)",
          display: "flex", alignItems: "center", justifyContent: "center",
          minHeight: 96,
        }}>
          <StellariaCapsule width={240} />
        </div>
      </div>
    </div>
  </div>
);

// ============================================================
// IDENTITY · TOKENS — colors, typography, downloadable source assets
// ============================================================
const BrandReference = () => (
  <div style={{ padding: "16px 48px 32px", background: "var(--ds-obsidian-900)" }}>
    <div style={{ marginBottom: 24 }}>
      <div className="ds-eyebrow" style={{ marginBottom: 6, color: "var(--ds-plasma-500)" }}>Identity · Tokens &amp; source</div>
      <h3 style={{
        fontFamily: "var(--ds-font-display)", fontSize: 22, fontWeight: 700,
        letterSpacing: "-0.01em", color: "var(--ds-ice-050)", margin: 0, lineHeight: 1.1
      }}>Colors, typography &amp; source assets</h3>
    </div>

    {/* Colors */}
    <div style={{ ...brandStyles.card, marginBottom: 32 }}>
      <div style={brandStyles.cardTitle}>Color Tokens</div>
      <div style={{ ...brandStyles.grid3, marginBottom: 24 }}>
        <Swatch name="Obsidian 900" hex="#05070C" usage="Primary background." />
        <Swatch name="Obsidian 800" hex="#0B1426" usage="Surface. Cards, email body." />
        <Swatch name="Obsidian 700" hex="#152341" usage="Raised surface." />
      </div>
      <div style={{ ...brandStyles.grid3, marginBottom: 24 }}>
        <Swatch name="Ice 050" hex="#F5F7FB" usage="Headlines." fg="#0B1426" />
        <Swatch name="Ice 200" hex="#D6DCEB" usage="Body on dark." fg="#0B1426" />
        <Swatch name="Ice 400" hex="#98A3BA" usage="Meta / captions." fg="#0B1426" />
      </div>
      <div style={{ ...brandStyles.grid3 }}>
        <Swatch name="Plasma 500" hex="#6FE4F3" usage="Signature accent. CTAs, rim glow." fg="#05070C" />
        <Swatch name="Paper 050" hex="#FBFCFE" usage="Light surface fallback." fg="#0B1426" />
        <Swatch name="Signal Warn" hex="#FFC75A" usage="Boxed Warning rule only." fg="#05070C" />
      </div>
    </div>

    {/* Typography */}
    <div style={{ ...brandStyles.card, marginBottom: 32 }}>
      <div style={brandStyles.cardTitle}>Typography</div>
      <div style={{ marginBottom: 16, fontSize: 13, color: "var(--ds-ice-200)", lineHeight: 1.55 }}>
        Single family, web-safe: <strong style={{ color: "var(--ds-ice-050)" }}>Helvetica Neue</strong> → Helvetica, Arial, sans-serif.
        Monospace captions: system ui-monospace → SFMono, Menlo, Consolas.
      </div>
      <TypeRow label="Display 3xl" size="48px" weight="500" sample="Clarity on arrival." tracking="-0.02em" />
      <TypeRow label="Display 2xl" size="36px" weight="500" sample="Cryo-ready. Wake clear." tracking="-0.02em" />
      <TypeRow label="Heading xl"  size="28px" weight="500" sample="Zero post-thaw hangover." tracking="-0.01em" />
      <TypeRow label="Heading lg"  size="21px" weight="500" sample="Homeostatic support" />
      <TypeRow label="Body md"     size="17px" weight="400" sample="For licensed deep-space personnel." />
      <TypeRow label="Body base"   size="15px" weight="400" sample="Stellaria (morphanidine-C) 12 mg tablets." />
      <TypeRow label="Body sm"     size="13px" weight="400" sample="Please see full prescribing information." />
    </div>

    {/* Source assets — downloadable raw files */}
    <AssetManifest />
  </div>
);

// ------------------------------------------------------------
// Source Assets manifest — raw files available for download
// ------------------------------------------------------------

const ASSET_MANIFEST = [
  { file: "stellaria-wordmark.svg",       kind: "SVG", desc: "Stellaria wordmark \u2014 scalable, single color via currentColor." },
  { file: "deep-space-pharma-lockup.svg", kind: "SVG", desc: "Parent brand lockup (Deep Space Pharma)." },
  { file: "stellaria-capsule.png",        kind: "PNG", desc: "Product capsule \u2014 hero and banner imagery." },
  { file: "tokens.css",                   kind: "CSS", desc: "Design tokens: colors, typography, UI motion." },
  { file: "copy.js",                      kind: "JS",  desc: "Approved copy deck \u2014 banner, email, ISI." },
];

const fmtSize = (bytes) => {
  if (!bytes || bytes < 0) return "";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
};

const AssetRow = ({ file, kind, desc, size, isLast }) => (
  <div style={{
    display: "grid",
    gridTemplateColumns: "56px minmax(240px, 1.2fr) 2fr 92px 150px",
    gap: 20,
    alignItems: "center",
    padding: "16px 0",
    borderBottom: isLast ? "none" : "1px solid var(--ds-obsidian-600)",
  }}>
    <div style={{
      fontFamily: "var(--ds-font-mono)", fontSize: 10,
      letterSpacing: "0.16em", color: "var(--ds-plasma-500)",
      border: "1px solid var(--ds-plasma-500)",
      padding: "3px 0", textAlign: "center",
    }}>{kind}</div>

    <div style={{
      fontFamily: "var(--ds-font-mono)", fontSize: 13,
      color: "var(--ds-ice-050)", wordBreak: "break-all",
    }}>assets/{file}</div>

    <div style={{
      fontSize: 12, color: "var(--ds-ice-400)", lineHeight: 1.5,
    }}>{desc}</div>

    <div style={{
      fontFamily: "var(--ds-font-mono)", fontSize: 11,
      color: "var(--ds-ice-200)", textAlign: "right",
    }}>{size ? fmtSize(size) : "\u2014"}</div>

    <a
      className="ds-btn"
      href={`assets/${file}`}
      download
      style={{ justifySelf: "end", height: 36 }}
    >
      Download
      <span aria-hidden style={{ marginLeft: 2, fontSize: 14, lineHeight: 1 }}>↓</span>
    </a>
  </div>
);

const AssetManifest = () => {
  const [sizes, setSizes] = React.useState({});

  React.useEffect(() => {
    let cancelled = false;
    ASSET_MANIFEST.forEach(async (a) => {
      try {
        const r = await fetch(`assets/${a.file}`, { method: "HEAD" });
        const len = parseInt(r.headers.get("content-length") || "0", 10);
        if (!cancelled && len) {
          setSizes((prev) => ({ ...prev, [a.file]: len }));
        }
      } catch (_) { /* offline / file:// — leave size as em-dash */ }
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <div id="assets" style={brandStyles.card}>
      <div style={{
        ...brandStyles.cardTitle,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        marginBottom: 8,
      }}>
        <span>Source Assets</span>
        <span style={{ color: "var(--ds-ice-400)" }}>Raw files · Click to download</span>
      </div>
      <div style={{
        fontSize: 13, color: "var(--ds-ice-200)", lineHeight: 1.55,
        marginBottom: 16, paddingBottom: 16,
        borderBottom: "1px solid var(--ds-obsidian-600)",
      }}>
        Direct downloads of the working source files used across this deliverable.
        For implementation, hand these to engineering alongside the comps above.
      </div>
      {ASSET_MANIFEST.map((a, i) => (
        <AssetRow
          key={a.file}
          {...a}
          size={sizes[a.file]}
          isLast={i === ASSET_MANIFEST.length - 1}
        />
      ))}
    </div>
  );
};

window.IdentitySystem = IdentitySystem;
window.BrandReference = BrandReference;
