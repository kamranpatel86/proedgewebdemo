import { useState, useEffect, useRef } from "react";

// ── Colour tokens ──────────────────────────────────────────────
const C = {
  navy: "#0d1b3e",
  navyLight: "#1a2d5a",
  orange: "#f5a623",
  orangeDark: "#e6941a",
  green: "#22c55e",
  red: "#ef4444",
  white: "#ffffff",
  offWhite: "#f8f9fc",
  textDark: "#0d1b3e",
  textGray: "#6b7280",
  borderLight: "#e5e7eb",
  iconBlue: "#2563eb",
};

// ── Utility: simple fade-in-up on scroll ──────────────────────
function useFadeIn() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ── Top Bar ───────────────────────────────────────────────────
function TopBar() {
  return (
    <div style={{ background: C.navy, color: "#cdd5e0", fontSize: 13, padding: "6px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", gap: 20 }}>
        <span>✉ Email: info@proedgelearning.in</span>
        <span>📞 Phone: +91 81057 51886</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ marginRight: 6 }}>Follow Us:</span>
        {["▶", "✕", "📷", "✉"].map((ic, i) => (
          <span key={i} style={{ cursor: "pointer", transition: "color .2s", fontSize: 13, opacity: 0.85 }}
            onMouseEnter={e => e.target.style.color = C.orange}
            onMouseLeave={e => e.target.style.color = ""}>
            {ic}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Navbar ────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = ["Home", "About Us", "Internship", "Courses", "Contact"];
  return (
    <nav style={{
      background: C.white,
      padding: "0 40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 70,
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,.12)" : "0 1px 4px rgba(0,0,0,.06)",
      transition: "box-shadow .3s",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 40, height: 40, borderRadius: "50%",
          background: "linear-gradient(135deg,#f5a623,#2563eb)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, color: "#fff", fontWeight: 800
        }}>P</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 18, color: C.navy, letterSpacing: -0.5 }}>
            <span style={{ color: C.navy }}>Proedge </span>
            <span style={{ color: C.orange }}>Learning</span>
          </div>
          <div style={{ fontSize: 10, color: C.textGray }}>A VisionPro Ventures Private Limited Company</div>
        </div>
      </div>
      {/* Links */}
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {links.map(l => (
          <a key={l} href="#" style={{ color: C.textDark, textDecoration: "none", fontSize: 15, fontWeight: 500, position: "relative", transition: "color .2s" }}
            onMouseEnter={e => { e.currentTarget.style.color = C.orange; }}
            onMouseLeave={e => { e.currentTarget.style.color = C.textDark; }}>
            {l}
          </a>
        ))}
        <button style={{
          background: C.orange, color: C.white, border: "none", borderRadius: 6, padding: "9px 22px",
          fontWeight: 700, fontSize: 14, cursor: "pointer",
          transition: "background .2s, transform .15s",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = C.orangeDark; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = C.orange; e.currentTarget.style.transform = "scale(1)"; }}>
          Enroll Now
        </button>
      </div>
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────────
function Hero() {
  const [slide, setSlide] = useState(0);
  const total = 4;
  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % total), 3500);
    return () => clearInterval(t);
  }, []);
  return (
    <section style={{
      background: C.navy, minHeight: 480, display: "flex",
      alignItems: "center", padding: "60px 40px", gap: 40, position: "relative", overflow: "hidden"
    }}>
      {/* Subtle bg circles */}
      <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(37,99,235,.12)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -60, left: 200, width: 260, height: 260, borderRadius: "50%", background: "rgba(245,166,35,.07)", pointerEvents: "none" }} />

      {/* Text side */}
      <div style={{ flex: 1, maxWidth: 520, animation: "fadeUp .8s ease both" }}>
        <p style={{ color: C.orange, fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>
          Welcome To The ProEdge
        </p>
        <h1 style={{ color: C.white, fontWeight: 900, fontSize: "clamp(32px,5vw,54px)", lineHeight: 1.15, marginBottom: 18, fontFamily: "'Georgia',serif" }}>
          Success Is Just A Step Away
        </h1>
        <p style={{ color: "#9bb0cc", fontSize: 16, marginBottom: 32 }}>
          Certified courses and programs to help you build your career.
        </p>
        <button style={{
          background: C.orange, color: C.white, border: "none", borderRadius: 8,
          padding: "13px 30px", fontWeight: 700, fontSize: 15, cursor: "pointer",
          transition: "background .2s, transform .15s, box-shadow .2s",
          boxShadow: "0 4px 18px rgba(245,166,35,.35)"
        }}
          onMouseEnter={e => { e.currentTarget.style.background = C.orangeDark; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(245,166,35,.45)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = C.orange; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 18px rgba(245,166,35,.35)"; }}>
          Get Started
        </button>
      </div>

      {/* Image carousel */}
      <div style={{ flex: 1, maxWidth: 560, borderRadius: 12, overflow: "hidden", position: "relative", height: 320 }}>
        {["https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=700&q=80",
          "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=700&q=80",
          "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&q=80",
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80",
        ].map((src, i) => (
          <img key={i} src={src} alt="slide"
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
              opacity: slide === i ? 1 : 0, transition: "opacity .8s ease"
            }} />
        ))}
        {/* Dots */}
        <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8 }}>
          {Array.from({ length: total }).map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} style={{
              width: i === slide ? 22 : 8, height: 8, borderRadius: 4, border: "none",
              background: i === slide ? C.orange : "rgba(255,255,255,.55)",
              cursor: "pointer", transition: "all .3s", padding: 0
            }} />
          ))}
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </section>
  );
}

