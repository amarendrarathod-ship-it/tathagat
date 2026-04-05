import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "Online Services", "Patola Sarees", "Counselling", "Contact"];

const SERVICES = [
  { icon: "🪪", title: "Aadhaar Card", desc: "New enrollment, corrections, address update, reprint & download services." },
  { icon: "💳", title: "PAN Card", desc: "Apply for new PAN, corrections, duplicate PAN, and linking with Aadhaar." },
  { icon: "📘", title: "Passport", desc: "Fresh passport, renewal, Tatkaal, and police verification assistance." },
  { icon: "🏛️", title: "Government Schemes", desc: "PM Awas Yojana, Ration Card, Voter ID, Caste Certificate & more." },
  { icon: "📋", title: "Income Certificate", desc: "Domicile, caste, income certificates from government portals." },
  { icon: "🚗", title: "Driving License", desc: "Apply, renew, or get duplicate driving licence with ease." },
];

const SAREES = [
  {
    name: "Royal Rajkot Patola",
    price: "₹18,500",
    tag: "Bestseller",
    colors: ["#8B1A1A", "#C4922A", "#1A3A8B"],
    pattern: "Double Ikat Geometric",
  },
  {
    name: "Heritage Patan Patola",
    price: "₹34,000",
    tag: "Heritage Weave",
    colors: ["#5B1A8B", "#C4922A", "#1A7A3A"],
    pattern: "Navaratna Bhat",
  },
  {
    name: "Bridal Silk Patola",
    price: "₹52,000",
    tag: "Bridal Collection",
    colors: ["#8B1A3A", "#C4922A", "#FFD700"],
    pattern: "Vohra Gaji",
  },
  {
    name: "Contemporary Patola",
    price: "₹12,000",
    tag: "New Arrival",
    colors: ["#1A6B8B", "#C4922A", "#8B5A1A"],
    pattern: "Ekbhat Modern",
  },
];

