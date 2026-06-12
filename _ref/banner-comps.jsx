// ============================================================
// 300×600 ANIMATED HTML5 BANNER AD — fixed ISI bottom half
// Top half (300×300) animates across 3 frames; bottom half is static ISI.
// ============================================================

let bc, bIsi;
const _hydrateCopy = () => { bc = window.STELLARIA_COPY.banner; bIsi = window.STELLARIA_COPY.isi; };

const ANIM_H = 300;
const ISI_H = 300;

const BannerShell = ({ children, label, sublabel }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <div style={{
      width: 300, height: 600, position: "relative",
      background: "var(--ds-obsidian-900)",
      border: "1px solid var(--ds-obsidian-600)",
      color: "var(--ds-ice-100)",
      fontFamily: "var(--ds-font-body)",
      overflow: "hidden",
    }}>
      {children}
    </div>
    <div>
      <div style={{
        fontFamily: "var(--ds-font-mono)", fontSize: 10,
        letterSpacing: "0.16em", textTransform: "uppercase",
        color: "var(--ds-plasma-500)", marginBottom: 4
      }}>{label}</div>
      <div style={{ fontSize: 12, color: "var(--ds-ice-200)", lineHeight: 1.5, maxWidth: 300 }}>
        {sublabel}
      </div>
      <div style={{
        marginTop: 4, fontFamily: "var(--ds-font-mono)", fontSize: 10,
        color: "var(--ds-ice-400)", letterSpacing: "0.14em"
      }}>300 × 600</div>
    </div>
  </div>
);

// ---- Fixed ISI bottom half ----
const ISIPanel = () => (
  <div style={{
    position: "absolute", left: 0, right: 0, top: ANIM_H, height: ISI_H,
    background: "var(--ds-obsidian-800)",
    borderTop: "1px solid var(--ds-plasma-500)",
    display: "flex", flexDirection: "column",
  }}>
    <div style={{
      padding: "10px 14px",
      borderBottom: "1px solid var(--ds-obsidian-600)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <div style={{
        fontFamily: "var(--ds-font-mono)", fontSize: 9,
        letterSpacing: "0.16em", textTransform: "uppercase",
        color: "var(--ds-plasma-500)",
      }}>Important Safety Information</div>
      <div style={{
        fontFamily: "var(--ds-font-mono)", fontSize: 8,
        color: "var(--ds-ice-400)", letterSpacing: "0.12em"
      }}>Scroll ▼</div>
    </div>

    <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
      {/* Scroll thumb */}
      <div style={{ position: "absolute", right: 4, top: 8, bottom: 8, width: 2, background: "rgba(234,239,248,0.08)" }}/>
      <div style={{ position: "absolute", right: 4, top: 60, width: 2, height: 50, background: "var(--ds-plasma-500)" }}/>

      <div style={{ padding: "10px 14px 10px 12px" }}>
        <div style={{
          fontFamily: "var(--ds-font-mono)", fontSize: 8,
          letterSpacing: "0.14em", textTransform: "uppercase",
          color: "var(--ds-signal-warn)", marginBottom: 6,
          display: "flex", alignItems: "center", gap: 5,
        }}>
          <span style={{ display: "inline-block", width: 5, height: 5, background: "var(--ds-signal-warn)", transform: "rotate(45deg)" }}/>
          Boxed Warning
        </div>
        <div style={{ fontSize: 10, color: "var(--ds-ice-100)", lineHeight: 1.5, marginBottom: 10 }}>
          Ion drive co-exposure within 6 hours of Stellaria administration has been associated with prolonged QT interval and, in rare cases, Torsades-class arrhythmia during cryo-induction.
        </div>
        <div style={{
          fontFamily: "var(--ds-font-display)", fontWeight: 500,
          fontSize: 11, color: "var(--ds-ice-050)", marginBottom: 4
        }}>Indication</div>
        <div style={{ fontSize: 10, color: "var(--ds-ice-200)", lineHeight: 1.5, marginBottom: 8 }}>
          Stellaria is indicated as hibernation-assist therapy in licensed deep-space personnel ≥ 21 years undergoing planned cryo-induction on missions of 90 days or longer.
        </div>
        <div style={{
          fontFamily: "var(--ds-font-display)", fontWeight: 500,
          fontSize: 11, color: "var(--ds-ice-050)", marginBottom: 4
        }}>Contraindications</div>
        <div style={{ fontSize: 10, color: "var(--ds-ice-200)", lineHeight: 1.5 }}>
          Known hypersensitivity to morphanidine-C; active cryo-sensitization syndrome (CSS); uncorrected Grade II telomeric instability; Class-III temporal stabilizers…
        </div>
      </div>

      <div style={{
        position: "absolute", left: 0, right: 0, bottom: 0, height: 40,
        background: "linear-gradient(to bottom, rgba(11,20,38,0) 0%, rgba(11,20,38,0.95) 85%)",
        pointerEvents: "none",
      }}/>
    </div>

    <div style={{
      padding: "6px 14px",
      borderTop: "1px solid var(--ds-obsidian-600)",
      fontFamily: "var(--ds-font-mono)", fontSize: 8,
      letterSpacing: "0.14em", textTransform: "uppercase",
      color: "var(--ds-ice-400)",
      display: "flex", justifyContent: "space-between",
    }}>
      <span>STL-PI-2095-03</span>
      <span>Rx Only</span>
    </div>
  </div>
);

