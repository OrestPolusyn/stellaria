// ============================================================
// 600px EMAIL COMP — desktop only
// ============================================================

let ec, isi;
const _hydrateE = () => { ec = window.STELLARIA_COPY.email; isi = window.STELLARIA_COPY.isi; };

const EmailDesktop = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
    <div style={{
      fontFamily: "var(--ds-font-mono)", fontSize: 10,
      letterSpacing: "0.16em", textTransform: "uppercase",
      color: "var(--ds-plasma-500)",
    }}>Email · 600px</div>
    <div style={{ fontSize: 12, color: "var(--ds-ice-200)", lineHeight: 1.5, maxWidth: 520 }}>
      Full-length HCP email, dark palette, Helvetica only.
    </div>

    {/* Inbox chrome strip */}
    <div style={{
      width: 600, background: "var(--ds-paper-100)",
      padding: "12px 20px",
      borderBottom: "1px solid #DDE2EC",
      fontFamily: "var(--ds-font-body)",
      color: "#2A3350",
      display: "flex", flexDirection: "column", gap: 2,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#0B1426" }}>Deep Space Pharma · HCP</div>
        <div style={{ fontSize: 10, color: "#5B6585", fontFamily: "var(--ds-font-mono)" }}>09:42 UTC</div>
      </div>
      <div style={{ fontSize: 13, color: "#0B1426", fontWeight: 500 }}>{ec.subject}</div>
      <div style={{ fontSize: 11, color: "#5B6585", lineHeight: 1.4 }}>{ec.preheader}</div>
    </div>

    <div style={{
      width: 600,
      background: "var(--ds-obsidian-800)",
      border: "1px solid var(--ds-obsidian-600)",
      fontFamily: "var(--ds-font-body)",
      color: "var(--ds-ice-100)",
    }}>
      {/* HERO */}
      <div className="ds-starfield" style={{ padding: "32px 40px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <StellariaWordmark width={170} />
          <div style={{
            fontFamily: "var(--ds-font-mono)", fontSize: 10,
            color: "var(--ds-ice-200)", letterSpacing: "0.14em",
            textTransform: "uppercase",
            border: "1px solid var(--ds-obsidian-600)",
            padding: "4px 8px",
          }}>Rx Only</div>
        </div>

        <div className="ds-eyebrow" style={{ marginBottom: 12 }}>{ec.heroEyebrow}</div>
        <h1 style={{
          fontFamily: "var(--ds-font-display)",
          fontSize: 40, fontWeight: 700, letterSpacing: "-0.02em",
          lineHeight: 1.02, color: "var(--ds-ice-050)", margin: 0,
        }}>{ec.heroHeadline}</h1>
        <div style={{
          marginTop: 14, fontSize: 14, color: "var(--ds-ice-200)", lineHeight: 1.55
        }}>
          Stellaria™ (morphanidine-C) 12 mg tablets — prescription hibernation-assist for long-haul crew.
        </div>

        <div style={{ marginTop: 24, display: "flex", justifyContent: "center" }}>
          <StellariaCapsule width={440} />
        </div>
      </div>

      {/* BODY + CTA */}
      <div style={{ padding: "32px 40px 16px", borderTop: "1px solid var(--ds-obsidian-600)" }}>
        <p style={{ fontSize: 15, color: "var(--ds-ice-100)", lineHeight: 1.6, margin: 0 }}>
          {ec.heroBody}
        </p>
      </div>

      <div style={{ padding: "24px 40px 40px", display: "flex", justifyContent: "center" }}>
        <div style={{
          display: "inline-flex", alignItems: "center",
          height: 44, padding: "0 28px",
          background: "var(--ds-plasma-500)",
          color: "var(--ds-obsidian-900)",
          fontSize: 14, fontWeight: 700, letterSpacing: "0.02em",
        }}>
          Learn more
        </div>
      </div>

      {/* BENEFITS */}
      <div style={{
        padding: "40px 40px 48px",
        borderTop: "1px solid var(--ds-obsidian-600)",
        background: "var(--ds-obsidian-900)",
      }}>
        <div className="ds-eyebrow" style={{ marginBottom: 24 }}>Clinical profile</div>
        {ec.benefits.map((b, i) => {
          const Icon = BenefitIcons[i] || BenefitIcons[0];
          return (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "64px 1fr", gap: 20,
            padding: "22px 0",
            borderTop: "1px solid var(--ds-obsidian-600)",
            alignItems: "flex-start",
          }}>
            <div style={{
              width: 56, height: 56,
              border: "1px solid var(--ds-obsidian-600)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--ds-plasma-500)",
              background: "var(--ds-obsidian-800)",
            }}>
              <Icon size={30} color="currentColor" />
            </div>
            <div>
              <div style={{
                fontFamily: "var(--ds-font-mono)", fontSize: 10,
                letterSpacing: "0.14em", color: "var(--ds-plasma-500)",
                marginBottom: 6,
              }}>{b.label}</div>
              <div style={{
                fontFamily: "var(--ds-font-display)", fontSize: 20, fontWeight: 700,
                letterSpacing: "-0.01em", color: "var(--ds-ice-050)",
                marginBottom: 8, lineHeight: 1.15,
              }}>{b.title}</div>
              <div style={{ fontSize: 14, color: "var(--ds-ice-200)", lineHeight: 1.55 }}>{b.body}</div>
            </div>
          </div>
          );
        })}
      </div>

      {/* REFERENCES */}
      <div style={{ padding: "28px 40px", background: "var(--ds-obsidian-800)", borderTop: "1px solid var(--ds-obsidian-600)" }}>
        <div className="ds-eyebrow" style={{ marginBottom: 14 }}>References</div>
        {ec.references.map((r, i) => (
          <div key={i} style={{ fontSize: 11, color: "var(--ds-ice-200)", lineHeight: 1.5, marginBottom: 8 }}>{r}</div>
        ))}
      </div>

      {/* ISI */}
      <div style={{ padding: "32px 40px", borderTop: "1px solid var(--ds-obsidian-600)", background: "var(--ds-obsidian-900)" }}>
        <div style={{
          border: "1px solid var(--ds-signal-warn)",
          padding: "16px 18px", marginBottom: 24,
        }}>
          <div style={{
            fontFamily: "var(--ds-font-mono)", fontSize: 10,
            letterSpacing: "0.16em", textTransform: "uppercase",
            color: "var(--ds-signal-warn)", marginBottom: 8,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ display: "inline-block", width: 6, height: 6, background: "var(--ds-signal-warn)", transform: "rotate(45deg)" }}/>
            {isi.boxedWarning.title}
          </div>
          <div style={{ fontSize: 12, color: "var(--ds-ice-100)", lineHeight: 1.55 }}>
            {isi.boxedWarning.body}
          </div>
        </div>

        <div className="ds-eyebrow" style={{ marginBottom: 16 }}>Important Safety Information</div>

        {isi.sections.map((s, i) => (
          <div key={i} style={{
            paddingBottom: 14, marginBottom: 14,
            borderBottom: i === isi.sections.length - 1 ? "none" : "1px solid var(--ds-obsidian-600)",
          }}>
            <div style={{
              fontFamily: "var(--ds-font-display)",
              fontSize: s.isFooter ? 12 : 14, fontWeight: 500,
              color: s.isFooter ? "var(--ds-plasma-500)" : "var(--ds-ice-050)",
              marginBottom: s.isFooter ? 0 : 6,
              letterSpacing: "-0.005em",
            }}>{s.heading}</div>
            {s.body && (
              <div style={{ fontSize: 12, color: "var(--ds-ice-200)", lineHeight: 1.55 }}>{s.body}</div>
            )}
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div style={{ padding: "28px 40px 32px", background: "var(--ds-obsidian-800)", borderTop: "1px solid var(--ds-obsidian-600)" }}>
        <div style={{ marginBottom: 18 }}><DSPLockup width={220} /></div>
        <div style={{ fontSize: 11, color: "var(--ds-ice-200)", lineHeight: 1.55, marginBottom: 10 }}>{ec.footerAddress}</div>
        <div style={{ fontSize: 11, color: "var(--ds-ice-400)", lineHeight: 1.55, marginBottom: 14 }}>
          {ec.footerUnsub.split("Unsubscribe")[0]}
          <a href="#" style={{ color: "var(--ds-plasma-500)", textDecoration: "underline" }} onClick={(e)=>e.preventDefault()}>Unsubscribe</a>
          {" or "}
          <a href="#" style={{ color: "var(--ds-plasma-500)", textDecoration: "underline" }} onClick={(e)=>e.preventDefault()}>update preferences</a>.
        </div>
        <div style={{
          fontFamily: "var(--ds-font-mono)", fontSize: 10,
          color: "var(--ds-ice-400)", letterSpacing: "0.12em",
          paddingTop: 14, borderTop: "1px solid var(--ds-obsidian-600)",
        }}>{ec.footerLegal}</div>
      </div>
    </div>
    <div style={{
      fontFamily: "var(--ds-font-mono)", fontSize: 10,
      color: "var(--ds-ice-400)", letterSpacing: "0.14em"
    }}>600px wide</div>
  </div>
);

const EmailSection = () => {
  _hydrateE();
  return (
  <div style={{
    padding: "16px 48px 48px",
    background: "var(--ds-obsidian-900)",
  }}>
    <div style={{ marginBottom: 32 }}>
      <div className="ds-eyebrow" style={{ marginBottom: 6, color: "var(--ds-plasma-500)" }}>Deliverable 02 · Email</div>
      <h3 style={{
        fontFamily: "var(--ds-font-display)", fontSize: 24, fontWeight: 700,
        letterSpacing: "-0.01em", color: "var(--ds-ice-050)", margin: 0, lineHeight: 1.1
      }}>Design comp</h3>
    </div>
    <EmailDesktop />
  </div>
  );
};

window.EmailSection = EmailSection;
