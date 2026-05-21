import { useState } from "react";

const S = {
  /* inline style helpers */
  header: (scrolled) => ({
    position: "fixed",
    top: 0, left: 0, right: 0,
    zIndex: 200,
    padding: "20px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: scrolled
      ? "linear-gradient(to bottom,rgba(6,6,9,0.96) 0%,transparent 100%)"
      : "transparent",
    backdropFilter: scrolled ? "blur(8px)" : "none",
    transition: "background 0.6s ease, backdrop-filter 0.6s ease",
  }),
};

export default function Nav({ sections, active, onNav, scrolled }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  return (
    <>
      {/* ── TOP BAR ── */}
      <header style={S.header(scrolled)}>

        {/* Logo */}
        <button
          onClick={() => onNav("opening")}
          style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
        >
          <div style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "16px",
            fontWeight: 600,
            letterSpacing: "0.22em",
            color: "#C9A441",
            lineHeight: 1,
          }}>
            MALL OF AMERICA
          </div>
          <div style={{
            fontSize: "8px",
            letterSpacing: "0.35em",
            color: "rgba(250,250,248,0.35)",
            marginTop: "4px",
          }}>
            THE DESTINATION
          </div>
        </button>

        {/* Desktop nav links */}
        <nav style={{ display: "flex", gap: "28px", alignItems: "center" }}
          className="hidden md:flex">
          {sections.slice(1).map((sec) => {
            const isActive = active === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => onNav(sec.id)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontSize: "9px", letterSpacing: "0.3em",
                  color: isActive ? "#C9A441" : "rgba(250,250,248,0.45)",
                  borderBottom: isActive ? "1px solid rgba(201,164,65,0.5)" : "1px solid transparent",
                  paddingBottom: "2px",
                  transition: "color 0.3s, border-color 0.3s",
                  fontFamily: "DM Sans, sans-serif",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FAFAF8")}
                onMouseLeave={(e) => (e.currentTarget.style.color = isActive ? "#C9A441" : "rgba(250,250,248,0.45)")}
              >
                {sec.short}
              </button>
            );
          })}
        </nav>

        {/* CTA */}
        <button
          onClick={() => onNav("leasing")}
          className="btn-gold hidden md:inline-flex"
          style={{ fontSize: "9px" }}
        >
          <span>PARTNER WITH US</span>
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setOpen(true)}
          style={{
            background: "none", border: "1px solid rgba(201,164,65,0.4)",
            color: "#C9A441", padding: "8px 12px", cursor: "pointer",
            fontSize: "11px", letterSpacing: "0.1em",
          }}
        >
          MENU
        </button>
      </header>

      {/* ── MOBILE OVERLAY ── */}
      {open && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(6,6,9,0.97)",
          zIndex: 300, display: "flex", flexDirection: "column",
          justifyContent: "center", alignItems: "center", gap: "36px",
        }}>
          <button
            onClick={() => setOpen(false)}
            style={{
              position: "absolute", top: "24px", right: "32px",
              background: "none", border: "none", color: "rgba(250,250,248,0.5)",
              fontSize: "20px", cursor: "pointer",
            }}
          >
            ✕
          </button>
          {sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => { onNav(sec.id); setOpen(false); }}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(28px,8vw,42px)",
                fontWeight: 300,
                color: active === sec.id ? "#C9A441" : "rgba(250,250,248,0.7)",
                letterSpacing: "0.05em",
                transition: "color 0.3s",
              }}
            >
              {sec.label}
            </button>
          ))}
        </div>
      )}

      {/* ── RIGHT DOT NAV ── */}
      <div style={{
        position: "fixed", right: "20px", top: "50%",
        transform: "translateY(-50%)",
        zIndex: 100,
        display: "flex", flexDirection: "column", gap: "10px",
        alignItems: "flex-end",
      }}>
        {sections.map((sec) => {
          const isActive = active === sec.id;
          const isHovered = hovered === sec.id;
          return (
            <div key={sec.id} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {(isHovered || isActive) && (
                <span style={{
                  fontSize: "8px", letterSpacing: "0.2em",
                  color: "#C9A441", whiteSpace: "nowrap",
                  animation: "fadeIn 0.2s ease",
                  fontFamily: "DM Sans, sans-serif",
                }}>
                  {sec.short}
                </span>
              )}
              <button
                onClick={() => onNav(sec.id)}
                onMouseEnter={() => setHovered(sec.id)}
                onMouseLeave={() => setHovered(null)}
                title={sec.label}
                style={{
                  width: isActive ? "22px" : "4px",
                  height: "4px",
                  borderRadius: "2px",
                  background: isActive
                    ? "#C9A441"
                    : isHovered
                    ? "rgba(201,164,65,0.5)"
                    : "rgba(250,250,248,0.18)",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  transition: "all 0.4s cubic-bezier(0.23,1,0.32,1)",
                }}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