// ---- Top chrome (inside animated half) ----
const TopChrome = () => (
  <div style={{
    position: "absolute", top: 10, left: 12, right: 12,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    zIndex: 3,
  }}>
    <StellariaWordmark width={110} />
    <div style={{
      fontFamily: "var(--ds-font-mono)", fontSize: 8,
      letterSpacing: "0.16em", textTransform: "uppercase",
      color: "var(--ds-ice-200)",
      border: "1px solid var(--ds-obsidian-600)",
      padding: "2px 6px",
    }}>
      {bc.eyebrow}
    </div>
  </div>
);

// ---- FRAME 1 — Big heavy text, no pill ----
// Persistent product label — top-left on every frame
const ProductLabel = () => (
  <div style={{
    position: "absolute", left: 16, top: 54,
    fontFamily: "var(--ds-font-mono)", fontSize: 9,
    letterSpacing: "0.16em", textTransform: "uppercase",
    color: "var(--ds-plasma-500)",
  }}>
    Stellaria™ · morphanidine-C 12 mg
  </div>
);

// Persistent CTA — bottom-right on frames 2 & 3
const PersistentCTA = () => (
  <div style={{ position: "absolute", right: 16, bottom: 14 }}>
    <div style={{
      display: "inline-flex", alignItems: "center",
      height: 30, padding: "0 14px",
      background: "var(--ds-plasma-500)",
      color: "var(--ds-obsidian-900)",
      fontSize: 11, fontWeight: 700, letterSpacing: "0.02em",
    }}>
      Learn more
    </div>
  </div>
);

const BannerFrame1 = () => (
  <BannerShell
    label="Frame 01 · Statement"
    sublabel="Opens the loop. A bold statement fills the region — no capsule yet. Type enters and holds long enough to read.">
    <div className="ds-starfield" style={{ position: "absolute", left: 0, right: 0, top: 0, height: ANIM_H, overflow: "hidden" }}>
      <TopChrome />
      <ProductLabel />
      <div style={{
        position: "absolute", left: 16, right: 16, top: 78, bottom: 16,
        display: "flex", flexDirection: "column", justifyContent: "center",
      }}>
        <div style={{
          fontFamily: "var(--ds-font-display)",
          fontSize: 32, fontWeight: 900,
          letterSpacing: "-0.045em", lineHeight: 0.92,
          color: "var(--ds-ice-050)",
          textWrap: "balance",
        }}>
          The only support pill for interstellar crew.
        </div>
      </div>
    </div>
    <ISIPanel />
  </BannerShell>
);