// ── Features strip ────────────────────────────────────────────
function Features() {
  const [ref, visible] = useFadeIn();
  const items = [
    { icon: "👥", title: "Dedicated Team", desc: "Guidance every step of the way." },
    { icon: "🌐", title: "Global Community", desc: "Learn with diverse learners." },
    { icon: "📖", title: "Practice Learning", desc: "Hands-on real-world projects." },
    { icon: "🕐", title: "24x7 Support", desc: "Help whenever you need it." },
  ];
  return (
    <section ref={ref} style={{
      background: C.white, padding: "60px 40px",
      borderRadius: "40px 40px 0 0", marginTop: -30, position: "relative", zIndex: 10,
    }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, maxWidth: 1100, margin: "0 auto" }}>
        {items.map((it, i) => (
          <div key={it.title} style={{
            background: C.white, borderRadius: 14, padding: "36px 24px",
            textAlign: "center", border: `1px solid ${C.borderLight}`,
            transition: "transform .25s, box-shadow .25s",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transitionDelay: `${i * 80}ms`,
            cursor: "default"
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,.10)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%",
              background: C.iconBlue, display: "flex", alignItems: "center",
              justifyContent: "center", margin: "0 auto 16px", fontSize: 26
            }}>{it.icon}</div>
            <h3 style={{ color: C.textDark, fontWeight: 700, fontSize: 17, marginBottom: 6 }}>{it.title}</h3>
            <p style={{ color: C.textGray, fontSize: 14 }}>{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────
function About() {
  const [ref, visible] = useFadeIn();
  const features = [
    { title: "Courses by Industry Experts", desc: "Curriculum built and taught by senior engineers and hiring managers, updated every quarter." },
    { title: "Hands-On Practical Learning", desc: "Project-driven modules: build real apps, portfolios, and deploy to production." },
    { title: "Dedicated Career Support", desc: "1:1 mentorship, resume reviews, mock interviews and employer introductions." },
  ];
  return (
    <section ref={ref} style={{ background: C.offWhite, padding: "80px 40px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 60, alignItems: "center" }}>
        <div style={{ flex: 1, opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-30px)", transition: "all .7s" }}>
          <p style={{ color: C.orange, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>About ProEdge</p>
          <h2 style={{ color: C.navy, fontWeight: 900, fontSize: "clamp(26px,4vw,40px)", marginBottom: 20, fontFamily: "'Georgia',serif" }}>
            Who We Are & What We Do
          </h2>
          <p style={{ color: C.textGray, fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}>
            ProEdge Learning helps ambitious professionals transition into high-growth tech roles through immersive, project-based training, hands-on mentorship, and employer-aligned career support. We blend practical engineering work with soft-skill coaching so graduates are interview-ready and confident on day one.
          </p>
          {features.map(f => (
            <div key={f.title} style={{ display: "flex", gap: 14, marginBottom: 18 }}>
              <span style={{ color: C.orange, fontSize: 20, flexShrink: 0 }}>✔</span>
              <div>
                <h4 style={{ color: C.textDark, fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{f.title}</h4>
                <p style={{ color: C.textGray, fontSize: 14 }}>{f.desc}</p>
              </div>
            </div>
          ))}
          <button style={{
            background: C.orange, color: C.white, border: "none", borderRadius: 8,
            padding: "12px 28px", fontWeight: 700, fontSize: 14, cursor: "pointer",
            marginTop: 8, transition: "background .2s, transform .15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = C.orangeDark; e.currentTarget.style.transform = "scale(1.04)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.orange; e.currentTarget.style.transform = "scale(1)"; }}>
            Browse Courses
          </button>
        </div>
        <div style={{ flex: 1, opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(30px)", transition: "all .7s .15s" }}>
          <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=700&q=80"
            alt="team" style={{ width: "100%", borderRadius: 16, objectFit: "cover", height: 360 }} />
        </div>
      </div>
    </section>
  );
}

// ── Education System ──────────────────────────────────────────
function EducationSystem() {
  const [ref, visible] = useFadeIn();
  const points = ["Expert-led Guidance", "Real-world Projects", "Ai & Future-Ready Skills", "Budget-Friendly Courses", "Career Focused Programs", "Smart Classes", "Job Readiness", "Skill Contribution"];
  const imgs = [
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80",
    "https://images.unsplash.com/photo-1508780709619-79562169bc64?w=400&q=80",
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&q=80",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=80",
  ];
  return (
    <section ref={ref} style={{ background: C.white, padding: "80px 40px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 60, alignItems: "center" }}>
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-30px)", transition: "all .7s" }}>
          {imgs.map((src, i) => (
            <img key={i} src={src} alt="edu" style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 12, transition: "transform .3s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"} />
          ))}
        </div>
        <div style={{ flex: 1, opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(30px)", transition: "all .7s .15s" }}>
          <p style={{ color: C.orange, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>Our System</p>
          <h2 style={{ color: C.navy, fontWeight: 900, fontSize: "clamp(24px,3.5vw,38px)", marginBottom: 28, fontFamily: "'Georgia',serif" }}>
            Our Education System Inspires
          </h2>
          {points.map(p => (
            <div key={p} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14, transition: "transform .2s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateX(6px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateX(0)"}>
              <span style={{ color: C.orange, fontSize: 18 }}>✔</span>
              <span style={{ color: C.textDark, fontSize: 15, fontWeight: 500 }}>{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Why Choose Us ─────────────────────────────────────────────
function WhyChoose() {
  const [ref, visible] = useFadeIn();
  const cards = [
    { icon: "💡", title: "Innovative Curriculum", desc: "Hands-on projects inspired by real product problems — we teach modern architectures, testing, and best practices." },
    { icon: "✨", title: "Creative Problem Solving", desc: "Design thinking + engineering: build elegant solutions that balance user needs and technical constraints." },
    { icon: "💼", title: "Professional Readiness", desc: "Interview workshops, portfolio reviews, and employer networking — bridge the gap to your next role." },
    { icon: "⏰", title: "Flexible, Focused Learning", desc: "Self-paced modules with weekly live labs so you progress quickly without sacrificing quality." },
  ];
  return (
    <section ref={ref} style={{ background: C.navy, padding: "80px 40px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 60, alignItems: "flex-start" }}>
        <div style={{ flex: 1, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "all .7s" }}>
          <p style={{ color: C.orange, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>Why Choose Us</p>
          <h2 style={{ fontWeight: 900, fontSize: "clamp(28px,4vw,48px)", lineHeight: 1.15, marginBottom: 20, fontFamily: "'Georgia',serif" }}>
            <span style={{ color: C.orange }}>Innovative. Creative.</span><br />
            <span style={{ color: C.orange }}>Professional.</span>
          </h2>
          <p style={{ color: "#9bb0cc", fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>
            At ProEdge we combine industry-grade engineering, creative product thinking, and professional career coaching to fast-track your growth.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {cards.map((c, i) => (
              <div key={c.title} style={{
                background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)",
                borderRadius: 12, padding: "20px 18px",
                transition: "background .25s, transform .25s, border-color .25s",
                opacity: visible ? 1 : 0, transitionDelay: `${i * 80 + 200}ms`,
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,.13)"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = "rgba(245,166,35,.5)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.06)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,.12)"; }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{c.icon}</div>
                <h4 style={{ color: C.white, fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{c.title}</h4>
                <p style={{ color: "#9bb0cc", fontSize: 13, lineHeight: 1.6 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(30px)", transition: "all .7s .2s" }}>
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80"
            alt="team" style={{ width: "100%", borderRadius: 16, objectFit: "cover", height: 300, marginBottom: 20 }} />
          <div style={{ background: "rgba(255,255,255,.08)", borderRadius: 12, padding: "20px 24px", border: "1px solid rgba(255,255,255,.12)" }}>
            <p style={{ color: C.white, fontWeight: 700, fontSize: 15, marginBottom: 8 }}>Your Career Deserves More Than Theory</p>
            <p style={{ color: "#9bb0cc", fontSize: 14, lineHeight: 1.7 }}>
              Because <span style={{ color: C.orange, fontWeight: 700 }}>we don't just teach</span> — we transform.<br />
              At <span style={{ color: C.orange, fontWeight: 700 }}>ProEdge</span>, every skill you learn is designed to move you closer to your <span style={{ color: C.orange }}>career goals.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Courses ───────────────────────────────────────────────────
const courses = [
  { title: "Power Bi Mastery Track - Internship", mrp: "₹25000", now: "₹17999", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80" },
  { title: "SQL Internship Mastery Track", mrp: "₹35000", now: "₹21999", img: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=400&q=80" },
  { title: "Power Apps Internship Mastery Track", mrp: "₹49999", now: "₹24999", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80" },
  { title: "Full Stack Development Internship Mastery Track", mrp: "₹55998", now: "₹29999", img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&q=80" },
  { title: "Excel Internship Proficiency Track", mrp: "₹9999", now: "₹5999", img: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&q=80" },
  { title: "Prompt Engineering Proficiency Track", mrp: "₹10999", now: "₹5999", img: "https://images.unsplash.com/photo-1677442135968-6db3b0025e95?w=400&q=80" },
  { title: "Power Bi", mrp: "₹19999", now: "₹12999", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80" },
  { title: "SQL", mrp: "₹25999", now: "₹14999", img: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=400&q=80" },
  { title: "Microsoft Power Platform", mrp: "₹89999", now: "₹49999", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80" },
  { title: "Human Resource Management", mrp: "₹15999", now: "₹9999", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80" },
  { title: "Corporate Financial Planning", mrp: "₹18999", now: "₹9999", img: "https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?w=400&q=80" },
  { title: "Data Analytics - Excel, Power Bi, SQL", mrp: "₹29999", now: "₹15999", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80" },
];

function CourseCard({ c, delay }) {
  return (
    <div style={{
      background: C.white, borderRadius: 14, overflow: "hidden",
      border: `1px solid ${C.borderLight}`,
      transition: "transform .3s, box-shadow .3s",
      animationDelay: `${delay}ms`, position: "relative"
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,.12)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ position: "relative" }}>
        <img src={c.img} alt={c.title} style={{ width: "100%", height: 160, objectFit: "cover", display: "block" }} />
        <div style={{
          position: "absolute", top: 10, left: 10,
          background: C.red, color: C.white, fontSize: 11, fontWeight: 700,
          borderRadius: 4, padding: "3px 8px"
        }}>Limited Time Offer!</div>
      </div>
      <div style={{ padding: "16px 14px" }}>
        <h4 style={{ color: C.textDark, fontWeight: 700, fontSize: 14, marginBottom: 10, lineHeight: 1.4, minHeight: 42 }}>{c.title}</h4>
        <p style={{ color: C.red, fontWeight: 600, fontSize: 13, textDecoration: "line-through", marginBottom: 2 }}>MRP: {c.mrp}</p>
        <p style={{ color: C.green, fontWeight: 800, fontSize: 16, marginBottom: 14 }}>Now: {c.now}</p>
        <button style={{
          width: "100%", background: C.orange, color: C.white, border: "none", borderRadius: 8,
          padding: "11px", fontWeight: 700, fontSize: 14, cursor: "pointer",
          transition: "background .2s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = C.orangeDark}
          onMouseLeave={e => e.currentTarget.style.background = C.orange}>
          View Details
        </button>
      </div>
    </div>
  );
}

function CoursesSection() {
  const [ref, visible] = useFadeIn();
  return (
    <section ref={ref} style={{ background: C.offWhite, padding: "80px 40px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", color: C.textDark, fontWeight: 900, fontSize: "clamp(24px,3.5vw,38px)", marginBottom: 8, fontFamily: "'Georgia',serif" }}>
          Explore Our Courses
        </h2>
        <p style={{ textAlign: "center", color: C.textGray, fontSize: 15, marginBottom: 40 }}>
          Upgrade your skills with job-oriented courses — <span style={{ color: C.red, fontWeight: 700 }}>Special Fee for First Few Batches Only! 🔥</span>
        </p>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 22,
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "all .7s"
        }}>
          {courses.map((c, i) => <CourseCard key={c.title} c={c} delay={i * 60} />)}
        </div>
      </div>
    </section>
  );
}

// ── Enroll CTA ────────────────────────────────────────────────
function EnrollCTA() {
  const [ref, visible] = useFadeIn();
  return (
    <section ref={ref} style={{
      background: "linear-gradient(135deg,#1a2d5a,#0d1b3e)", padding: "60px 60px",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "all .7s"
    }}>
      <div>
        <h2 style={{ color: C.orange, fontWeight: 900, fontSize: "clamp(22px,3vw,36px)", marginBottom: 8, fontFamily: "'Georgia',serif" }}>
          Enroll Today & Start Your Journey
        </h2>
        <p style={{ color: "#9bb0cc", fontSize: 15 }}>Build your future with ProEdge.</p>
      </div>
      <button style={{
        background: "transparent", color: C.white, border: `2px solid ${C.white}`,
        borderRadius: 8, padding: "13px 30px", fontWeight: 700, fontSize: 15, cursor: "pointer",
        transition: "background .2s, color .2s, transform .15s",
      }}
        onMouseEnter={e => { e.currentTarget.style.background = C.orange; e.currentTarget.style.borderColor = C.orange; e.currentTarget.style.transform = "scale(1.05)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = C.white; e.currentTarget.style.transform = "scale(1)"; }}>
        Enroll Now
      </button>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────
function Footer() {
  const quickLinks = ["Home", "About Us", "Contact Us", "Enquiry Form", "Take Admission", "Privacy Policy", "Terms & Conditions", "Refund Policy"];
  const topCourses = ["Power Bi Mastery Track - Internship", "SQL Internship Mastery Track", "Power Apps Internship Mastery Track", "Full Stack Development Internship Mastery Track", "Excel Internship Proficiency Track", "Prompt Engineering Proficiency Track", "Power Bi", "SQL", "Microsoft Power Platform", "Human Resource Management"];
  return (
    <footer style={{ background: "#07112a", padding: "60px 40px 30px", color: "#9bb0cc" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1.4fr 1.2fr 1fr 1.2fr", gap: 48, marginBottom: 40 }}>
        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#f5a623,#2563eb)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800 }}>P</div>
            <div>
              <span style={{ color: C.white, fontWeight: 800, fontSize: 17 }}>ProEdge</span>
              <span style={{ color: C.orange, fontWeight: 800, fontSize: 17 }}>Learning</span>
            </div>
          </div>
          <p style={{ fontSize: 11, marginBottom: 12, color: "#5e7390" }}>A VisionPro Ventures Private Limited Company</p>
          <p style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>Empowering learners with professional, practical skill development.</p>
          <div style={{ display: "flex", gap: 12 }}>
            {["💬", "▶", "✕", "📷", "✉"].map((ic, i) => (
              <span key={i} style={{
                width: 32, height: 32, borderRadius: "50%",
                background: "rgba(255,255,255,.08)",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", fontSize: 14, transition: "background .2s"
              }}
                onMouseEnter={e => e.currentTarget.style.background = C.orange}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,.08)"}>{ic}</span>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ color: C.white, fontWeight: 700, fontSize: 16, marginBottom: 18 }}>Contact Us</h4>
          <p style={{ marginBottom: 12, fontSize: 14 }}>📞 +91 81057 51886</p>
          <p style={{ marginBottom: 12, fontSize: 14 }}>🏢 <strong style={{ color: C.white }}>RaghuNandan Complex</strong><br />
            1074, 1st Floor Simpi Gali, CP Bazar Road<br />
            Sirsi, Uttar Kannada<br />
            Karnataka, 581401</p>
          <p style={{ fontSize: 14 }}>✉ info@proedgelearning.in</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: C.white, fontWeight: 700, fontSize: 16, marginBottom: 18 }}>Quick Links</h4>
          {quickLinks.map(l => (
            <a key={l} href="#" style={{ display: "block", color: "#9bb0cc", textDecoration: "none", fontSize: 14, marginBottom: 8, transition: "color .2s" }}
              onMouseEnter={e => e.currentTarget.style.color = C.orange}
              onMouseLeave={e => e.currentTarget.style.color = "#9bb0cc"}>{l}</a>
          ))}
        </div>

        {/* Top Courses */}
        <div>
          <h4 style={{ color: C.white, fontWeight: 700, fontSize: 16, marginBottom: 18 }}>Top Courses</h4>
          {topCourses.map(l => (
            <a key={l} href="#" style={{ display: "block", color: "#9bb0cc", textDecoration: "none", fontSize: 14, marginBottom: 8, transition: "color .2s" }}
              onMouseEnter={e => e.currentTarget.style.color = C.orange}
              onMouseLeave={e => e.currentTarget.style.color = "#9bb0cc"}>{l}</a>
          ))}
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 24, textAlign: "center", fontSize: 13, color: "#5e7390" }}>
        <p>© 2026 ProEdge Learning - A VisionPro Ventures Private Limited Company. All Rights Reserved.</p>
        <p>CIN number: U85499KA2025PTC211390</p>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────
export default function App() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: C.offWhite, overflowX: "hidden" }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        @keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
        ::-webkit-scrollbar{width:6px}
        ::-webkit-scrollbar-track{background:#f1f1f1}
        ::-webkit-scrollbar-thumb{background:#c1c1c1;border-radius:3px}
        ::-webkit-scrollbar-thumb:hover{background:#a8a8a8}
      `}</style>
      <TopBar />
      <Navbar />
      <Hero />
      <Features />
      <About />
      <EducationSystem />
      <WhyChoose />
      <CoursesSection />
      <EnrollCTA />
      <Footer />
    </div>
  );
}
