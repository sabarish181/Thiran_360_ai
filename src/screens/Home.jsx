import React, { useState, useRef, useEffect } from 'react';
import ProductsPage from './Products';
import Chatbot from './Bot';

/* ---------- DATA ---------- */
const NAV = [
  ['home', 'Home'], ['about', 'About'], ['services', 'Services'],
  ['clients', 'Clients'], ['products', 'Products'], ['contact', 'Contact'],
];
const SERVICES = [
  ['Web Development', 'Fast, scalable web apps built with React, Next.js and Tailwind CSS.', '/internet.png'],
  ['Mobile Apps', 'One codebase for iOS and Android using Flutter and React Native.', '/smartphone.png'],
  ['IoT Solutions', 'GPS tracking, home automation and industrial control systems.', '/iot.png'],
  ['Backend & DevOps', 'REST APIs, databases, Docker, Kubernetes and CI/CD pipelines.', '/server.png'],
  ['Digital Marketing', 'SEO, SEM and social campaigns driven by your data.', '/trend.png'],
];
const STATS = [[60, '+', 'Projects delivered'], [40, '+', 'Global partners'], [48, '+', 'Team members'], [5, '+', 'Years in business']];
const WHY = [
  ['Innovation first', 'We adopt new technology early and use it where it gives you an edge.'],
  ['Built around you', 'We start with your goals, then choose the tools. Never the other way round.'],
  ['Fast delivery', 'Lean processes and experienced teams get you to launch sooner.'],
  ['Tested and secure', 'Every release passes rigorous testing, so it stays stable as you grow.'],
];
const CLIENTS = [
  ['MSR', '/msr.png'], ['Kovais Beauty', '/kovais.png'], ['Shine', '/shine.png'], ['Kaykar', '/kaykar.jpg'],
  ['Spoken Hindi Academy', '/hindi.jpeg'], ['Coding Boss', '/codingboss.png'], ['Ruby Wellness', '/ruby.jpeg'],
];
const PARTNERS = [['AWS', 'Advanced Partner'], ['Microsoft Azure', 'Cloud Provider'], ['Oracle', 'Gold Partner'], ['CodingBoss', 'Tech Partner']];
const FAQS = [
  ['What services does Thiran360AI offer?', 'Web development, mobile apps, IoT solutions, backend & DevOps, and digital marketing.'],
  ['How long does a typical project take?', 'A basic website takes 4–6 weeks. Complex enterprise systems take 3–6 months. We give a detailed timeline during consultation.'],
  ['Do you provide post-launch support?', 'Yes. Support packages cover maintenance, updates, bug fixes and performance tuning.'],
  ['What technologies do you specialize in?', 'React, Next.js, Node.js, Flutter, React Native, AWS, Azure, Docker, Kubernetes and AI/ML frameworks.'],
  ['How do you ensure project quality?', 'Agile delivery, regular code reviews, thorough testing and open communication from start to finish.'],
];
const QUOTES = [
  ['The team understood our requirements and delivered with precision and professionalism.', 'R. Mahesh', 'Operations Manager, MSR'],
  ['Clear communication, structured execution and excellent technical expertise.', 'K. Anitha', 'Product Lead, Kovais'],
  ['A practical, business-focused approach that gave us measurable results.', 'S. Prakash', 'CTO, Shine'],
  ['A reliable partner who delivered high-quality work on time.', 'A. Nandhini', 'Founder, Texi'],
  ['Their post-delivery support and attention to detail were highly appreciated.', 'P. Kavitha', 'Business Head'],
  ['High-quality execution with transparency throughout.', 'L. Priya', 'Startup Founder'],
];
const map = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
const BRANCHES = [
  ['Gobichettipalayam', map('THIRAN360AI Gobichettipalayam')],
  ['Gobi Arts & Science', map('Gobi Arts & Science College, Gobichettipalayam')],
  ['Chennai', map('Thiran Technologies Private Limited Chennai')],
  ['Bengaluru', map('Reckonsys Tech Labs Pvt Ltd Bengaluru')],
];
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzj2pBC13CeVCR4yXL-uCqYJ0fIK2j_88YYtGuwkir4ySdYfXuVricMhq2iTeEGMvwY/exec';

/* ---------- SMALL COMPONENTS ---------- */
const Counter = ({ end, duration = 1600 }) => {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let timer;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let t = 0;
      timer = setInterval(() => {
        t += 16;
        const p = Math.min(t / duration, 1);
        setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p === 1) clearInterval(timer);
      }, 16);
    });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [end, duration]);
  return <span ref={ref}>{n}</span>;
};

const Img = ({ src, alt, className }) => {
  const [bad, setBad] = useState(false);
  return bad
    ? <span className={`fallback ${className || ''}`}>{alt.charAt(0)}</span>
    : <img src={src} alt={alt} className={className} onError={() => setBad(true)} />;
};

/* The 360 ring: service names set on a circle, rotating slowly */
const Ring = () => {
  const text = 'WEB • MOBILE • IoT • DEVOPS • MARKETING • AI • ';
  return (
    <div className="ring" aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <defs><path id="circ" d="M200,200 m-165,0 a165,165 0 1,1 330,0 a165,165 0 1,1 -330,0" /></defs>
        <text className="ring-text"><textPath href="#circ" textLength="1010">{text}</textPath></text>
        <circle cx="200" cy="200" r="118" className="ring-line" />
        <circle cx="200" cy="200" r="70" className="ring-line" />
      </svg>
      <div className="ring-core"><b>360°</b><span>every angle covered</span></div>
    </div>
  );
};