// ---- FRAME 2 — Headline above pill, pill centered, CTA bottom-right ----
const BannerFrame2 = () => (
  <BannerShell
    label="Frame 02 · Benefit + CTA"
    sublabel="Frame 1 swaps out for Frame 2. Capsule enters centered, slightly behind the copy. Holds long enough to read; CTA settles in after the motion lands.">
    <div className="ds-starfield" style={{ position: "absolute", left: 0, right: 0, top: 0, height: ANIM_H, overflow: "hidden" }}>
      <TopChrome />
      <ProductLabel />

      {/* Headline above the capsule */}
      <div style={{ position: "absolute", left: 16, right: 16, top: 82 }}>
        <div style={{
          fontFamily: "var(--ds-font-display)", fontSize: 18, fontWeight: 700,
          letterSpacing: "-0.02em", lineHeight: 1.08, color: "var(--ds-ice-050)",
          textWrap: "balance",
        }}>{bc.frame2Headline}</div>
      </div>

      {/* Capsule centered below headline */}
      <div style={{
        position: "absolute", left: "50%", top: 158,
        transform: "translateX(-50%)",
      }}>
        <StellariaCapsule width={140} />
      </div>

      {/* Sub below capsule */}
      <div style={{ position: "absolute", left: 16, right: 16, bottom: 54 }}>
        <div style={{
          fontSize: 10.5, color: "var(--ds-ice-200)", lineHeight: 1.4,
        }}>{bc.frame2Sub}</div>
      </div>

      <PersistentCTA />
    </div>
    <ISIPanel />
  </BannerShell>
);

// ---- FRAME 3 — Pill small & right, stat on left, persistent CTA ----
const BannerFrame3 = () => (
  <BannerShell
    label="Frame 03 · Claim + CTA"
    sublabel="Capsule stays on screen — shrinks and glides to the right while the stat takes the left. 412 counts up. Final hold, no loop.">
    <div className="ds-starfield" style={{ position: "absolute", left: 0, right: 0, top: 0, height: ANIM_H, overflow: "hidden" }}>
      <TopChrome />
      <ProductLabel />

      {/* Capsule small, right side */}
      <div style={{
        position: "absolute", right: -14, top: 92,
      }}>
        <StellariaCapsule width={120} />
      </div>

      {/* Stat + label, top-left */}
      <div style={{ position: "absolute", left: 16, top: 84 }}>
        <div style={{
          fontFamily: "var(--ds-font-display)", fontWeight: 800,
          fontSize: 60, color: "var(--ds-plasma-500)",
          letterSpacing: "-0.04em", lineHeight: 0.9,
        }}>412</div>
        <div style={{
          fontFamily: "var(--ds-font-mono)", fontSize: 9,
          letterSpacing: "0.18em", textTransform: "uppercase",
          color: "var(--ds-ice-200)", marginTop: 6,
        }}>Pilots studied</div>
      </div>

      {/* Sub-headline below the stat */}
      <div style={{ position: "absolute", left: 16, right: 16, top: 196 }}>
        <div style={{
          fontFamily: "var(--ds-font-display)", fontSize: 14, fontWeight: 700,
          letterSpacing: "-0.01em", lineHeight: 1.2, color: "var(--ds-ice-050)",
          textWrap: "balance",
        }}>{bc.frame3Headline}</div>
        <div style={{
          marginTop: 4,
          fontSize: 10, color: "var(--ds-ice-200)", lineHeight: 1.4,
        }}>{bc.frame3Sub}</div>
      </div>

      <PersistentCTA />
    </div>
    <ISIPanel />
  </BannerShell>
);