const COUNSELLING = [
  {
    icon: "🧠",
    type: "Personal Counselling",
    color: "#7C3AED",
    desc: "Mental wellness, stress, anxiety, relationship issues, self-growth, and personal development guidance.",
    points: ["Stress & Anxiety Management", "Relationship Issues", "Career Confusion", "Self-confidence Building"],
  },
  {
    icon: "🤝",
    type: "Social Counselling",
    color: "#059669",
    desc: "Family conflicts, community issues, social adjustment, and interpersonal relationship support.",
    points: ["Family Disputes", "Social Anxiety", "Community Conflicts", "Youth Guidance"],
  },
  {
    icon: "💰",
    type: "Economic Counselling",
    color: "#D97706",
    desc: "Financial planning, debt management, business advice, and government scheme guidance for livelihood.",
    points: ["Debt Management", "Business Planning", "Govt. Scheme Benefits", "Budget Planning"],
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimSection({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function PatolaPattern({ colors }) {
  return (
    <svg viewBox="0 0 120 80" width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.18 }}>
      {[0, 20, 40, 60, 80, 100].map((x, i) =>
        [0, 20, 40, 60].map((y, j) => (
          <rect key={`${i}-${j}`} x={x + 2} y={y + 2} width="16" height="16"
            fill={colors[(i + j) % colors.length]} rx="2" />
        ))
      )}
      {[0, 40, 80].map((x, i) =>
        [0, 40].map((y, j) => (
          <path key={`d-${i}-${j}`}
            d={`M${x + 10},${y} L${x + 20},${y + 10} L${x + 10},${y + 20} L${x},${y + 10} Z`}
            fill={colors[(i + j + 1) % colors.length]} opacity="0.5" />
        ))
      )}
    </svg>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [counselType, setCounselType] = useState(0);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
    setFormData({ name: "", phone: "", service: "", message: "" });
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#FDFAF5", color: "#1C1008", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Noto+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { scroll-behavior: smooth; }
        .playfair { font-family: 'Playfair Display', Georgia, serif; }
        .noto { font-family: 'Noto Sans', sans-serif; }
        .btn-primary {
          background: linear-gradient(135deg, #B8860B, #DAA520);
          color: #fff;
          border: none;
          padding: 14px 32px;
          border-radius: 4px;
          font-family: 'Noto Sans', sans-serif;
          font-weight: 600;
          font-size: 15px;
          cursor: pointer;
          letter-spacing: 0.05em;
          transition: all 0.3s;
          box-shadow: 0 4px 16px rgba(184,134,11,0.3);
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(184,134,11,0.4); }
        .btn-outline {
          background: transparent;
          color: #B8860B;
          border: 2px solid #B8860B;
          padding: 12px 28px;
          border-radius: 4px;
          font-family: 'Noto Sans', sans-serif;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          letter-spacing: 0.05em;
          transition: all 0.3s;
        }
        .btn-outline:hover { background: #B8860B; color: #fff; }
        .card-hover { transition: transform 0.3s, box-shadow 0.3s; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.12) !important; }
        .nav-link { cursor: pointer; transition: color 0.2s; padding: 6px 0; border-bottom: 2px solid transparent; }
        .nav-link:hover { color: #B8860B; }
        .nav-link.active { color: #B8860B; border-bottom-color: #B8860B; }
        input, select, textarea {
          width: 100%; padding: 12px 16px;
          border: 1.5px solid #DDD5C8; border-radius: 4px;
          font-family: 'Noto Sans', sans-serif; font-size: 14px;
          background: #FFFDF9; color: #1C1008;
          outline: none; transition: border-color 0.2s;
        }
        input:focus, select:focus, textarea:focus { border-color: #B8860B; }
        .tag-badge {
          display: inline-block; padding: 3px 10px;
          background: #FFF3CD; color: #856404;
          border-radius: 20px; font-size: 11px;
          font-family: 'Noto Sans', sans-serif;
          font-weight: 600; letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #F5EFE6; }
        ::-webkit-scrollbar-thumb { background: #B8860B; border-radius: 3px; }
      `}</style>

      {/* ──── NAVBAR ──── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(253,250,245,0.96)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid #E8DFD0",
        padding: "0 5%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 70,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 42, height: 42, borderRadius: "50%",
            background: "linear-gradient(135deg, #B8860B, #DAA520)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: 18, fontWeight: 700,
            fontFamily: "Playfair Display, serif",
          }}>TS</div>
          <div>
            <div className="playfair" style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.2, color: "#1C1008" }}>
              Tathagat Online Service
            </div>
            <div className="noto" style={{ fontSize: 11, color: "#8B7355", letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Surat, Gujarat
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: "flex", gap: 28, alignItems: "center" }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <span key={link}
              className={`noto nav-link ${activeSection === link ? "active" : ""}`}
              style={{ fontSize: 14, fontWeight: 500, color: "#4A3728" }}
              onClick={() => { scrollTo(link.toLowerCase().replace(" ", "-")); setActiveSection(link); }}>
              {link}
            </span>
          ))}
          <button className="btn-primary" style={{ padding: "10px 22px", fontSize: 13 }}
            onClick={() => scrollTo("contact")}>
            Get Help
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", fontSize: 24 }}
          className="hamburger">
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 70, left: 0, right: 0, zIndex: 99,
          background: "#FDFAF5", borderBottom: "1px solid #E8DFD0",
          padding: "16px 5%", display: "flex", flexDirection: "column", gap: 16,
        }}>
          {NAV_LINKS.map(link => (
            <span key={link} className="noto"
              style={{ fontSize: 15, fontWeight: 500, color: "#4A3728", cursor: "pointer", padding: "6px 0", borderBottom: "1px solid #F0E8DC" }}
              onClick={() => { scrollTo(link.toLowerCase().replace(" ", "-")); setActiveSection(link); }}>
              {link}
            </span>
          ))}
        </div>
      )}

      {/* ──── HERO ──── */}
      <section id="home" style={{
        minHeight: "100vh", paddingTop: 70,
        background: "linear-gradient(160deg, #1C1008 0%, #3D2B1F 45%, #5C3D2E 100%)",
        display: "flex", alignItems: "center",
        position: "relative", overflow: "hidden",
      }}>
        {/* decorative */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{
            position: "absolute", width: 600, height: 600, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(184,134,11,0.15) 0%, transparent 70%)",
            top: -200, right: -100,
          }} />
          <div style={{
            position: "absolute", width: 400, height: 400, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(184,134,11,0.08) 0%, transparent 70%)",
            bottom: -100, left: -50,
          }} />
          {/* Patola border top */}
          <svg viewBox="0 0 1200 40" style={{ position: "absolute", bottom: 0, left: 0, right: 0, width: "100%" }} preserveAspectRatio="none">
            <path d="M0,20 Q150,0 300,20 Q450,40 600,20 Q750,0 900,20 Q1050,40 1200,20 L1200,40 L0,40 Z" fill="#FDFAF5" />
          </svg>
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 5%", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <div className="noto" style={{
                display: "inline-block", background: "rgba(184,134,11,0.2)",
                color: "#DAA520", padding: "6px 18px", borderRadius: 20, fontSize: 12,
                letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 24,
                border: "1px solid rgba(184,134,11,0.3)",
              }}>
                🏆 Trusted Online Services · Surat, Gujarat
              </div>
              <h1 className="playfair" style={{
                fontSize: "clamp(36px, 5vw, 62px)", fontWeight: 900,
                color: "#FDFAF5", lineHeight: 1.1, marginBottom: 12,
              }}>
                Tathagat
              </h1>
              <h1 className="playfair" style={{
                fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 400, fontStyle: "italic",
                color: "#DAA520", lineHeight: 1.2, marginBottom: 24,
              }}>
                Online Service
              </h1>
              <p className="noto" style={{
                color: "#C4A882", fontSize: 17, lineHeight: 1.8, marginBottom: 36,
                maxWidth: 480,
              }}>
                Your one-stop solution for government online services, authentic Patola silk sarees, and professional counselling — all under one trusted roof.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => scrollTo("online-services")}>
                  Explore Services →
                </button>
                <button className="btn-outline" style={{ color: "#DAA520", borderColor: "#DAA520" }}
                  onClick={() => scrollTo("contact")}>
                  Contact Us
                </button>
              </div>
              <div style={{ display: "flex", gap: 32, marginTop: 48 }}>
                {[["500+", "Happy Clients"], ["3", "Service Modules"], ["100%", "Trusted Work"]].map(([n, l]) => (
                  <div key={l}>
                    <div className="playfair" style={{ fontSize: 28, fontWeight: 700, color: "#DAA520" }}>{n}</div>
                    <div className="noto" style={{ fontSize: 12, color: "#8B7355", letterSpacing: "0.08em" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { icon: "⚡", label: "Online Government Services", sub: "Aadhaar · PAN · Passport & more" },
                { icon: "🥻", label: "Patola Silk Sarees", sub: "Authentic Gujarati Handwoven" },
                { icon: "💬", label: "Professional Counselling", sub: "Personal · Social · Economic" },
              ].map((item, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(184,134,11,0.25)",
                  borderRadius: 12, padding: "20px 24px",
                  display: "flex", alignItems: "center", gap: 16,
                  backdropFilter: "blur(8px)",
                  cursor: "pointer",
                  transition: "background 0.3s, border-color 0.3s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(184,134,11,0.12)"; e.currentTarget.style.borderColor = "rgba(184,134,11,0.5)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(184,134,11,0.25)"; }}
                  onClick={() => scrollTo(["online-services", "patola-sarees", "counselling"][i])}
                >
                  <span style={{ fontSize: 28 }}>{item.icon}</span>
                  <div>
                    <div className="noto" style={{ color: "#FDFAF5", fontWeight: 600, fontSize: 15 }}>{item.label}</div>
                    <div className="noto" style={{ color: "#8B7355", fontSize: 12, marginTop: 2 }}>{item.sub}</div>
                  </div>
                  <span style={{ marginLeft: "auto", color: "#B8860B", fontSize: 20 }}>›</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──── ONLINE SERVICES ──── */}
      <section id="online-services" style={{ padding: "100px 5%", background: "#FDFAF5" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="noto" style={{ color: "#B8860B", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>
                Module 1
              </div>
              <h2 className="playfair" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, marginBottom: 16 }}>
                Online Government Services
              </h2>
              <div style={{ width: 60, height: 3, background: "linear-gradient(90deg, #B8860B, #DAA520)", margin: "0 auto 20px" }} />
              <p className="noto" style={{ color: "#6B5344", fontSize: 15, maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
                We handle all your essential government documentation needs — quickly, accurately, and at your convenience.
              </p>
            </div>
          </AnimSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {SERVICES.map((s, i) => (
              <AnimSection key={i} delay={i * 0.08}>
                <div className="card-hover" style={{
                  background: "#fff",
                  border: "1px solid #EDE4D8",
                  borderRadius: 12,
                  padding: 28,
                  height: "100%",
                  borderTop: "3px solid #B8860B",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                }}>
                  <div style={{ fontSize: 40, marginBottom: 16 }}>{s.icon}</div>
                  <h3 className="playfair" style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
                  <p className="noto" style={{ color: "#6B5344", fontSize: 13.5, lineHeight: 1.7 }}>{s.desc}</p>
                  <button className="btn-outline" style={{ marginTop: 20, padding: "8px 20px", fontSize: 13 }}
                    onClick={() => scrollTo("contact")}>
                    Apply Now
                  </button>
                </div>
              </AnimSection>
            ))}
          </div>

          <AnimSection delay={0.3}>
            <div style={{
              marginTop: 48, padding: "28px 36px",
              background: "linear-gradient(135deg, #1C1008, #3D2B1F)",
              borderRadius: 16, color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20,
            }}>
              <div>
                <div className="playfair" style={{ fontSize: 22, fontWeight: 700, color: "#DAA520" }}>Need a specific government service?</div>
                <div className="noto" style={{ color: "#C4A882", fontSize: 14, marginTop: 6 }}>
                  Contact us — we assist with all central & Gujarat state government portals.
                </div>
              </div>
              <button className="btn-primary" onClick={() => scrollTo("contact")}>
                Ask Us Now
              </button>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ──── PATOLA SAREES ──── */}
      <section id="patola-sarees" style={{ padding: "100px 5%", background: "#FBF5EC" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="noto" style={{ color: "#B8860B", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>
                Module 2
              </div>
              <h2 className="playfair" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, marginBottom: 16 }}>
                Patola Silk Sarees
              </h2>
              <div style={{ width: 60, height: 3, background: "linear-gradient(90deg, #B8860B, #DAA520)", margin: "0 auto 20px" }} />
              <p className="noto" style={{ color: "#6B5344", fontSize: 15, maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
                Authentic, handcrafted double-ikat Patola silk sarees from the looms of Gujarat — heirloom quality, direct to you.
              </p>
            </div>
          </AnimSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 28 }}>
            {SAREES.map((s, i) => (
              <AnimSection key={i} delay={i * 0.1}>
                <div className="card-hover" style={{
                  background: "#fff", borderRadius: 16, overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
                  border: "1px solid #EDE4D8",
                }}>
                  {/* Saree visual */}
                  <div style={{
                    height: 200, position: "relative",
                    background: `linear-gradient(135deg, ${s.colors[0]}, ${s.colors[1]})`,
                    overflow: "hidden",
                  }}>
                    <PatolaPattern colors={s.colors} />
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                      <span style={{ fontSize: 52 }}>🥻</span>
                    </div>
                    <div style={{ position: "absolute", top: 12, right: 12 }}>
                      <span className="tag-badge">{s.tag}</span>
                    </div>
                  </div>
                  <div style={{ padding: "20px 20px 24px" }}>
                    <div className="playfair" style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{s.name}</div>
                    <div className="noto" style={{ fontSize: 12, color: "#8B7355", marginBottom: 10 }}>Pattern: {s.pattern}</div>
                    <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
                      {s.colors.map((c, j) => (
                        <div key={j} style={{ width: 18, height: 18, borderRadius: "50%", background: c, border: "2px solid #fff", boxShadow: "0 0 0 1px #DDD" }} />
                      ))}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div className="playfair" style={{ fontSize: 20, fontWeight: 700, color: "#B8860B" }}>{s.price}</div>
                      <button className="btn-primary" style={{ padding: "8px 16px", fontSize: 12 }}
                        onClick={() => scrollTo("contact")}>
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>

          <AnimSection delay={0.2}>
            <div style={{ textAlign: "center", marginTop: 48 }}>
              <p className="noto" style={{ color: "#6B5344", fontSize: 14, marginBottom: 20 }}>
                ✓ 100% Authentic Handwoven &nbsp;|&nbsp; ✓ Direct from Weaver Families &nbsp;|&nbsp; ✓ Pan-India Delivery &nbsp;|&nbsp; ✓ Custom Orders Welcome
              </p>
              <button className="btn-primary" onClick={() => scrollTo("contact")}>
                Browse Full Collection
              </button>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ──── COUNSELLING ──── */}
      <section id="counselling" style={{ padding: "100px 5%", background: "#FDFAF5" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="noto" style={{ color: "#B8860B", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>
                Module 3
              </div>
              <h2 className="playfair" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, marginBottom: 16 }}>
                Online Counselling
              </h2>
              <div style={{ width: 60, height: 3, background: "linear-gradient(90deg, #B8860B, #DAA520)", margin: "0 auto 20px" }} />
              <p className="noto" style={{ color: "#6B5344", fontSize: 15, maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
                Confidential, professional guidance from the comfort of your home — for personal, social, and economic challenges.
              </p>
            </div>
          </AnimSection>

          {/* Tab Selector */}
          <AnimSection>
            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 40, flexWrap: "wrap" }}>
              {COUNSELLING.map((c, i) => (
                <button key={i}
                  onClick={() => setCounselType(i)}
                  className="noto"
                  style={{
                    padding: "10px 24px", borderRadius: 40, fontSize: 14, fontWeight: 600,
                    cursor: "pointer", transition: "all 0.3s", border: "2px solid",
                    borderColor: counselType === i ? c.color : "#DDD5C8",
                    background: counselType === i ? c.color : "transparent",
                    color: counselType === i ? "#fff" : "#6B5344",
                  }}>
                  {c.icon} {c.type}
                </button>
              ))}
            </div>
          </AnimSection>

          {/* Active Counselling Card */}
          <AnimSection delay={0.1}>
            <div style={{
              background: "#fff", borderRadius: 20, overflow: "hidden",
              boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
              display: "grid", gridTemplateColumns: "1fr 1fr",
            }}>
              <div style={{
                padding: "56px 48px",
                background: COUNSELLING[counselType].color,
                color: "#fff", position: "relative", overflow: "hidden",
              }}>
                <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
                <div style={{ fontSize: 60, marginBottom: 24 }}>{COUNSELLING[counselType].icon}</div>
                <h3 className="playfair" style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>
                  {COUNSELLING[counselType].type}
                </h3>
                <p className="noto" style={{ fontSize: 15, lineHeight: 1.7, opacity: 0.9 }}>
                  {COUNSELLING[counselType].desc}
                </p>
              </div>
              <div style={{ padding: "56px 48px" }}>
                <div className="noto" style={{ fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", color: "#8B7355", marginBottom: 24 }}>
                  We help you with
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 36 }}>
                  {COUNSELLING[counselType].points.map((p, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: "50%",
                        background: `${COUNSELLING[counselType].color}18`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: COUNSELLING[counselType].color, fontSize: 14, fontWeight: 700, flexShrink: 0,
                      }}>✓</div>
                      <span className="noto" style={{ fontSize: 15, color: "#3D2B1F" }}>{p}</span>
                    </div>
                  ))}
                </div>
                <div style={{
                  padding: "16px 20px",
                  background: `${COUNSELLING[counselType].color}10`,
                  borderRadius: 10,
                  border: `1px solid ${COUNSELLING[counselType].color}30`,
                  marginBottom: 24,
                }}>
                  <div className="noto" style={{ fontSize: 13, color: "#4A3728" }}>
                    🔒 <strong>Strictly Confidential</strong> — Your privacy is completely protected.
                  </div>
                </div>
                <button className="btn-primary" onClick={() => scrollTo("contact")}>
                  Book a Session →
                </button>
              </div>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ──── CONTACT ──── */}
      <section id="contact" style={{
        padding: "100px 5%",
        background: "linear-gradient(160deg, #1C1008, #3D2B1F)",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="noto" style={{ color: "#B8860B", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>
                Get In Touch
              </div>
              <h2 className="playfair" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "#FDFAF5", marginBottom: 16 }}>
                Contact Us
              </h2>
              <div style={{ width: 60, height: 3, background: "linear-gradient(90deg, #B8860B, #DAA520)", margin: "0 auto 20px" }} />
              <p className="noto" style={{ color: "#C4A882", fontSize: 15 }}>
                Reach out for any service, saree enquiry, or counselling appointment.
              </p>
            </div>
          </AnimSection>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
            {/* Contact Info */}
            <AnimSection>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {[
                  { icon: "📍", label: "Location", val: "Surat, Gujarat, India" },
                  { icon: "📞", label: "Phone / WhatsApp", val: "+91 XXXXX XXXXX" },
                  { icon: "✉️", label: "Email", val: "tathagatonline@gmail.com" },
                  { icon: "🕐", label: "Working Hours", val: "Mon–Sat: 9:00 AM – 7:00 PM" },
                ].map((item, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "flex-start", gap: 16,
                    padding: "20px 24px",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: 12,
                    border: "1px solid rgba(184,134,11,0.2)",
                  }}>
                    <span style={{ fontSize: 24 }}>{item.icon}</span>
                    <div>
                      <div className="noto" style={{ color: "#8B7355", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>{item.label}</div>
                      <div className="noto" style={{ color: "#FDFAF5", fontSize: 15, fontWeight: 500 }}>{item.val}</div>
                    </div>
                  </div>
                ))}

                <div style={{
                  padding: "20px 24px",
                  background: "rgba(184,134,11,0.15)",
                  borderRadius: 12,
                  border: "1px solid rgba(184,134,11,0.4)",
                }}>
                  <div className="noto" style={{ color: "#DAA520", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                    🌐 We Serve All of Gujarat & Pan-India
                  </div>
                  <div className="noto" style={{ color: "#C4A882", fontSize: 13, lineHeight: 1.6 }}>
                    Government services, saree orders, and online counselling available across India. WhatsApp consultation available.
                  </div>
                </div>
              </div>
            </AnimSection>

            {/* Contact Form */}
            <AnimSection delay={0.15}>
              <form onSubmit={handleSubmit} style={{
                background: "#FDFAF5", borderRadius: 16, padding: "36px 32px",
                display: "flex", flexDirection: "column", gap: 18,
              }}>
                <h3 className="playfair" style={{ fontSize: 22, fontWeight: 700, color: "#1C1008", marginBottom: 4 }}>
                  Send an Enquiry
                </h3>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label className="noto" style={{ display: "block", fontSize: 12, color: "#8B7355", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Full Name *</label>
                    <input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name" />
                  </div>
                  <div>
                    <label className="noto" style={{ display: "block", fontSize: 12, color: "#8B7355", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Phone *</label>
                    <input required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>

                <div>
                  <label className="noto" style={{ display: "block", fontSize: 12, color: "#8B7355", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Service Required *</label>
                  <select required value={formData.service} onChange={e => setFormData({ ...formData, service: e.target.value })}>
                    <option value="">Select a service...</option>
                    <optgroup label="Online Government Services">
                      <option>Aadhaar Card</option>
                      <option>PAN Card</option>
                      <option>Passport</option>
                      <option>Driving Licence</option>
                      <option>Income / Caste / Domicile Certificate</option>
                      <option>Other Government Service</option>
                    </optgroup>
                    <optgroup label="Patola Silk Sarees">
                      <option>Saree Enquiry / Purchase</option>
                      <option>Custom Saree Order</option>
                    </optgroup>
                    <optgroup label="Counselling">
                      <option>Personal Counselling</option>
                      <option>Social Counselling</option>
                      <option>Economic Counselling</option>
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label className="noto" style={{ display: "block", fontSize: 12, color: "#8B7355", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Message</label>
                  <textarea rows={4} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your requirement or question..." style={{ resize: "vertical" }} />
                </div>

                {submitted && (
                  <div style={{
                    padding: "14px 18px", background: "#D1FAE5", borderRadius: 8,
                    border: "1px solid #6EE7B7", color: "#065F46",
                  }} className="noto">
                    ✅ Thank you! We will contact you shortly.
                  </div>
                )}

                <button type="submit" className="btn-primary" style={{ fontSize: 15, padding: "14px" }}>
                  Submit Enquiry
                </button>

                <p className="noto" style={{ fontSize: 12, color: "#8B7355", textAlign: "center" }}>
                  We typically respond within 2–4 hours during working hours.
                </p>
              </form>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ──── FOOTER ──── */}
      <footer style={{
        background: "#120A04", padding: "40px 5%",
        borderTop: "1px solid rgba(184,134,11,0.2)",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div>
            <div className="playfair" style={{ fontSize: 20, fontWeight: 700, color: "#DAA520" }}>Tathagat Online Service</div>
            <div className="noto" style={{ color: "#6B5344", fontSize: 13, marginTop: 4 }}>Surat, Gujarat — Serving India</div>
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {["Online Services", "Patola Sarees", "Counselling", "Contact"].map(link => (
              <span key={link} className="noto"
                style={{ color: "#8B7355", fontSize: 13, cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#DAA520"}
                onMouseLeave={e => e.target.style.color = "#8B7355"}
                onClick={() => scrollTo(link.toLowerCase().replace(" ", "-"))}>
                {link}
              </span>
            ))}
          </div>
          <div className="noto" style={{ color: "#4A3728", fontSize: 12 }}>
            © 2025 Tathagat Online Service. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
