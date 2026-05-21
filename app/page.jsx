export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at top, #f7f1e6 0%, #efe7d6 60%, #e8dfca 100%)",
        color: "#2a2218",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top nav */}
      <header
        style={{
          padding: "1.5rem 2rem",
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(80,60,30,.12)",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: ".75rem" }}>
          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "1.4rem",
              fontStyle: "italic",
              fontWeight: 500,
              letterSpacing: "-.02em",
              margin: 0,
            }}
          >
            Atelier
          </h2>
          <span
            style={{
              fontSize: ".7rem",
              textTransform: "uppercase",
              letterSpacing: ".2em",
              color: "#8a7b62",
            }}
          >
            est. 2026
          </span>
        </div>
        <nav style={{ display: "flex", gap: "1.75rem", fontSize: ".9rem" }}>
          <a href="#work" style={{ color: "#2a2218", textDecoration: "none" }}>
            Work
          </a>
          <a href="#about" style={{ color: "#2a2218", textDecoration: "none" }}>
            About
          </a>
          <a
            href="#contact"
            style={{ color: "#2a2218", textDecoration: "none" }}
          >
            Contact
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "4rem 2rem",
        }}
      >
        <div style={{ maxWidth: 720, textAlign: "center" }}>
          <p
            style={{
              fontSize: ".75rem",
              textTransform: "uppercase",
              letterSpacing: ".25em",
              color: "#a0522d",
              marginBottom: "1.5rem",
            }}
          >
            Now in conversation
          </p>
          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-.03em",
              margin: "0 0 1.5rem",
            }}
          >
            We're <em style={{ fontStyle: "italic" }}>here</em>, whenever
            <br />
            you'd like to talk.
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: 1.6,
              color: "#5c4f3a",
              maxWidth: 540,
              margin: "0 auto 2.5rem",
              fontFamily: "'Fraunces', serif",
            }}
          >
            Questions about a project, a quote, or just curious what we do —
            tap the chat in the corner and someone on our team will answer.
          </p>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: ".6rem",
              padding: ".6rem 1.1rem",
              borderRadius: 999,
              border: "1px solid rgba(80,60,30,.18)",
              background: "rgba(255,252,246,.7)",
              fontSize: ".85rem",
              color: "#5c4f3a",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#a0522d",
                boxShadow: "0 0 8px #a0522d",
              }}
            />
            Live chat — bottom right of your screen
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "1.5rem 2rem",
          borderTop: "1px solid rgba(80,60,30,.12)",
          fontSize: ".8rem",
          color: "#8a7b62",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: ".5rem",
        }}
      >
        <span>© 2026 Atelier. All rights reserved.</span>
        <span style={{ letterSpacing: ".05em" }}>
          Chat powered by Plivo
        </span>
      </footer>
    </main>
  );
}