// ---- Transition annotation card ----
const BannerTransitions = () => (
  <div style={{
    background: "var(--ds-obsidian-800)",
    border: "1px solid var(--ds-obsidian-600)",
    padding: 24, width: 420,
  }}>
    <div style={{
      fontFamily: "var(--ds-font-mono)", fontSize: 10,
      letterSpacing: "0.16em", textTransform: "uppercase",
      color: "var(--ds-ice-200)", marginBottom: 16,
    }}>Motion Directives · For Designers &amp; Devs</div>

    {/* Overview */}
    <div style={{ fontSize: 12, color: "var(--ds-ice-100)", lineHeight: 1.55, marginBottom: 18 }}>
      Only the <strong style={{ color: "var(--ds-ice-050)" }}>top 300 × 300 region</strong> animates.
      The bottom 300 × 300 ISI panel is static and always visible.
      Plays through F1 → F2 → F3 once, then holds on Frame 3.
      <span style={{ display: "block", marginTop: 6, color: "var(--ds-ice-200)", fontSize: 11 }}>
        Exact durations, easings, delays, and motion offsets are open — pick what reads well and feels on-brand. Industry constraints (IAB-style runtime and loop limits) should inform your choices.
      </span>
    </div>

    {/* Frame sequence — proportions only, no timecodes */}
    <div style={{ marginBottom: 18 }}>
      <div style={{ position: "relative", height: 28, background: "var(--ds-obsidian-900)", border: "1px solid var(--ds-obsidian-600)" }}>
        <div style={{ position: "absolute", left: "0%",  width: "33.3%", top: 0, bottom: 0, background: "rgba(111,228,243,0.18)", borderRight: "1px solid var(--ds-plasma-500)" }}/>
        <div style={{ position: "absolute", left: "33.3%", width: "33.3%", top: 0, bottom: 0, background: "rgba(111,228,243,0.10)", borderRight: "1px solid var(--ds-plasma-500)" }}/>
        <div style={{ position: "absolute", left: "66.6%", width: "33.4%", top: 0, bottom: 0, background: "rgba(111,228,243,0.18)" }}/>
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "space-around",
          fontFamily: "var(--ds-font-mono)", fontSize: 10, color: "var(--ds-ice-050)",
          pointerEvents: "none",
        }}>
          <span>F1</span><span>F2</span><span>F3</span>
        </div>
      </div>
      <div style={{
        display: "flex", justifyContent: "space-between",
        fontFamily: "var(--ds-font-mono)", fontSize: 9,
        color: "var(--ds-ice-400)", letterSpacing: "0.1em", marginTop: 6,
        textTransform: "uppercase",
      }}>
        <span>Open</span><span>Transition</span><span>Transition</span><span>End</span>
      </div>
    </div>

    {/* Per-phase directives — no times, no per-property ms */}
    {[
      {
        k: "Frame 1 · enter and hold",
        plain: "A bold statement rises into view — no capsule yet. Pure type holds the region. Give the reader enough time to take it in before the first transition.",
        directives: ["Headline enters with a small vertical lift + fade", "Supporting label follows the headline, not simultaneously", "Hold long enough to read"],
      },
      {
        k: "Frame 1 → Frame 2",
        plain: "Frame 1 leaves the top of the 300 × 300 window while Frame 2 takes its place from below. Slot-machine-style vertical swap.",
        directives: ["Vertical slide for both frames", "Use a single decelerating ease across the move", "Avoid linear motion"],
      },
      {
        k: "Frame 2 · enter and hold",
        plain: "Capsule centers itself; headline + sub sit around it. The CTA settles in after the transition lands, not during it.",
        directives: ["Capsule enters with a subtle scale + fade", "Stagger CTA in after the main motion resolves", "Hold long enough to read"],
      },
      {
        k: "Frame 2 → Frame 3",
        plain: "Capsule stays on screen this time — it scales down and glides to the right while the headline/sub crossfade out and the stat takes the left. CTA does not move.",
        directives: ["Capsule transforms in place (scale + horizontal offset)", "Crossfade copy in/out", "CTA remains pinned"],
      },
      {
        k: "Frame 3 · enter and hold",
        plain: "The 412 counts up from zero. Sub-headline fades in after the count begins.",
        directives: ["Count-up on the stat (number animates 0 → 412)", "Sub-headline staggered after the count starts", "Final hold — no loop"],
      },
    ].map((x, i) => (
      <div key={i} style={{
        padding: "12px 0",
        borderTop: "1px solid var(--ds-obsidian-600)",
      }}>
        <div style={{ marginBottom: 6 }}>
          <div style={{
            fontFamily: "var(--ds-font-display)", fontSize: 12, fontWeight: 700,
            color: "var(--ds-ice-050)", letterSpacing: "-0.005em",
          }}>{x.k}</div>
        </div>
        <div style={{ fontSize: 11, color: "var(--ds-ice-100)", lineHeight: 1.55, marginBottom: 8 }}>
          {x.plain}
        </div>
        <ul style={{
          margin: 0, paddingLeft: 16, fontSize: 11,
          color: "var(--ds-ice-200)", lineHeight: 1.55,
        }}>
          {x.directives.map((d, j) => (
            <li key={j} style={{ marginBottom: 2 }}>{d}</li>
          ))}
        </ul>
      </div>
    ))}

    {/* Implementation note */}
    <div style={{
      marginTop: 14, paddingTop: 14,
      borderTop: "1px solid var(--ds-obsidian-600)",
      fontSize: 11, color: "var(--ds-ice-200)", lineHeight: 1.55,
    }}>
      <div style={{
        fontFamily: "var(--ds-font-mono)", fontSize: 9, letterSpacing: "0.16em",
        textTransform: "uppercase", color: "var(--ds-ice-400)", marginBottom: 6,
      }}>Implementation notes</div>
      <div style={{ marginBottom: 5 }}>
        <strong style={{ color: "var(--ds-ice-050)", fontWeight: 500 }}>Easing.</strong>{" "}
        Pick a single decelerating curve and reuse it across every transition so the motion feels like one voice. Avoid linear unless you have a reason.
      </div>
      <div style={{ marginBottom: 5 }}>
        <strong style={{ color: "var(--ds-ice-050)", fontWeight: 500 }}>Timing.</strong>{" "}
        Specific durations and delays are intentionally left open. Hold long enough to read, transition fast enough to feel responsive, and respect total-runtime expectations for the format.
      </div>
      <div>
        <strong style={{ color: "var(--ds-ice-050)", fontWeight: 500 }}>Performance &amp; accessibility.</strong>{" "}
        Animate transforms and opacity rather than layout properties. Provide a sensible fallback for{" "}
        <code style={{ fontFamily: "var(--ds-font-mono)", fontSize: 10, color: "var(--ds-plasma-500)" }}>prefers-reduced-motion</code>.
      </div>
    </div>
  </div>
);

const BannerSection = () => {
  _hydrateCopy();
  return (
  <div style={{
    padding: "16px 48px 48px",
    background: "var(--ds-obsidian-900)",
  }}>
    <div style={{ marginBottom: 32 }}>
      <div className="ds-eyebrow" style={{ marginBottom: 6, color: "var(--ds-plasma-500)" }}>Deliverable 01 · Banner ad</div>
      <h3 style={{
        fontFamily: "var(--ds-font-display)", fontSize: 24, fontWeight: 700,
        letterSpacing: "-0.01em", color: "var(--ds-ice-050)", margin: 0, lineHeight: 1.1
      }}>Design comp &amp; motion directives</h3>
    </div>

    <div style={{ display: "flex", flexWrap: "wrap", gap: 40, alignItems: "flex-start" }}>
      <BannerFrame1 />
      <BannerFrame2 />
      <BannerFrame3 />
      <BannerTransitions />
    </div>
  </div>
  );
};

window.BannerSection = BannerSection;