/* ---------- APP ---------- */
export default function App() {
  const [page, setPage] = useState('home');
  const [active, setActive] = useState('home');
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(0);
  const [branch, setBranch] = useState(0);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (page !== 'home') { setActive('products'); return; }
    const ids = ['home', 'about', 'services', 'clients', 'contact'];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, [page]);

  const go = (id) => {
    setDrawer(false);
    if (id === 'products') { setPage('products'); window.scrollTo({ top: 0 }); return; }
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (page !== 'home') { setPage('home'); setTimeout(jump, 80); } else jump();
  };

  const notify = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const submit = async (e) => {
    e.preventDefault();
    const { name, email, phone, message } = form;
    if (name.trim().length < 2) return notify('error', 'Enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return notify('error', 'Enter a valid email address.');
    if (!/^[0-9]{10,15}$/.test(phone)) return notify('error', 'Enter a phone number with 10–15 digits.');
    if (message.trim().length < 5) return notify('error', 'Write at least 5 characters in your message.');
    try {
      setSending(true);
      await fetch(SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify(form) });
      notify('success', 'Message sent. We will reply soon.');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error(err);
      notify('error', 'Message not sent. Check your connection and try again.');
    } finally { setSending(false); }
  };
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="t360">
      <style>{CSS}</style>

      {/* NAV */}
      <header className={`nav ${scrolled || page !== 'home' ? 'solid' : ''}`}>
        <button className="brand" onClick={() => go('home')} aria-label="Thiran360AI home">
          <img src="/Thiran360Ai.png" alt="" className="brand-mark" />
          <img src="/Thiran360.png" alt="Thiran360" className="brand-word" />
        </button>
        <nav className="links" aria-label="Main">
          {NAV.map(([id, label]) => (
            <button key={id} className={active === id ? 'on' : ''} onClick={() => go(id)}>{label}</button>
          ))}
        </nav>
        <button className="burger" onClick={() => setDrawer(true)} aria-label="Open menu">
          <span /><span /><span />
        </button>
      </header>

      <div className={`scrim ${drawer ? 'open' : ''}`} onClick={() => setDrawer(false)} />
      <aside className={`drawer ${drawer ? 'open' : ''}`} aria-hidden={!drawer}>
        <button className="drawer-close" onClick={() => setDrawer(false)} aria-label="Close menu">✕</button>
        {NAV.map(([id, label]) => (
          <button key={id} className={active === id ? 'on' : ''} onClick={() => go(id)}>{label}</button>
        ))}
      </aside>

      {page === 'products' ? <ProductsPage setPage={setPage} /> : (
        <main className="home-v2">
          {/* HERO */}
          <section id="home" className="hero">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="kicker">Software studio · Gobichettipalayam, Chennai, Bengaluru</p>
                <h1>We turn bold ideas into <span className="hero-accent">intelligent digital products.</span></h1>
                <p className="lede">Thiran360AI designs and ships web, mobile, IoT and AI products for growing companies.</p>
                <div className="cta-row">
                  <button className="btn primary" onClick={() => go('contact')}>Start a project</button>
                  <button className="btn ghost" onClick={() => go('products')}>See our products</button>
                </div>
              </div>
              <div className="hero-visual">
                <Ring />
              </div>
            </div>
          </section>

          {/* STATS */}
          <section className="stats">
            <div className="wrap stats-row">
              {STATS.map(([n, s, l]) => (
                <div key={l}><b><Counter end={n} />{s}</b><span>{l}</span></div>
              ))}
            </div>
          </section>

          {/* ABOUT */}
          <section id="about" className="sec about-section">
            <div className="wrap about-layout">
              <div className="about-head">
                <span className="section-eyebrow">01 / About us</span>
                <h2>Talent, from every angle</h2>
                <p className="sub">Our name says how we work.</p>
              </div>
              <dl className="defs">
                <div><dt>Thiran</dt><dd>Tamil for skill and ability. It describes the people on our team.</dd></div>
                <div><dt>360</dt><dd>We look at a problem from every side before we build the solution.</dd></div>
                <div><dt>AI</dt><dd>We use intelligent technology to make products that adapt and improve.</dd></div>
                <div><dt>Vision</dt><dd>To become a global leader in intelligent digital transformation.</dd></div>
                <div><dt>Mission</dt><dd>To craft future-ready products by blending creativity, technology and strategy.</dd></div>
              </dl>
            </div>
          </section>

          {/* SERVICES */}
          <section id="services" className="sec dark services-section">
            <div className="wrap">
              <div className="section-heading service-heading">
                <div>
                  <span className="section-eyebrow">02 / What we do</span>
                  <h2>What we build</h2>
                </div>
                <p className="sub">End-to-end services, from first sketch to production support.</p>
              </div>
              <ul className="svc">
                {SERVICES.map(([t, d, icon], i) => (
                  <li key={t} className={`service-card service-card-${i + 1}`}>
                    <Img src={icon} alt={t} className="svc-icon" />
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* WHY */}
          <section className="sec why-section">
            <div className="wrap why-layout">
              <div className="why-intro">
                <span className="section-eyebrow">03 / Our approach</span>
                <h2>Why teams choose Thiran360AI</h2>
              </div>
              <div className="why">
                {WHY.map(([t, d], i) => (
                  <article className="why-card" key={t}>
                    <span className="why-number">{`0${i + 1}`}</span>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* PARTNERS */}
          <section className="sec tint partner-section">
            <div className="wrap partner-layout">
              <div className="partner-heading">
                <span className="section-eyebrow">04 / Built with trusted platforms</span>
                <h2>Technology partners</h2>
              </div>
              <div className="partners">
                {PARTNERS.map(([c, l]) => (<div key={c}><b>{c}</b><span>{l}</span></div>))}
              </div>
            </div>
          </section>

          {/* CLIENTS */}
          <section id="clients" className="sec clients-section">
            <div className="wrap clients-heading">
              <span className="section-eyebrow">05 / Our work, together</span>
              <h2>Trusted by companies across India</h2>
            </div>
            <div className="clients" role="region" aria-label="Client companies" tabIndex={0}>
              <div className="clients-track">
                {[false, true].map((duplicate) => (
                  <div className="clients-group" key={duplicate ? 'duplicate' : 'clients'} aria-hidden={duplicate}>
                    {CLIENTS.map(([n, i]) => (
                      <figure key={n}><Img src={i} alt={n} /><figcaption>{n}</figcaption></figure>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="sec tint testimonials-section">
            <div className="wrap">
              <span className="section-eyebrow">06 / Client stories</span>
              <h2>What clients say</h2>
              <div className="quotes">
                {QUOTES.map(([q, n, r]) => (
                  <blockquote key={n}><p>{q}</p><footer><b>{n}</b>{r}</footer></blockquote>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="sec">
            <div className="wrap split faq-layout">
              <aside className="faq-intro">
                <span className="section-eyebrow">07 / Help center</span>
                <h2>Questions we hear often</h2>
                <p>Find quick answers about our services, delivery process and support.</p>
                <button className="btn ghost faq-contact" onClick={() => go('contact')}>Talk to our team <span aria-hidden="true">→</span></button>
              </aside>
              <div className="faq" aria-label="Frequently asked questions">
                {FAQS.map(([q, a], i) => (
                  <div key={q} className={openFAQ === i ? 'open' : ''}>
                    <button aria-expanded={openFAQ === i} onClick={() => setOpenFAQ(openFAQ === i ? null : i)}>
                      {q}<i aria-hidden="true" />
                    </button>
                    {openFAQ === i && <p>{a}</p>}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" className="sec dark contact-section">
            <div className="wrap contact">
              <form onSubmit={submit} noValidate>
                <span className="section-eyebrow">08 / Start a conversation</span>
                <h2>Tell us about your project</h2>
                <label>Full name<input value={form.name} onChange={set('name')} autoComplete="name" /></label>
                <label>Email<input type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
                <label>Phone<input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
                <label>Project details<textarea rows="4" value={form.message} onChange={set('message')} /></label>
                <button className="btn primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
              </form>
              <div className="offices">
                <blockquote className="ceo">
                  <p className="ceo-copy">At Thiran, our vision is to empower innovation through intelligence — creating tech that doesn’t just work, but inspires.</p>
                  <footer className="ceo-byline">
                    <span className="ceo-avatar" aria-hidden="true">MG</span>
                    <span className="ceo-identity">
                      <strong>Maanickavasagar G</strong>
                      <small>Founder &amp; CEO</small>
                    </span>
                  </footer>
                </blockquote>
                <div className="tabs" role="tablist">
                  {BRANCHES.map(([n], i) => (
                    <button key={n} role="tab" aria-selected={branch === i} className={branch === i ? 'on' : ''} onClick={() => setBranch(i)}>{n}</button>
                  ))}
                </div>
                <iframe key={branch} src={BRANCHES[branch][1]} title={`${BRANCHES[branch][0]} office map`} loading="lazy" />
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="foot">
            <div className="wrap foot-grid">
              <div>
                <img src="/T360 full Logo.png" alt="Thiran360AI" className="foot-logo" />
                <p>Technology solutions that transform businesses through AI and modern development.</p>
                <div className="social">
                  <a href="https://www.linkedin.com/company/thiran360ai/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="/business.png" alt="" /></a>
                  <a href="https://www.instagram.com/thiran_360_ai?igsh=ODhmYzVwMzg2NGg0" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="/instagram.png" alt="" /></a>
                </div>
              </div>
              <div>
                <h4>Services</h4>
                {SERVICES.map(([t]) => (<button key={t} onClick={() => go('services')}>{t}</button>))}
              </div>
              <div>
                <h4>Company</h4>
                <button onClick={() => go('about')}>About</button>
                <button onClick={() => go('faq')}>FAQ</button>
                <button onClick={() => go('contact')}>Contact</button>
              </div>
            </div>
            <p className="copy">© 2025 Thiran360AI. All rights reserved.</p>
          </footer>
        </main>
      )}

      {sending && <div className="loader"><div><i />Sending your message…</div></div>}
      {toast && <div className={`toast ${toast.type}`} role="status">{toast.message}</div>}
      <Chatbot />
    </div>
  );
}

/* ---------- STYLES ---------- */
const CSS = `
.t360{--paper:var(--t360-paper);--tint:var(--t360-tint);--ink:var(--t360-ink);--mute:var(--t360-muted);--saffron:var(--t360-aqua);--teal:var(--t360-blue);--line:var(--t360-line);
  font-family:'DM Sans',system-ui,sans-serif;color:var(--ink);background:var(--paper);line-height:1.6;font-size:17px}
.t360 *{box-sizing:border-box;margin:0;padding:0}
.t360 h1,.t360 h2,.t360 h3,.t360 h4,.t360 .brand,.t360 b{font-family:'Manrope','DM Sans',sans-serif}
.t360 button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.t360 :focus-visible{outline:3px solid var(--saffron);outline-offset:3px}
.wrap{max-width:1240px;margin:0 auto;padding:0 clamp(20px,4vw,40px)}
html{scroll-behavior:smooth}

/* nav */
.nav{position:fixed;inset:0 0 auto;z-index:50;display:flex;align-items:center;justify-content:space-between;padding:12px clamp(16px,4vw,48px);background:rgba(238,243,241,.9);backdrop-filter:blur(16px);border-bottom:1px solid rgba(20,38,46,.08);box-shadow:0 8px 28px rgba(20,38,46,.04);transition:.3s}
.nav.solid{background:rgba(238,243,241,.97);box-shadow:0 8px 28px rgba(20,38,46,.08)}
.brand{display:flex;align-items:center;gap:10px}
.brand-mark{height:40px}.brand-word{height:26px;width:auto}
.links{display:flex;gap:8px}
.links button,.drawer button{padding:8px 14px;border-radius:999px;font-weight:500;color:var(--ink)}
.links button{transition:background .2s,color .2s}
.links button{position:relative}
.links button:hover{background:rgba(14,74,87,.07);color:var(--teal)}
.links button.on{background:transparent;color:var(--teal);font-weight:700;box-shadow:none}
.links button.on::after{content:'';position:absolute;left:15px;right:15px;bottom:2px;height:2px;border-radius:2px;background:var(--saffron)}
.burger{display:none;flex-direction:column;gap:5px;padding:10px;border:1px solid rgba(14,74,87,.14);border-radius:12px;background:rgba(14,74,87,.07)}
.burger span{width:24px;height:2.5px;background:var(--teal);border-radius:2px}
.scrim{position:fixed;inset:0;background:rgba(18,32,58,.5);opacity:0;pointer-events:none;transition:.3s;z-index:60}
.scrim.open{opacity:1;pointer-events:auto}
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(320px,85%);background:var(--paper);z-index:70;padding:76px 20px 20px;display:flex;flex-direction:column;gap:4px;transform:translateX(100%);transition:transform .35s}
.drawer.open{transform:none}
.drawer button{text-align:left;font-size:1.15rem;border-radius:12px;padding:14px 16px}
.drawer button{transition:background .2s,color .2s,border-color .2s}
.drawer button.on{border-left:3px solid var(--saffron);background:rgba(14,74,87,.08);color:var(--teal)}
.drawer .drawer-close{position:absolute;top:16px;right:16px;padding:10px 14px}

/* hero */
.hero{min-height:min(88svh,860px);display:flex;align-items:center;padding:104px 0 64px;background:radial-gradient(circle at 78% 48%,rgba(14,124,123,.12),transparent 31%),linear-gradient(135deg,var(--paper),var(--tint))}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(32px,5vw,72px);align-items:center;width:100%}
.hero-copy{max-width:660px}
.kicker{display:inline-flex;align-items:center;padding:8px 14px;border:1px solid rgba(14,124,123,.2);border-radius:999px;background:rgba(14,124,123,.07);color:var(--teal);font-weight:700;font-size:.8rem;letter-spacing:.04em;margin-bottom:22px}
.hero h1{font-size:clamp(2.5rem,5.6vw,5rem);font-weight:700;line-height:1.02;letter-spacing:-.035em}
.lede{font-size:clamp(1.05rem,1.5vw,1.2rem);color:var(--mute);margin:22px 0 30px;max-width:32em}
.cta-row{display:flex;gap:14px;flex-wrap:wrap}
.btn{padding:14px 24px;border-radius:999px;font-weight:700;transition:transform .2s,background .2s,box-shadow .2s}
.btn.primary{background:var(--saffron);color:#1b1300}
.btn.primary:hover{transform:translateY(-2px);background:#ffb42e;box-shadow:0 10px 24px rgba(242,163,27,.24)}
.btn.primary:disabled{opacity:.6;cursor:wait}
.btn.ghost{border:1.5px solid var(--ink);background:rgba(243,241,236,.35)}
.btn.ghost:hover{background:var(--ink);color:var(--paper)}
.ring{position:relative;width:100%;max-width:460px;aspect-ratio:1;margin:0 auto;filter:drop-shadow(0 18px 35px rgba(18,32,58,.08))}
.ring svg{width:100%;height:100%;animation:turn 60s linear infinite}
.ring-text{font:700 21px 'Manrope',sans-serif;fill:var(--ink);letter-spacing:2px}
.ring-line{fill:none;stroke:var(--ink);stroke-opacity:.25;stroke-dasharray:3 7}
.ring-core{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.ring-core b{font-size:clamp(2.6rem,6vw,4.2rem);line-height:1;color:var(--teal)}
.ring-core span{font-size:.9rem;color:var(--mute)}
@keyframes turn{to{transform:rotate(360deg)}}

/* stats */
.stats{background:var(--ink);color:var(--paper);padding:22px 0}
.stats-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0}
.stats-row>div{display:grid;gap:8px;padding:10px 24px;border-left:1px solid rgba(243,241,236,.16)}
.stats-row>div:first-child{border-left:0}
.stats-row b{display:block;font-size:clamp(2rem,3.5vw,3rem);line-height:1;color:var(--saffron)}
.stats-row span{color:rgba(243,241,236,.78);font-size:.9rem}

/* sections */
.sec{padding:clamp(44px,4.5vw,60px) 0}
.sec.tint{background:var(--tint)}
.sec.dark{background:var(--ink);color:var(--paper)}
.sec h2{font-size:clamp(1.9rem,3.6vw,3rem);font-weight:800;letter-spacing:-.025em;line-height:1.1;max-width:16em}
.sub{color:var(--mute);margin-top:14px;max-width:34em}
.dark .sub{color:rgba(243,241,236,.7)}
.split{display:grid;grid-template-columns:.8fr 1.2fr;gap:40px;align-items:start}
.about-head{display:block;margin-bottom:28px}
.about-head h2{max-width:18ch}
.about-head .sub{display:flex;align-items:center;gap:10px;max-width:32ch;margin:10px 0 0;text-align:left}
.about-head .sub::before{content:'';flex:0 0 24px;height:2px;background:var(--saffron)}
.defs{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:16px}
.defs div{grid-column:span 2;display:flex;flex-direction:column;gap:10px;min-height:136px;padding:22px;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.58);box-shadow:0 10px 30px rgba(18,32,58,.035);transition:transform .2s,box-shadow .2s}
.defs div:hover{transform:translateY(-2px);box-shadow:0 12px 24px rgba(18,32,58,.07)}
.defs div:nth-child(4){grid-column:2/span 2}
.defs div:nth-child(5){grid-column:4/span 2}
.defs dt{font:800 1.25rem 'Manrope',sans-serif;color:var(--teal)}
.defs dd{color:var(--mute);line-height:1.5}

.svc{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}
.svc li{display:grid;grid-template-columns:48px minmax(0,1fr);grid-template-rows:auto 1fr;gap:14px;align-items:center;min-height:178px;padding:22px;border:1px solid rgba(243,241,236,.16);border-radius:18px;background:rgba(243,241,236,.045);transition:transform .2s,border-color .2s,background .2s}
.svc li:hover{transform:translateY(-3px);border-color:rgba(242,163,27,.5);background:rgba(243,241,236,.08)}
.svc li:last-child{border-bottom:1px solid rgba(243,241,236,.16)}
.svc-icon{grid-row:1;width:48px;height:48px;object-fit:contain;background:var(--paper);border-radius:14px;padding:9px}
.svc h3{font-size:1.2rem;font-weight:700;line-height:1.2}
.svc p{grid-column:1/-1;align-self:start;color:rgba(243,241,236,.75);font-size:.95rem;line-height:1.55}
.fallback{display:grid;place-items:center;width:56px;height:56px;border-radius:14px;background:var(--saffron);color:#1b1300;font-weight:800}

.why-section{padding:clamp(40px,3.5vw,48px) 0}
.why-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:24px}
.why-intro{display:flex;flex-direction:column;align-items:flex-start;gap:14px}
.why-kicker{color:var(--teal);font-size:.8rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.why{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.why-card{min-height:176px;display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:22px;border:1px solid var(--line);border-top:3px solid var(--saffron);border-radius:8px 20px 20px 20px;background:var(--paper);box-shadow:0 10px 24px rgba(18,32,58,.04);transition:transform .2s,box-shadow .2s,border-color .2s}
.why-card:hover{transform:translateY(-3px);border-color:rgba(14,124,123,.4);box-shadow:0 14px 28px rgba(18,32,58,.08)}
.why-number{color:var(--teal);font:800 .82rem 'Manrope',sans-serif;letter-spacing:.1em}
.why-card h3{font-size:1.2rem;line-height:1.2}
.why-card p{color:var(--mute);font-size:.96rem;line-height:1.55}
.partner-layout{display:grid;grid-template-columns:minmax(220px,.7fr) minmax(0,1.3fr);gap:40px;align-items:center}
.partners{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:0}
.partners div{min-height:84px;display:flex;flex-direction:column;justify-content:center;gap:4px;padding:18px 20px;border:1px solid var(--line);border-left:3px solid var(--teal);border-radius:16px;background:var(--paper);box-shadow:0 10px 24px rgba(18,32,58,.04);transition:transform .2s,box-shadow .2s}
.partners div:hover{transform:translateY(-3px);box-shadow:0 14px 28px rgba(18,32,58,.09)}
.partners b{display:block;font-size:1.35rem}.partners span{color:var(--mute);font-size:.95rem}

.clients{width:100%;overflow:hidden;margin-top:28px}
.clients-track{display:flex;width:max-content;animation:clients-slide 34s linear infinite;will-change:transform}
.clients:hover .clients-track,.clients:focus-within .clients-track{animation-play-state:paused}
.clients-group{display:flex;align-items:flex-start;gap:24px;padding-right:24px}
.clients figure{flex:0 0 170px;text-align:center}
.clients img,.clients .fallback{width:100%;height:100px;object-fit:contain;background:#fff;border:1px solid var(--line);border-radius:18px;padding:14px;box-shadow:0 8px 24px rgba(18,32,58,.05)}
.clients .fallback{font-size:2rem;color:var(--teal);background:#fff}
.clients figcaption{margin-top:10px;font-weight:500;font-size:.95rem}
@keyframes clients-slide{to{transform:translateX(-50%)}}

.quotes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:32px}
.quotes blockquote{position:relative;background:var(--paper);padding:22px;border:1px solid var(--line);border-radius:8px 22px 22px 22px;display:flex;flex-direction:column;justify-content:space-between;gap:16px;transition:transform .2s,box-shadow .2s}
.quotes blockquote:hover{transform:translateY(-3px);box-shadow:0 12px 26px rgba(18,32,58,.08)}
.quotes blockquote:first-child{grid-column:span 2;grid-row:span 2;padding:30px;border-color:var(--ink);background:var(--ink);color:var(--paper);border-radius:8px 28px 8px 28px}
.quotes blockquote:first-child::before{content:'“';color:var(--saffron);font:800 4rem/.7 'Manrope',sans-serif}
.quotes blockquote:first-child p{max-width:28ch;font-size:clamp(1.25rem,2vw,1.7rem);line-height:1.35}
.quotes p{font-size:1.05rem}
.quotes footer{font-size:.9rem;color:var(--mute)}
.quotes footer b{display:block;color:var(--ink);font-size:1rem}
.quotes blockquote:first-child footer{color:rgba(243,241,236,.72)}
.quotes blockquote:first-child footer b{color:var(--saffron)}

.faq-intro{align-self:stretch;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:32px;border:1px solid var(--line);border-radius:22px;background:linear-gradient(145deg,var(--tint),var(--paper))}
.faq-kicker{margin-bottom:14px;color:var(--teal);font-size:.8rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.faq-intro p{max-width:34ch;margin-top:16px;color:var(--mute)}
.faq-contact{display:inline-flex;align-items:center;gap:10px;margin-top:24px;flex:0 0 auto;width:auto}
.faq{display:grid;align-content:start;gap:12px}
.faq>div{overflow:hidden;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.55);transition:background .2s,border-color .2s,box-shadow .2s}
.faq>div.open{border-color:rgba(14,124,123,.35);background:var(--paper);box-shadow:0 8px 24px rgba(18,32,58,.06)}
.faq button{width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;text-align:left;padding:16px 18px;font-weight:700;font-size:1.04rem}
.faq i{flex:none;width:34px;height:34px;position:relative;margin:0;border:1px solid var(--line);border-radius:50%;background:var(--tint);transition:background .2s,border-color .2s}
.faq i::before,.faq i::after{content:'';position:absolute;left:10px;right:10px;top:16px;height:2px;background:var(--teal);transition:transform .25s,background .2s}
.faq i::after{transform:rotate(90deg)}
.faq .open i::after{transform:none}
.faq .open i{border-color:var(--teal);background:var(--teal)}
.faq .open i::before,.faq .open i::after{background:var(--paper)}
.faq p{padding:0 68px 18px 18px;color:var(--mute);line-height:1.6;animation:fade .3s}
@keyframes fade{from{opacity:0}to{opacity:1}}

.contact{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:32px;align-items:start}
.contact form{display:flex;flex-direction:column;gap:14px;padding:28px;border:1px solid rgba(243,241,236,.16);border-radius:22px;background:rgba(243,241,236,.045)}
.contact label{display:flex;flex-direction:column;gap:6px;font-weight:500;font-size:.95rem}
.contact input,.contact textarea{font:inherit;padding:13px 15px;border-radius:12px;border:1px solid rgba(243,241,236,.24);background:rgba(243,241,236,.07);color:var(--paper);resize:vertical}
.contact input:focus,.contact textarea:focus{outline:none;border-color:var(--saffron)}
.contact .btn{align-self:flex-start}
.ceo{padding:22px 22px 18px;border:1px solid rgba(243,241,236,.18);border-left:4px solid var(--saffron);border-radius:8px 22px 22px 22px;background:rgba(243,241,236,.06)}
.ceo::before{content:'“';display:block;margin-bottom:10px;color:var(--saffron);font:800 3.2rem/.8 'Manrope',sans-serif}
.ceo-copy{max-width:38ch;color:var(--paper);font:500 clamp(1.05rem,1.35vw,1.25rem)/1.5 'Manrope',sans-serif}
.ceo-byline{display:flex;align-items:center;gap:12px;margin-top:18px;padding-top:14px;border-top:1px solid rgba(243,241,236,.16)}
.ceo-avatar{flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:var(--saffron);color:var(--ink);font:800 .95rem 'Manrope',sans-serif}
.ceo-identity{display:grid;gap:2px}
.ceo-identity strong{color:var(--paper);font:700 1rem/1.2 'Manrope',sans-serif}
.ceo-identity small{color:var(--saffron);font-size:.75rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:24px 0 12px}
.tabs button{padding:8px 16px;border-radius:999px;border:2px solid rgba(243,241,236,.3);font-size:.92rem;font-weight:500}
.tabs button.on{background:var(--paper);color:var(--ink);border-color:var(--paper)}
.offices iframe{width:100%;height:260px;border:0;border-radius:18px}

.foot{background:#0b1426;color:rgba(243,241,236,.75);padding:56px 0 20px;border-top:1px solid rgba(243,241,236,.1)}
.foot-grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:40px}
.foot-logo{height:96px;margin-bottom:10px}
.foot p{max-width:24em}
.foot h4{color:var(--paper);margin-bottom:14px}
.foot-grid button{display:block;padding:5px 0;color:inherit;text-align:left}
.foot-grid button:hover{color:var(--saffron)}
.social{display:flex;gap:12px;margin-top:16px}
.social a{width:42px;height:42px;border-radius:50%;background:rgba(243,241,236,.9);display:grid;place-items:center}
.social img{width:22px;height:22px;object-fit:contain}
.copy{margin:32px auto 0;max-width:1160px;padding:16px 24px 0;border-top:1px solid rgba(243,241,236,.15);font-size:.9rem}

.toast{position:fixed;top:84px;right:20px;z-index:200;max-width:calc(100% - 40px);padding:14px 20px;border-radius:10px;font-weight:500;box-shadow:0 12px 30px rgba(0,0,0,.2);animation:fade .3s}
.toast.success{background:#dff5ec;color:#0b4a33;border-left:5px solid #12a06e}
.toast.error{background:#fde8e8;color:#7a1c24;border-left:5px solid #d23b4a}
.loader{position:fixed;inset:0;z-index:300;background:rgba(18,32,58,.55);display:grid;place-items:center}
.loader div{background:#fff;color:var(--ink);padding:24px 32px;border-radius:14px;display:flex;gap:14px;align-items:center;font-weight:500}
.loader i{width:24px;height:24px;border:3px solid var(--tint);border-top-color:var(--ink);border-radius:50%;animation:turn .8s linear infinite}

@media (max-width:960px){
  .links{display:none}.burger{display:flex}
  .hero{min-height:auto;padding:88px 0 44px}
  .hero-grid,.split,.contact{grid-template-columns:1fr;gap:24px}
  .why-layout{gap:20px}
  .defs{grid-template-columns:repeat(2,minmax(0,1fr))}
  .defs div,.defs div:nth-child(4),.defs div:nth-child(5){grid-column:auto}
  .defs div:nth-child(5){grid-column:1/-1}
  .partner-layout{grid-template-columns:1fr;gap:20px}
  .ring{max-width:clamp(240px,42vw,340px)}
  .stats-row,.why,.partners{grid-template-columns:repeat(2,minmax(0,1fr))}
  .quotes{grid-template-columns:repeat(2,minmax(0,1fr))}
  .quotes blockquote:first-child{grid-column:1/-1;grid-row:auto}
  .svc{grid-template-columns:repeat(2,minmax(0,1fr))}
  .svc li{grid-template-columns:48px minmax(0,1fr)}
  .svc li p{grid-column:1/-1}
  .foot-grid{grid-template-columns:1fr 1fr}.foot-grid>div:first-child{grid-column:1/-1}
}
@media (max-width:600px){
  .sec{padding:44px 0}.hero{padding:80px 0 32px}
  .hero-grid{gap:20px}
  .about-head{margin-bottom:20px}
  .defs{grid-template-columns:1fr;gap:12px}
  .defs div,.defs div:nth-child(5){grid-column:auto;min-height:0;padding:18px}
  .faq-intro{padding:24px}
  .faq-contact{flex:0 0 auto;width:auto}
  .faq button{padding:14px;font-size:1rem}
  .faq p{padding:0 58px 16px 14px}
  .kicker{margin-bottom:12px}
  .lede{font-size:1.05rem;margin:16px 0 20px}
  .cta-row{gap:10px}
  .btn{width:auto;flex:1;min-width:0;padding:12px 8px;font-size:.9rem;white-space:nowrap}
  .ring{max-width:min(220px,62vw)}
  .ceo{padding:22px 18px 18px}
  .clients-group{gap:16px;padding-right:16px}
  .clients figure{flex-basis:138px}
  .nav{padding:10px 16px}.brand-mark{height:36px}.brand-word{height:22px}
  .stats{padding:14px 0}
  .stats-row>div{padding:12px 10px;border-left:0;border-top:1px solid rgba(243,241,236,.16)}
  .stats-row>div:nth-child(-n+2){border-top:0}
  .svc{grid-template-columns:1fr;gap:12px;margin-top:24px}
  .svc li{min-height:0;padding:18px}
  .contact form{padding:20px}
  .contact .btn{width:auto}
  .quotes,.why{grid-template-columns:1fr}
  .why-card{min-height:0;padding:20px}
  .quotes blockquote:first-child{grid-column:auto;grid-row:auto;padding:24px}
  .partners{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  .partners div{padding:14px}
  .partners b{font-size:1.1rem}
  .defs div{grid-template-columns:1fr;gap:4px}
  .btn{width:100%;text-align:center}
}
@media (prefers-reduced-motion:reduce){
  .ring svg,.loader i,.clients-track{animation:none}
  .clients{overflow-x:auto}
  html{scroll-behavior:auto}
}

/* Full homepage visual system */
.t360 main section[id]{scroll-margin-top:100px}
.nav{top:12px;left:0;right:0;width:calc(100% - 32px);max-width:1240px;margin:0 auto;padding:8px 18px;border:1px solid rgba(20,38,46,.1);border-radius:18px}
.nav.solid{background:rgba(238,243,241,.96);box-shadow:0 12px 34px rgba(20,38,46,.1)}
.links button{padding:9px 13px}

.hero{position:relative;isolation:isolate;overflow:hidden;min-height:min(92svh,900px);padding:138px 0 116px;background:radial-gradient(circle at 75% 44%,rgba(14,124,123,.11),transparent 30%),linear-gradient(112deg,var(--paper) 0 57%,var(--tint) 57% 100%)}
.hero::before{content:'';position:absolute;z-index:-1;right:-12%;top:-30%;width:58vw;height:150%;border:1px solid rgba(14,124,123,.12);border-radius:50%;transform:rotate(-18deg)}
.hero-grid{grid-template-columns:minmax(0,1.08fr) minmax(360px,.92fr);gap:clamp(36px,6vw,88px)}
.hero-copy{max-width:680px}
.kicker{padding:8px 13px;border:0;border-left:3px solid var(--saffron);border-radius:0;background:transparent;color:var(--teal);font-size:.77rem;letter-spacing:.11em;text-transform:uppercase}
.hero h1{max-width:12ch;font-size:clamp(3.1rem,6.5vw,6rem);line-height:.98;letter-spacing:-.035em}
.hero-accent{color:var(--teal)}
.lede{max-width:30em;font-size:clamp(1.05rem,1.4vw,1.2rem);line-height:1.7}
.cta-row{gap:12px}
.btn{border-radius:12px;padding:14px 22px}
.btn.primary{box-shadow:0 8px 18px rgba(242,163,27,.16)}
.btn.ghost{border-width:1px;background:transparent}
.hero-visual{position:relative;display:grid;place-items:center;min-height:500px;aspect-ratio:1.02;max-width:540px;width:100%;margin-inline:auto;overflow:hidden;border:1px solid rgba(18,32,58,.1);border-radius:46% 46% 32px 32px;background:radial-gradient(circle at 50% 45%,rgba(255,255,255,.94),rgba(243,241,236,.66) 50%,rgba(14,124,123,.07));box-shadow:0 28px 80px rgba(18,32,58,.1)}
.hero-visual::before,.hero-visual::after{content:'';position:absolute;pointer-events:none;border:1px solid rgba(14,124,123,.14);border-radius:50%}
.hero-visual::before{inset:9%}
.hero-visual::after{inset:17%;border-color:rgba(242,163,27,.2)}
.ring{z-index:1;width:90%;max-width:450px;filter:none}
.ring svg{animation:turn 60s linear infinite}
.ring-line{stroke-opacity:.34}
.stats{position:relative;z-index:3;width:calc(100% - 64px);max-width:1180px;margin:-42px auto 0;padding:16px 18px;border:1px solid rgba(243,241,236,.12);border-radius:24px;background:var(--ink);box-shadow:0 20px 50px rgba(18,32,58,.18)}
.stats-row>div{padding:12px 24px}
.stats-row b{font-size:clamp(2rem,3.2vw,2.8rem)}
.stats-row span{font-size:.85rem;letter-spacing:.02em}

.section-eyebrow{display:inline-flex;align-items:center;gap:10px;margin-bottom:16px;color:var(--teal);font-size:.72rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.section-eyebrow::before{content:'';width:22px;height:2px;background:var(--saffron)}
.sec{padding:clamp(64px,7vw,100px) 0}
.about-section{padding-top:96px;padding-bottom:96px}
.about-layout{display:grid;grid-template-columns:minmax(250px,.8fr) minmax(0,1.4fr);gap:clamp(36px,6vw,88px);align-items:center}
.about-head{margin:0;padding-left:22px;border-left:3px solid var(--saffron)}
.about-head h2{max-width:12ch;font-size:clamp(2.5rem,4.4vw,4rem);line-height:1.02;letter-spacing:-.045em}
.about-head .sub{display:block;margin-top:18px;font-size:1.08rem;line-height:1.5}
.about-head .sub::before{display:none}
.defs{gap:12px}
.defs div{min-height:154px;padding:21px;border-color:rgba(18,32,58,.09);border-radius:20px;background:rgba(255,255,255,.72);box-shadow:0 14px 34px rgba(18,32,58,.055)}
.defs div:hover{transform:translateY(-4px);box-shadow:0 18px 34px rgba(18,32,58,.1)}
.defs dt{font-size:1.35rem}
.defs dd{font-size:.94rem}

.services-section{position:relative;overflow:hidden;background:linear-gradient(135deg,#12203a,#182c47)}
.services-section::before{content:'';position:absolute;top:-210px;right:-150px;width:520px;height:520px;border:1px solid rgba(243,241,236,.1);border-radius:50%;box-shadow:0 0 0 44px rgba(243,241,236,.025),0 0 0 88px rgba(243,241,236,.02);pointer-events:none}
.services-section .wrap{position:relative}
.section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:32px}
.section-heading h2{max-width:14ch;font-size:clamp(2.6rem,4.5vw,4rem);line-height:1;letter-spacing:-.04em}
.section-heading .sub{max-width:32ch;margin:0 0 4px;color:rgba(243,241,236,.72);font-size:1.05rem}
.services-section .section-eyebrow{color:var(--saffron)}
.svc{grid-template-columns:repeat(6,minmax(0,1fr));gap:14px;margin-top:42px}
.svc li{grid-column:span 2;grid-template-columns:52px minmax(0,1fr);grid-template-rows:auto 1fr;min-height:196px;gap:16px;padding:23px;border:1px solid rgba(243,241,236,.13);border-radius:22px;background:rgba(243,241,236,.055)}
.svc li:nth-child(4){grid-column:2/span 2}
.svc li:nth-child(5){grid-column:4/span 2}
.svc li:hover{transform:translateY(-5px);border-color:rgba(242,163,27,.55);background:rgba(243,241,236,.09)}
.svc li:last-child{border-bottom:1px solid rgba(243,241,236,.13)}
.svc-icon{width:50px;height:50px;border-radius:15px}
.svc h3{font-size:1.18rem;line-height:1.2}
.svc p{font-size:.92rem;line-height:1.6}

.why-section{padding:78px 0}
.why-layout{gap:30px}
.why-intro{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,.8fr);align-items:end;gap:16px 36px}
.why-intro .section-eyebrow{grid-column:1/-1;margin:0}
.why-intro h2{max-width:15ch;font-size:clamp(2.3rem,4vw,3.6rem);line-height:1.02;letter-spacing:-.04em}
.why{gap:12px}
.why-card{position:relative;min-height:200px;padding:23px;border:1px solid rgba(18,32,58,.1);border-top:0;border-radius:20px;background:linear-gradient(145deg,#fff,var(--paper));box-shadow:0 12px 30px rgba(18,32,58,.05)}
.why-card::before{content:'';position:absolute;top:0;left:22px;right:22px;height:3px;border-radius:0 0 4px 4px;background:var(--saffron)}
.why-card:hover{transform:translateY(-5px);border-color:rgba(14,124,123,.3)}
.why-number{font-size:.78rem}
.why-card h3{font-size:1.15rem}
.why-card p{font-size:.92rem}

.sec.tint{background:linear-gradient(135deg,var(--tint),#e3ebe8)}
.partner-layout{display:block}
.partner-heading{margin-bottom:28px}
.partner-heading h2{max-width:none;font-size:clamp(2.5rem,4.1vw,3.8rem);line-height:1.02;letter-spacing:-.04em}
.partners{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.partners div{position:relative;min-height:142px;justify-content:space-between;padding:22px;border:1px solid rgba(18,32,58,.1);border-top:3px solid var(--teal);border-radius:18px;background:rgba(243,241,236,.8);box-shadow:0 12px 28px rgba(18,32,58,.045)}
.partners div::before{color:var(--teal);font:800 .76rem 'Manrope',sans-serif;letter-spacing:.1em}
.partners div:nth-child(1)::before{content:'01'}
.partners div:nth-child(2)::before{content:'02'}
.partners div:nth-child(3)::before{content:'03'}
.partners div:nth-child(4)::before{content:'04'}
.partners b{font-size:1.4rem}
.partners span{font-size:.9rem}
.partners b{font-size:1.4rem}
.partners span{font-size:.9rem}

.clients-section{overflow:hidden;padding:74px 0 82px;background:var(--ink);color:var(--paper)}
.clients-section .section-eyebrow{color:var(--saffron)}
.clients-heading h2{max-width:18ch;font-size:clamp(2.3rem,4vw,3.6rem);line-height:1.05;letter-spacing:-.04em}
.clients{margin-top:34px}
.clients-group{gap:16px;padding-right:16px}
.clients figure{flex-basis:190px}
.clients img,.clients .fallback{height:108px;border-color:rgba(18,32,58,.1);border-radius:18px;background:#fff}
.clients figcaption{color:rgba(243,241,236,.8);font-size:.88rem}

.testimonials-section h2{max-width:14ch;font-size:clamp(2.5rem,4.2vw,3.8rem);line-height:1.02;letter-spacing:-.04em}
.quotes{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:34px}
.quotes blockquote{min-height:168px;padding:24px;border:1px solid rgba(18,32,58,.1);border-radius:20px;background:rgba(243,241,236,.86)}
.quotes blockquote:first-child{min-height:350px;padding:32px;border-color:transparent;border-radius:26px 8px 26px 26px;background:var(--ink)}
.quotes blockquote:first-child p{font-size:clamp(1.35rem,2.1vw,1.8rem)}
.quotes p{font-size:1rem;line-height:1.55}
.quotes footer{font-size:.84rem}

.faq-layout{grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);gap:22px;align-items:stretch}
.faq-intro{min-height:100%;padding:clamp(28px,4vw,48px);border:0;border-radius:26px;background:var(--ink);color:var(--paper)}
.faq-intro .section-eyebrow{color:var(--saffron)}
.faq-intro h2{max-width:10ch;font-size:clamp(2.3rem,3.6vw,3.5rem);line-height:1.02;letter-spacing:-.04em}
.faq-intro p{max-width:30ch;margin-top:18px;color:rgba(243,241,236,.72)}
.faq-contact{margin-top:28px;border-color:rgba(243,241,236,.55);color:var(--paper)}
.faq-contact:hover{background:var(--paper);color:var(--ink)}
.faq{gap:10px}
.faq>div{border-color:rgba(18,32,58,.1);border-radius:17px;background:#fff}
.faq>div.open{border-color:rgba(14,124,123,.4);background:var(--paper)}
.faq button{padding:17px 18px;font-size:1rem;line-height:1.35}
.faq p{padding:0 68px 18px 18px;font-size:.94rem}

.contact-section{position:relative;overflow:hidden;background:linear-gradient(135deg,#12203a,#182c47)}
.contact-section::before{content:'';position:absolute;left:-200px;bottom:-320px;width:600px;height:600px;border:1px solid rgba(243,241,236,.1);border-radius:50%;box-shadow:0 0 0 50px rgba(243,241,236,.02),0 0 0 100px rgba(243,241,236,.018)}
.contact{position:relative;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,52px);align-items:start}
.contact form{padding:clamp(24px,3vw,38px);border:0;border-radius:26px;background:var(--paper);color:var(--ink);box-shadow:0 20px 48px rgba(0,0,0,.14)}
.contact form .section-eyebrow{color:var(--teal)}
.contact form h2{max-width:12ch;margin-bottom:8px;color:var(--ink);font-size:clamp(2.2rem,3.6vw,3.3rem);line-height:1.02;letter-spacing:-.04em}
.contact label{color:var(--ink);font-size:.9rem}
.contact input,.contact textarea{padding:13px 14px;border:1px solid rgba(18,32,58,.17);border-radius:12px;background:#fff;color:var(--ink)}
.contact input:focus,.contact textarea:focus{border-color:var(--teal)}
.contact .btn{align-self:stretch}
.offices{padding-top:4px}
.ceo{padding:26px;border-radius:24px;background:rgba(243,241,236,.07)}
.ceo-copy{font-size:clamp(1.1rem,1.5vw,1.35rem)}
.tabs{gap:7px;margin:20px 0 12px}
.tabs button{padding:8px 12px;border-width:1px;font-size:.82rem}
.offices iframe{height:280px;border:1px solid rgba(243,241,236,.15);border-radius:20px}

.foot{padding:62px 0 22px}
.foot-grid{grid-template-columns:minmax(0,1.7fr) minmax(150px,.8fr) minmax(150px,.8fr);gap:clamp(24px,5vw,72px)}
.foot-logo{height:82px;object-fit:contain;object-position:left center}
.foot p{font-size:.93rem;line-height:1.65}
.foot h4{font-size:1.1rem}
.foot-grid button{font-size:.9rem}
.social a{transition:transform .2s,background .2s}
.social a:hover{transform:translateY(-3px);background:#fff}
.copy{max-width:1240px}

@media (max-width:960px){
  .hero{min-height:auto;padding:132px 0 92px}
  .hero-grid{grid-template-columns:1fr;gap:38px}
  .hero-copy{max-width:740px}
  .hero h1{max-width:14ch}
  .hero-visual{min-height:0;width:min(100%,500px);aspect-ratio:1.05}
  .ring{max-width:420px}
  .stats{margin-top:-34px}
  .about-layout{grid-template-columns:1fr;gap:32px;align-items:start}
  .about-head h2{max-width:18ch}
  .defs{grid-template-columns:repeat(6,minmax(0,1fr))}
  .defs div,.defs div:nth-child(4),.defs div:nth-child(5){grid-column:span 2}
  .defs div:nth-child(5){grid-column:span 2}
  .section-heading{align-items:flex-start}
  .svc{grid-template-columns:repeat(2,minmax(0,1fr))}
  .svc li,.svc li:nth-child(4),.svc li:nth-child(5){grid-column:auto}
  .why-intro{grid-template-columns:1fr}
  .why-intro .section-eyebrow{grid-column:auto}
  .why{grid-template-columns:repeat(2,minmax(0,1fr))}
  .partner-layout{grid-template-columns:1fr;gap:28px}
  .partner-heading h2{max-width:18ch}
  .partners{grid-template-columns:repeat(2,minmax(0,1fr))}
  .quotes{grid-template-columns:repeat(2,minmax(0,1fr))}
  .quotes blockquote:first-child{grid-column:1/-1;grid-row:auto;min-height:260px}
  .faq-layout{grid-template-columns:1fr}
  .faq-intro{min-height:0}
  .faq-intro h2{max-width:16ch}
  .contact{grid-template-columns:1fr}
  .contact form{max-width:720px}
  .offices{max-width:720px}
}
@media (max-width:600px){
  .nav{top:8px;width:calc(100% - 20px);padding:7px 10px;border-radius:16px}
  .brand{gap:7px}
  .brand-mark{height:34px}
  .brand-word{height:21px}
  .hero{padding:104px 0 66px;background:radial-gradient(circle at 80% 47%,rgba(14,124,123,.1),transparent 34%),var(--paper)}
  .hero::before{right:-55%;width:115vw}
  .hero-grid{gap:28px}
  .kicker{max-width:100%;font-size:.66rem;letter-spacing:.08em}
  .hero h1{font-size:clamp(2.65rem,12vw,3.5rem);max-width:12ch}
  .lede{margin:18px 0 22px;font-size:1rem}
  .cta-row{display:grid;grid-template-columns:1fr 1fr;gap:9px}
  .btn{width:auto;min-width:0;padding:13px 10px;font-size:.87rem;white-space:normal}
  .hero-visual{min-height:0;width:100%;aspect-ratio:1.08;border-radius:40% 40% 26px 26px}
  .ring{max-width:min(330px,88vw)}
  .stats{width:calc(100% - 24px);margin-top:-26px;padding:10px;border-radius:19px}
  .stats-row{grid-template-columns:repeat(2,minmax(0,1fr))}
  .stats-row>div{padding:12px 10px;border-top:1px solid rgba(243,241,236,.16);border-left:0}
  .stats-row>div:nth-child(-n+2){border-top:0}
  .stats-row b{font-size:1.85rem}
  .stats-row span{font-size:.76rem}
  .sec,.about-section{padding:58px 0}
  .section-eyebrow{margin-bottom:13px;font-size:.65rem}
  .about-layout{gap:24px}
  .about-head{padding-left:16px}
  .about-head h2,.section-heading h2,.why-intro h2,.partner-heading h2,.testimonials-section h2,.clients-heading h2{font-size:2.45rem}
  .defs{grid-template-columns:1fr;gap:10px}
  .defs div,.defs div:nth-child(4),.defs div:nth-child(5){grid-column:auto;min-height:0;padding:18px}
  .services-section{padding:62px 0}
  .section-heading{display:block}
  .section-heading h2{max-width:12ch}
  .section-heading .sub{margin-top:14px;font-size:.96rem}
  .svc{grid-template-columns:1fr;gap:10px;margin-top:26px}
  .svc li,.svc li:nth-child(4),.svc li:nth-child(5){grid-column:auto;min-height:0;padding:18px}
  .svc p{font-size:.9rem}
  .why-section{padding:58px 0}
  .why{grid-template-columns:1fr;gap:10px}
  .why-card{min-height:0;padding:20px}
  .partner-layout{gap:22px}
  .partners{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
  .partners div{min-height:112px;padding:14px}
  .partners b{font-size:1.08rem}
  .partners span{font-size:.78rem}
  .clients-section{padding:58px 0 64px}
  .clients{margin-top:24px}
  .clients-group{gap:12px;padding-right:12px}
  .clients figure{flex-basis:148px}
  .clients img,.clients .fallback{height:88px;padding:10px}
  .clients figcaption{font-size:.78rem}
  .quotes{grid-template-columns:1fr;gap:10px;margin-top:24px}
  .quotes blockquote,.quotes blockquote:first-child{grid-column:auto;grid-row:auto;min-height:0;padding:22px;border-radius:19px}
  .quotes blockquote:first-child p{font-size:1.28rem}
  .faq-layout{gap:14px}
  .faq-intro{padding:24px;border-radius:21px}
  .faq-intro h2{font-size:2.4rem}
  .faq-contact{margin-top:20px}
  .faq button{padding:14px;font-size:.91rem}
  .faq p{padding:0 56px 16px 14px;font-size:.88rem}
  .contact{gap:28px}
  .contact form{padding:22px 18px;border-radius:22px}
  .contact form h2{font-size:2.4rem}
  .contact .btn{width:100%}
  .ceo{padding:22px}
  .tabs{gap:6px}
  .tabs button{padding:7px 9px;font-size:.74rem}
  .offices iframe{height:230px}
  .foot{padding:48px 0 18px}
  .foot-grid{grid-template-columns:1fr 1fr;gap:26px 18px}
  .foot-grid>div:first-child{grid-column:1/-1}
  .foot-logo{height:64px}
  .copy{margin-top:24px;padding:14px 20px 0;font-size:.8rem}
}
@media (prefers-reduced-motion:reduce){
  .hero-visual,.svc li,.why-card,.partners div,.quotes blockquote,.social a{transition:none}
  .hero-visual::before,.hero-visual::after{animation:none}
}

/* Distinct high-contrast homepage art direction */
.home-v2{--teal:var(--t360-blue)}
.home-v2 .hero{color:var(--ink);background:var(--paper)}
.home-v2 .hero::before{display:none}
.home-v2 .hero-grid{position:relative;z-index:1}
.home-v2 .kicker{color:var(--teal)}
.home-v2 .hero h1{color:var(--ink)}
.home-v2 .hero-accent{color:var(--teal)}
.home-v2 .hero .kicker{border-left-color:var(--saffron)}
.home-v2 .hero .btn.primary{background:var(--saffron);color:var(--ink);box-shadow:0 10px 24px rgba(244,168,29,.25)}
.home-v2 .hero .btn.primary:hover{background:#205da6}
.home-v2 .lede{color:var(--mute)}
.home-v2 .btn.ghost{color:var(--ink);border-color:rgba(20,38,46,.45);background:rgba(238,243,241,.5)}
.home-v2 .btn.ghost:hover{border-color:var(--ink);background:var(--ink);color:var(--paper)}
.home-v2 .hero-visual{overflow:visible;border:0;border-radius:0;background:transparent;box-shadow:none}
.home-v2 .hero-visual::before,.home-v2 .hero-visual::after{display:none}
.home-v2 .stats{margin-top:-48px;border:1px solid rgba(18,32,58,.08);border-top:3px solid var(--teal);background:var(--paper);color:var(--ink);box-shadow:0 24px 60px rgba(18,32,58,.2)}
.home-v2 .stats-row>div{border-color:rgba(18,32,58,.12)}
.home-v2 .stats-row>div:first-child{border-left:0}
.home-v2 .stats-row b{color:var(--teal)}
.home-v2 .stats-row span{color:var(--mute)}
.home-v2 .about-section{background:var(--paper)}
.home-v2 .about-head{border-color:var(--teal)}
.home-v2 .defs div{background:#fff;border-color:rgba(18,32,58,.08);border-top:3px solid #3077c5;box-shadow:0 16px 38px rgba(18,32,58,.07);transition:transform .2s,box-shadow .2s,border-color .2s}
.home-v2 .defs div:hover,.home-v2 .defs div:active{border-top-color:var(--saffron)}
.home-v2 .services-section{background:linear-gradient(140deg,var(--t360-deep),var(--teal) 60%,var(--t360-navy))}
.home-v2 .services-section .section-eyebrow{color:var(--saffron)}
.home-v2 .svc li{border-color:rgba(243,241,236,.16);background:rgba(243,241,236,.065)}
.home-v2 .svc li:nth-child(2),.home-v2 .svc li:nth-child(5){background:rgba(14,124,123,.17)}
.home-v2 .why-section{padding:68px 0 34px;background:var(--tint)}
.home-v2 .why-card{border:1px solid rgba(18,32,58,.1);border-radius:8px 22px 22px 22px;background:#fff}
.home-v2 .why-card::before{background:var(--teal)}
.home-v2 .why-card:nth-child(even)::before{background:var(--saffron)}
.home-v2 .partner-section{padding-top:48px}
.home-v2 .partner-layout{padding-top:4px}
.home-v2 .partners div{min-height:154px;border-top:0;border-left:3px solid var(--teal);background:#fff}
.home-v2 .partners div:nth-child(even){border-left-color:var(--teal)}
.home-v2 .clients-section{background:linear-gradient(130deg,var(--t360-deep),var(--teal) 70%,var(--t360-navy))}
.home-v2 .clients img,.home-v2 .clients .fallback{box-shadow:0 16px 36px rgba(0,0,0,.2)}
.home-v2 .testimonials-section{background:var(--paper)}
.home-v2 .quotes blockquote{border-color:rgba(18,32,58,.08);background:#fff}
.home-v2 .quotes blockquote:first-child{background:var(--teal);color:#fff}
.home-v2 .quotes blockquote:first-child::before{color:var(--saffron)}
.home-v2 .quotes blockquote:first-child footer{color:rgba(255,255,255,.75)}
.home-v2 .quotes blockquote:first-child footer b{color:var(--saffron)}
.home-v2 .faq-intro{background:var(--teal)}
.home-v2 .faq-intro h2{color:#fff}
.home-v2 .faq-intro p{color:rgba(255,255,255,.78)}
.home-v2 .faq-contact{border-color:rgba(255,255,255,.62);color:#fff}
.home-v2 .faq-contact:hover{background:#fff;color:var(--teal)}
.home-v2 .faq>div{background:#fff}
.home-v2 .contact-section{background:linear-gradient(135deg,var(--t360-deep),var(--ink) 65%,var(--teal))}
.home-v2 .contact form{box-shadow:0 24px 60px rgba(0,0,0,.22)}
.home-v2 .contact .btn.primary{background:var(--saffron);color:var(--ink);box-shadow:none}
.home-v2 .contact .btn.primary:hover{background:#205da6}
.home-v2 .ceo{border-left-color:var(--teal);background:rgba(243,241,236,.08)}
.home-v2 .ceo-avatar{background:var(--teal);color:#fff}
.home-v2 .ceo-identity small{color:var(--saffron)}
.home-v2 .foot{background:var(--t360-deep)}

@media (max-width:960px){
  .home-v2 .why-section{padding:50px 0 28px}
  .home-v2 .partner-section{padding-top:38px}
  .home-v2 .hero{min-height:auto;padding:132px 0 94px}
  .home-v2 .hero-grid{grid-template-columns:1fr}
  .home-v2 .hero::before{right:-28%;width:90vw}
  .home-v2 .stats{margin-top:-38px}
}
@media (max-width:600px){
  .home-v2 .hero{padding:104px 0 66px;background:var(--paper)}
  .home-v2 .hero::before{right:-55%;width:115vw}
  .home-v2 .hero-visual{border-radius:40% 40% 26px 26px}
  .home-v2 .stats{margin-top:-26px}
  .home-v2 .why-section{padding:40px 0 24px;background:var(--tint)}
  .home-v2 .partner-section{padding-top:32px}
  .home-v2 .partners div{min-height:112px}
}

.home-v2 .about-head{position:relative;isolation:isolate}
.home-v2 .about-head::after{content:'360°';position:absolute;z-index:-1;right:-12px;bottom:-74px;color:rgba(14,74,87,.08);font:800 clamp(5rem,10vw,8rem)/1 'Manrope',sans-serif;letter-spacing:-.08em}
.home-v2 .svc{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(170px,auto)}
.home-v2 .svc li{grid-column:span 2;min-height:0}
.home-v2 .svc .service-card-1{grid-row:span 2;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;padding:30px}
.home-v2 .svc .service-card-1 .svc-icon{width:64px;height:64px}
.home-v2 .svc .service-card-1 h3{font-size:1.6rem}
.home-v2 .why{gap:0;border-top:1px solid rgba(18,32,58,.16)}
.home-v2 .why-card{min-height:210px;padding:24px 20px 20px;border:0;border-right:1px solid rgba(18,32,58,.14);border-radius:0;background:transparent;box-shadow:none}
.home-v2 .why-card:last-child{border-right:0}
.home-v2 .why-card::before{display:none}
.home-v2 .why-number{font-size:2.1rem;line-height:1;color:var(--teal);letter-spacing:-.04em}
.home-v2 .why-card:nth-child(even) .why-number{color:var(--teal)}
.home-v2 .why-card:hover{transform:none;border-color:rgba(18,32,58,.14);background:rgba(255,255,255,.4);box-shadow:none}
.home-v2 .quotes{grid-template-columns:minmax(0,1.2fr) repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,minmax(150px,auto))}
.home-v2 .quotes blockquote{min-height:0}
.home-v2 .quotes blockquote:first-child{grid-column:1;grid-row:1/4;min-height:100%;border-radius:28px 8px 28px 28px}
.home-v2 .quotes blockquote:nth-child(2){grid-column:2;grid-row:1}
.home-v2 .quotes blockquote:nth-child(3){grid-column:3;grid-row:1}
.home-v2 .quotes blockquote:nth-child(4){grid-column:2;grid-row:2}
.home-v2 .quotes blockquote:nth-child(5){grid-column:3;grid-row:2}
.home-v2 .quotes blockquote:nth-child(6){grid-column:2/4;grid-row:3}

@media (max-width:960px){
  .home-v2 .svc{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(160px,auto)}
  .home-v2 .svc li{grid-column:span 1}
  .home-v2 .svc .service-card-1,.home-v2 .svc .service-card-5{grid-column:1/-1}
  .home-v2 .svc .service-card-1{grid-row:auto;min-height:190px}
  .home-v2 .why{grid-template-columns:repeat(2,minmax(0,1fr))}
  .home-v2 .why-card:nth-child(2){border-right:0}
  .home-v2 .why-card:nth-child(n+3){border-top:1px solid rgba(18,32,58,.14)}
  .home-v2 .quotes{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:auto}
  .home-v2 .quotes blockquote:first-child{grid-column:1/-1;grid-row:auto;min-height:260px}
  .home-v2 .quotes blockquote:nth-child(n+2){grid-column:auto;grid-row:auto}
  .home-v2 .quotes blockquote:nth-child(6){grid-column:1/-1}
}
@media (max-width:600px){
  .home-v2 .about-head::after{right:0;bottom:-52px;font-size:5rem}
  .home-v2 .svc{grid-template-columns:1fr;grid-auto-rows:auto}
  .home-v2 .svc li,.home-v2 .svc .service-card-1{grid-column:auto;grid-row:auto;min-height:0;padding:20px}
  .home-v2 .svc .service-card-1{display:grid;grid-template-columns:52px minmax(0,1fr)}
  .home-v2 .svc .service-card-1 .svc-icon{width:50px;height:50px}
  .home-v2 .svc .service-card-1 h3{font-size:1.18rem}
  .home-v2 .why{grid-template-columns:1fr;border-top:0;border-left:1px solid rgba(18,32,58,.16)}
  .home-v2 .why-card,.home-v2 .why-card:nth-child(2),.home-v2 .why-card:nth-child(n+3){min-height:0;padding:20px 16px;border:0;border-bottom:1px solid rgba(18,32,58,.14);border-radius:0}
  .home-v2 .why-card:last-child{border-bottom:0}
  .home-v2 .why-number{font-size:1.65rem}
  .home-v2 .quotes{grid-template-columns:1fr;grid-template-rows:auto}
  .home-v2 .quotes blockquote:first-child,.home-v2 .quotes blockquote:nth-child(n+2){grid-column:auto;grid-row:auto;min-height:0}
}

/* Unified premium theme */
.t360 h1,.t360 h2,.t360 h3,.t360 h4,.t360 .brand,.t360 b{
  font-family:'Space Grotesk','DM Sans',sans-serif
}
.t360 :focus-visible{outline:3px solid var(--t360-aqua);outline-offset:3px}
.home-v2{color:var(--t360-ink);background:var(--t360-paper)}
.home-v2 .sec{padding-block:clamp(64px,7vw,98px)}

.nav{
  top:14px;left:50%;right:auto;width:min(calc(100% - 32px),1240px);
  transform:translateX(-50%);padding:10px 18px;border:1px solid rgba(48,119,197,.16);
  border-radius:18px;background:rgba(246,249,252,.92);
  box-shadow:0 12px 36px rgba(12,26,46,.12);backdrop-filter:blur(18px)
}
.nav.solid{background:rgba(246,249,252,.97);box-shadow:0 12px 36px rgba(12,26,46,.14)}
.brand{gap:12px}
.brand-mark{height:42px}
.brand-word{height:27px}
.links{gap:5px}
.links button,.drawer button{
  color:var(--t360-ink);border-radius:11px;transition:background .2s,color .2s,transform .2s
}
.links button:hover{background:var(--t360-tint);color:var(--t360-blue)}
.links button.on{color:var(--t360-blue);background:var(--t360-blue-soft,rgba(48,119,197,.1))}
.links button.on::after{height:2px;background:linear-gradient(90deg,var(--t360-blue),var(--t360-aqua))}
.burger{border:1px solid rgba(48,119,197,.18);background:rgba(48,119,197,.07)}
.burger span{background:var(--t360-blue)}
.drawer{background:var(--t360-paper);box-shadow:-18px 0 50px rgba(12,26,46,.16)}
.drawer button.on{color:var(--t360-blue);border-left-color:var(--t360-aqua);background:rgba(48,119,197,.08)}
.drawer .drawer-close{color:var(--t360-ink)}

.home-v2 .hero{
  position:relative;isolation:isolate;overflow:hidden;min-height:min(88svh,860px);
  padding:118px 0 76px;color:var(--t360-on-dark);
  background:radial-gradient(ellipse at 78% 42%,rgba(34,183,165,.2),transparent 32%),
    radial-gradient(ellipse at 16% 12%,rgba(74,67,230,.16),transparent 35%),
    linear-gradient(125deg,#0c1a2e 0%,#123557 58%,#104858 100%)
}
.home-v2 .hero::after{
  content:'';position:absolute;z-index:-1;inset:0;pointer-events:none;opacity:.22;
  background-image:linear-gradient(rgba(232,241,250,.05) 1px,transparent 1px),
    linear-gradient(90deg,rgba(232,241,250,.05) 1px,transparent 1px);
  background-size:56px 56px;mask-image:linear-gradient(90deg,transparent,#000 45%,transparent)
}
.home-v2 .hero-grid{position:relative;z-index:1}
.home-v2 .hero .kicker{
  padding:8px 13px;border:1px solid rgba(34,183,165,.3);border-radius:999px;
  background:rgba(34,183,165,.09);color:#72dfd0;letter-spacing:.08em
}
.home-v2 .hero h1{
  max-width:15ch;color:#f6f9fc;font-size:clamp(2.8rem,5.6vw,5.3rem);
  line-height:.99;letter-spacing:-.055em
}
.home-v2 .hero-accent{
  color:#8fc3f4;
  background:linear-gradient(100deg,#83b8f1 0%,#56a9d8 48%,#43d0b8 100%);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent
}
.home-v2 .hero .lede{max-width:35em;color:#c1d0e0}
.home-v2 .ring{filter:drop-shadow(0 18px 46px rgba(0,0,0,.22))}
.home-v2 .ring-text{fill:#b5d5f3}
.home-v2 .ring-line{stroke:#8fc3f4;stroke-opacity:.28}
.home-v2 .ring-core b{color:#f6f9fc}
.home-v2 .ring-core span{color:#aec4d8}

.home-v2 .btn{
  min-height:48px;padding:13px 22px;border-radius:14px;font-weight:700;
  transition:transform .2s,box-shadow .2s,background .2s,border-color .2s,color .2s
}
.home-v2 .btn.primary,.home-v2 .hero .btn.primary,.home-v2 .contact .btn.primary{
  color:#fff;background:linear-gradient(120deg,var(--t360-blue),var(--t360-indigo));
  border:1px solid rgba(255,255,255,.18);box-shadow:0 12px 28px rgba(48,119,197,.28)
}
.home-v2 .btn.primary:hover,.home-v2 .hero .btn.primary:hover,.home-v2 .contact .btn.primary:hover{
  transform:translateY(-2px);background:linear-gradient(120deg,var(--t360-blue-deep),#3b38c5);
  box-shadow:0 16px 34px rgba(48,119,197,.36)
}
.home-v2 .btn.ghost{
  color:var(--t360-ink);border:1px solid rgba(20,38,62,.24);
  background:rgba(255,255,255,.78);box-shadow:0 8px 20px rgba(12,26,46,.06)
}
.home-v2 .hero .btn.ghost,.home-v2 .faq-contact{
  color:#f6f9fc;border-color:rgba(232,241,250,.42);background:rgba(255,255,255,.07)
}
.home-v2 .btn.ghost:hover,.home-v2 .hero .btn.ghost:hover{
  color:#fff;border-color:var(--t360-blue);background:var(--t360-blue);transform:translateY(-2px)
}

.home-v2 .stats{
  position:relative;z-index:2;width:min(calc(100% - 48px),1180px);margin:-36px auto 0;
  padding:12px 18px;border:1px solid rgba(48,119,197,.14);
  border-top:3px solid var(--t360-blue);border-radius:20px;background:#fff;
  color:var(--t360-ink);box-shadow:0 20px 55px rgba(12,26,46,.12)
}
.home-v2 .stats-row>div{border-color:var(--t360-line)}
.home-v2 .stats-row b{color:var(--t360-blue)}
.home-v2 .stats-row span{color:var(--t360-muted)}

.home-v2 .about-section,.home-v2 .testimonials-section{background:var(--t360-paper)}
.home-v2 .section-eyebrow,.home-v2 .why-kicker,.home-v2 .faq-kicker,
.home-v2 .defs dt,.home-v2 .why-number,.home-v2 .stats-row b{color:var(--t360-blue)}
.home-v2 .section-eyebrow{letter-spacing:.13em}
.home-v2 .defs div{
  border:1px solid rgba(48,119,197,.12);border-top:3px solid var(--t360-blue);
  border-radius:18px;background:#fff;box-shadow:0 12px 32px rgba(20,38,62,.055)
}
.home-v2 .defs div:hover,.home-v2 .defs div:active{
  border-top-color:var(--t360-aqua);transform:translateY(-3px);
  box-shadow:0 18px 42px rgba(20,38,62,.1)
}
.home-v2 .defs dd,.home-v2 .sub,.home-v2 .why-card p,.home-v2 .partners span,
.home-v2 .quotes footer,.home-v2 .faq p{color:var(--t360-muted)}

.home-v2 .services-section{
  background:radial-gradient(ellipse at 90% 5%,rgba(34,183,165,.14),transparent 35%),
    linear-gradient(130deg,#0c1a2e,#123453 65%,#102d48)
}
.home-v2 .services-section h2,.home-v2 .services-section .section-heading .sub,
.home-v2 .services-section .svc h3,.home-v2 .services-section .svc p{color:var(--t360-on-dark)}
.home-v2 .services-section .section-eyebrow{color:#70d9cb}
.home-v2 .svc li{
  border:1px solid rgba(183,213,243,.15);border-radius:18px;
  background:rgba(246,249,252,.055);box-shadow:0 12px 30px rgba(0,0,0,.1);
  backdrop-filter:blur(8px)
}
.home-v2 .svc li:nth-child(2),.home-v2 .svc li:nth-child(5){
  background:rgba(48,119,197,.13)
}
.home-v2 .svc li:hover{
  border-color:rgba(34,183,165,.48);background:rgba(246,249,252,.1);
  box-shadow:0 18px 38px rgba(0,0,0,.16)
}

.home-v2 .why-section{background:var(--t360-tint)}
.home-v2 .why{border-color:rgba(48,119,197,.16)}
.home-v2 .why-card{
  border-color:rgba(48,119,197,.14);background:rgba(255,255,255,.74);
  transition:background .2s,transform .2s,box-shadow .2s
}
.home-v2 .why-card:hover{background:#fff;box-shadow:0 14px 34px rgba(20,38,62,.08)}
.home-v2 .why-number{color:var(--t360-blue)}
.home-v2 .partner-section{background:var(--t360-paper)}
.home-v2 .partners div{
  min-height:132px;border:1px solid rgba(48,119,197,.12);border-left:3px solid var(--t360-blue);
  border-radius:16px;background:#fff;box-shadow:0 10px 26px rgba(20,38,62,.045)
}
.home-v2 .partners div:hover{border-left-color:var(--t360-aqua);box-shadow:0 16px 34px rgba(20,38,62,.09)}
.home-v2 .partners b{color:var(--t360-ink)}

.home-v2 .clients-section{
  background:radial-gradient(ellipse at 15% 10%,rgba(74,67,230,.18),transparent 36%),
    linear-gradient(125deg,#0c1a2e,#123b58 72%,#0e454b)
}
.home-v2 .clients-section h2,.home-v2 .clients-section figcaption{color:var(--t360-on-dark)}
.home-v2 .clients-section .section-eyebrow{color:#72dfd0}
.home-v2 .clients img,.home-v2 .clients .fallback{
  border-color:rgba(183,213,243,.15);border-radius:16px;background:rgba(255,255,255,.96)
}
.home-v2 .clients figcaption{color:#d2dfeb}
.home-v2 .quotes{gap:16px}
.home-v2 .quotes blockquote{
  border:1px solid rgba(48,119,197,.1);border-radius:18px;background:#fff;
  box-shadow:0 10px 28px rgba(20,38,62,.045)
}
.home-v2 .quotes blockquote:first-child{
  border:0;background:linear-gradient(145deg,#205da6,#4a43e6 70%,#1b8c9c);
  box-shadow:0 18px 42px rgba(48,74,160,.2);color:#fff
}
.home-v2 .quotes blockquote:first-child p,
.home-v2 .quotes blockquote:first-child footer,
.home-v2 .quotes blockquote:first-child footer b{color:#fff}
.home-v2 .quotes blockquote:first-child::before{color:#72dfd0}

.home-v2 .faq-intro{
  border-radius:22px;background:linear-gradient(145deg,#205da6,#4a43e6 80%);
  color:#fff;box-shadow:0 16px 36px rgba(48,74,160,.18)
}
.home-v2 .faq-intro h2,.home-v2 .faq-intro p{color:#fff}
.home-v2 .faq-intro .section-eyebrow{color:#72dfd0}
.home-v2 .faq-contact{border-color:rgba(255,255,255,.55)}
.home-v2 .faq>div{
  border:1px solid var(--t360-line);border-radius:15px;background:#fff;
  box-shadow:0 6px 20px rgba(20,38,62,.035)
}
.home-v2 .faq>div.open{border-color:rgba(48,119,197,.3);background:#fff}
.home-v2 .faq button{color:var(--t360-ink)}
.home-v2 .faq i{background:var(--t360-tint);border-color:rgba(48,119,197,.16)}
.home-v2 .faq i::before,.home-v2 .faq i::after{background:var(--t360-blue)}
.home-v2 .faq .open i{background:var(--t360-blue);border-color:var(--t360-blue)}
.home-v2 .faq .open i::before,.home-v2 .faq .open i::after{background:#fff}

.home-v2 .contact-section{
  background:radial-gradient(ellipse at 90% 15%,rgba(34,183,165,.13),transparent 35%),
    linear-gradient(130deg,#0c1a2e,#123453 70%,#10404f)
}
.home-v2 .contact form{
  border:1px solid rgba(255,255,255,.7);border-radius:22px;background:#fff;
  box-shadow:0 24px 58px rgba(0,0,0,.2)
}
.home-v2 .contact form h2,.home-v2 .contact label{color:var(--t360-ink)}
.home-v2 .contact form .section-eyebrow{color:var(--t360-blue)}
.home-v2 .contact input,.home-v2 .contact textarea{
  color:var(--t360-ink);border:1px solid var(--t360-line);border-radius:12px;background:#f8fbfe
}
.home-v2 .contact input:focus,.home-v2 .contact textarea:focus{
  border-color:var(--t360-blue);box-shadow:0 0 0 3px rgba(48,119,197,.13)
}
.home-v2 .ceo{border-left-color:var(--t360-aqua);border-radius:4px 20px 20px 4px;background:rgba(255,255,255,.07)}
.home-v2 .ceo-copy,.home-v2 .ceo-identity strong{color:#f6f9fc}
.home-v2 .ceo-avatar{background:linear-gradient(135deg,var(--t360-blue),var(--t360-aqua));color:#fff}
.home-v2 .ceo-identity small{color:#72dfd0}
.home-v2 .tabs button{border-color:rgba(232,241,250,.36);color:#d9e7f4}
.home-v2 .tabs button.on{border-color:#fff;background:#fff;color:var(--t360-blue)}

.home-v2 .foot{
  border-top:1px solid rgba(183,213,243,.12);background:#0a1729;color:#b9c9d9
}
.home-v2 .foot h4{color:#fff}
.home-v2 .foot-grid button{color:#b9c9d9}
.home-v2 .foot-grid button:hover{color:#72dfd0}
.home-v2 .copy{border-color:rgba(183,213,243,.15);color:#aabed2}

.home-v2 .clients-group{gap:32px;padding-right:32px}
@media (max-width:600px){
  .home-v2 .clients-group{gap:20px;padding-right:20px}
}

.nav .links button:hover,.nav .links button:active{
  color:var(--t360-blue);background:var(--t360-blue-soft)
}
.drawer button:hover,.drawer button:active{
  color:var(--t360-blue);background:var(--t360-blue-soft)
}
.home-v2 .btn.primary:hover,.home-v2 .btn.primary:active{
  color:#fff;background:linear-gradient(120deg,var(--t360-blue-deep),var(--t360-indigo));
  box-shadow:0 14px 30px rgba(48,119,197,.34)
}
.home-v2 .btn.ghost:hover,.home-v2 .btn.ghost:active,
.home-v2 .hero .btn.ghost:hover,.home-v2 .hero .btn.ghost:active,
.home-v2 .faq-contact:hover,.home-v2 .faq-contact:active{
  color:#fff;border-color:var(--t360-blue);
  background:linear-gradient(120deg,var(--t360-blue),var(--t360-indigo))
}
.home-v2 .faq button:hover,.home-v2 .faq button:active{
  color:var(--t360-blue);background:var(--t360-blue-soft)
}
.home-v2 .tabs button:hover,.home-v2 .tabs button:active{
  color:#fff;border-color:var(--t360-blue);background:var(--t360-blue)
}
.home-v2 .foot-grid button:hover,.home-v2 .foot-grid button:active{
  color:#72dfd0
}
.home-v2 .contact .btn.primary:disabled{filter:saturate(.6)}

.t360 .toast,.t360 .loader div{border-radius:14px}
.t360 .toast.success{color:#14563f}
.t360 .toast.error{color:#8b2631}
.t360 .loader div{box-shadow:0 18px 60px rgba(12,26,46,.2)}

@media (max-width:960px){
  .nav{top:10px}
  .home-v2 .hero{min-height:auto;padding:132px 0 78px}
  .home-v2 .hero-grid{gap:36px}
  .home-v2 .stats{margin-top:-28px}
}
@media (max-width:600px){
  .nav{top:8px;width:calc(100% - 20px);padding:7px 10px;border-radius:15px}
  .brand-mark{height:34px}.brand-word{height:21px}
  .home-v2 .hero{padding:110px 0 58px}
  .home-v2 .hero h1{max-width:13ch;font-size:clamp(2.55rem,12vw,3.55rem)}
  .home-v2 .hero-grid{gap:26px}
  .home-v2 .stats{width:calc(100% - 24px);margin-top:-18px;padding:10px;border-radius:17px}
  .home-v2 .stats-row>div{padding:12px 10px}
  .home-v2 .sec{padding-block:56px}
  .home-v2 .services-section{padding-block:64px}
  .home-v2 .why-section{padding-block:46px}
  .home-v2 .partner-section{padding-top:44px}
  .home-v2 .clients-section{padding-block:58px}
  .home-v2 .contact form{padding:22px 18px}
}
`;