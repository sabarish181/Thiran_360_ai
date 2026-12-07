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
        <main>
          {/* HERO */}
          <section id="home" className="hero">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="kicker">Software studio · Gobichettipalayam, Chennai, Bengaluru</p>
                <h1>We build software that looks at your business from every angle.</h1>
                <p className="lede">Thiran360AI designs and ships web, mobile, IoT and AI products for growing companies.</p>
                <div className="cta-row">
                  <button className="btn primary" onClick={() => go('contact')}>Start a project</button>
                  <button className="btn ghost" onClick={() => go('products')}>See our products</button>
                </div>
              </div>
              <Ring />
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
          <section id="about" className="sec">
            <div className="wrap split">
              <div>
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
          <section id="services" className="sec dark">
            <div className="wrap">
              <h2>What we build</h2>
              <p className="sub">End-to-end services, from first sketch to production support.</p>
              <ul className="svc">
                {SERVICES.map(([t, d, icon]) => (
                  <li key={t}>
                    <Img src={icon} alt={t} className="svc-icon" />
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* WHY */}
          <section className="sec">
            <div className="wrap">
              <h2>Why teams choose Thiran360AI</h2>
              <div className="why">
                {WHY.map(([t, d]) => (<div key={t}><h3>{t}</h3><p>{d}</p></div>))}
              </div>
            </div>
          </section>

          {/* PARTNERS */}
          <section className="sec tint">
            <div className="wrap">
              <h2>Technology partners</h2>
              <div className="partners">
                {PARTNERS.map(([c, l]) => (<div key={c}><b>{c}</b><span>{l}</span></div>))}
              </div>
            </div>
          </section>

          {/* CLIENTS */}
          <section id="clients" className="sec">
            <div className="wrap">
              <h2>Trusted by companies across India</h2>
              <div className="clients">
                {CLIENTS.map(([n, i]) => (
                  <figure key={n}><Img src={i} alt={n} /><figcaption>{n}</figcaption></figure>
                ))}
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="sec tint">
            <div className="wrap">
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
            <div className="wrap split">
              <div><h2>Questions we hear often</h2></div>
              <div className="faq">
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
          <section id="contact" className="sec dark">
            <div className="wrap contact">
              <form onSubmit={submit} noValidate>
                <h2>Tell us about your project</h2>
                <label>Full name<input value={form.name} onChange={set('name')} autoComplete="name" /></label>
                <label>Email<input type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
                <label>Phone<input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
                <label>Project details<textarea rows="4" value={form.message} onChange={set('message')} /></label>
                <button className="btn primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
              </form>
              <div className="offices">
                <p className="ceo">“At Thiran, our vision is to empower innovation through intelligence — creating tech that doesn’t just work, but inspires.”
                  <span>Maanickavasagar G, Founder & CEO</span></p>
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
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;700&display=swap');
.t360{--paper:#f3f1ec;--tint:#e9e6de;--ink:#12203a;--mute:#52607a;--saffron:#f2a31b;--teal:#0e7c7b;--line:rgba(18,32,58,.16);
  font-family:'DM Sans',system-ui,sans-serif;color:var(--ink);background:var(--paper);line-height:1.6;font-size:17px}
.t360 *{box-sizing:border-box;margin:0;padding:0}
.t360 h1,.t360 h2,.t360 h3,.t360 h4,.t360 .brand,.t360 b{font-family:'Bricolage Grotesque','DM Sans',sans-serif}
.t360 button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.t360 :focus-visible{outline:3px solid var(--saffron);outline-offset:3px}
.wrap{max-width:1160px;margin:0 auto;padding:0 24px}
html{scroll-behavior:smooth}

/* nav */
.nav{position:fixed;inset:0 0 auto;z-index:50;display:flex;align-items:center;justify-content:space-between;padding:14px 28px;transition:.3s}
.nav.solid{background:rgba(243,241,236,.94);backdrop-filter:blur(10px);box-shadow:0 1px 0 var(--line)}
.brand{display:flex;align-items:center;gap:10px}
.brand-mark{height:44px}.brand-word{height:28px;width:auto}
.links{display:flex;gap:6px}
.links button,.drawer button{padding:8px 14px;border-radius:999px;font-weight:500;color:var(--ink)}
.links button:hover{background:var(--tint)}
.links button.on{background:var(--ink);color:var(--paper)}
.burger{display:none;flex-direction:column;gap:5px;padding:10px}
.burger span{width:24px;height:2.5px;background:var(--ink);border-radius:2px}
.scrim{position:fixed;inset:0;background:rgba(18,32,58,.5);opacity:0;pointer-events:none;transition:.3s;z-index:60}
.scrim.open{opacity:1;pointer-events:auto}
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(320px,85%);background:var(--paper);z-index:70;padding:76px 20px 20px;display:flex;flex-direction:column;gap:4px;transform:translateX(100%);transition:transform .35s}
.drawer.open{transform:none}
.drawer button{text-align:left;font-size:1.15rem;border-radius:12px;padding:14px 16px}
.drawer button.on{background:var(--ink);color:var(--paper)}
.drawer .drawer-close{position:absolute;top:16px;right:16px;padding:10px 14px}

/* hero */
.hero{min-height:100vh;display:flex;align-items:center;padding:120px 0 70px;background:var(--paper)}
.hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:center}
.kicker{color:var(--teal);font-weight:700;font-size:.95rem;margin-bottom:20px}
.hero h1{font-size:clamp(2.3rem,5.2vw,4.4rem);font-weight:800;line-height:1.05;letter-spacing:-.03em}
.lede{font-size:1.2rem;color:var(--mute);margin:24px 0 34px;max-width:34em}
.cta-row{display:flex;gap:14px;flex-wrap:wrap}
.btn{padding:15px 28px;border-radius:12px;font-weight:700;transition:transform .2s,background .2s}
.btn.primary{background:var(--saffron);color:#1b1300}
.btn.primary:hover{transform:translateY(-2px);background:#ffb42e}
.btn.primary:disabled{opacity:.6;cursor:wait}
.btn.ghost{border:2px solid var(--ink)}
.btn.ghost:hover{background:var(--ink);color:var(--paper)}
.ring{position:relative;width:100%;max-width:460px;aspect-ratio:1;margin:0 auto}
.ring svg{width:100%;height:100%;animation:turn 60s linear infinite}
.ring-text{font:700 21px 'Bricolage Grotesque',sans-serif;fill:var(--ink);letter-spacing:2px}
.ring-line{fill:none;stroke:var(--ink);stroke-opacity:.25;stroke-dasharray:3 7}
.ring-core{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.ring-core b{font-size:clamp(2.6rem,6vw,4.2rem);line-height:1;color:var(--teal)}
.ring-core span{font-size:.9rem;color:var(--mute)}
@keyframes turn{to{transform:rotate(360deg)}}

/* stats */
.stats{background:var(--ink);color:var(--paper);padding:44px 0}
.stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
.stats-row b{display:block;font-size:clamp(2.2rem,4vw,3.2rem);line-height:1;color:var(--saffron)}
.stats-row span{color:rgba(243,241,236,.75);font-size:.95rem}

/* sections */
.sec{padding:110px 0}
.sec.tint{background:var(--tint)}
.sec.dark{background:var(--ink);color:var(--paper)}
.sec h2{font-size:clamp(1.9rem,3.6vw,3rem);font-weight:800;letter-spacing:-.025em;line-height:1.1;max-width:16em}
.sub{color:var(--mute);margin-top:14px;max-width:34em}
.dark .sub{color:rgba(243,241,236,.7)}
.split{display:grid;grid-template-columns:.8fr 1.2fr;gap:64px;align-items:start}
.defs div{display:grid;grid-template-columns:130px 1fr;gap:20px;padding:20px 0;border-top:1px solid var(--line)}
.defs div:last-child{border-bottom:1px solid var(--line)}
.defs dt{font:800 1.4rem 'Bricolage Grotesque',sans-serif;color:var(--teal)}
.defs dd{color:var(--mute)}

.svc{list-style:none;margin-top:56px}
.svc li{display:grid;grid-template-columns:72px 1fr 1.3fr;gap:28px;align-items:center;padding:28px 0;border-top:1px solid rgba(243,241,236,.2)}
.svc li:last-child{border-bottom:1px solid rgba(243,241,236,.2)}
.svc-icon{width:56px;height:56px;object-fit:contain;background:var(--paper);border-radius:14px;padding:10px}
.svc h3{font-size:1.6rem;font-weight:700}
.svc p{color:rgba(243,241,236,.75)}
.fallback{display:grid;place-items:center;width:56px;height:56px;border-radius:14px;background:var(--saffron);color:#1b1300;font-weight:800}

.why{display:grid;grid-template-columns:repeat(4,1fr);gap:36px;margin-top:56px}
.why h3{font-size:1.25rem;margin-bottom:10px;padding-top:16px;border-top:4px solid var(--saffron)}
.why p{color:var(--mute);font-size:.98rem}
.partners{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:44px}
.partners div{padding:22px 0;border-top:2px solid var(--ink)}
.partners b{display:block;font-size:1.35rem}.partners span{color:var(--mute);font-size:.95rem}

.clients{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:28px;margin-top:52px}
.clients figure{text-align:center}
.clients img,.clients .fallback{width:100%;height:100px;object-fit:contain;background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px}
.clients .fallback{font-size:2rem;color:var(--teal);background:#fff}
.clients figcaption{margin-top:10px;font-weight:500;font-size:.95rem}

.quotes{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:52px}
.quotes blockquote{background:var(--paper);padding:28px;border-radius:6px 28px 6px 28px;display:flex;flex-direction:column;justify-content:space-between;gap:22px}
.quotes p{font-size:1.05rem}
.quotes footer{font-size:.9rem;color:var(--mute)}
.quotes footer b{display:block;color:var(--ink);font-size:1rem}

.faq>div{border-top:1px solid var(--line)}
.faq>div:last-child{border-bottom:1px solid var(--line)}
.faq button{width:100%;display:flex;justify-content:space-between;gap:20px;text-align:left;padding:22px 0;font-weight:700;font-size:1.1rem}
.faq i{flex:none;width:18px;height:18px;position:relative;margin-top:6px}
.faq i::before,.faq i::after{content:'';position:absolute;background:var(--teal);inset:8px 0 auto;height:2px;transition:.25s}
.faq i::after{transform:rotate(90deg)}
.faq .open i::after{transform:none}
.faq p{padding:0 40px 24px 0;color:var(--mute);animation:fade .3s}
@keyframes fade{from{opacity:0}to{opacity:1}}

.contact{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:start}
.contact form{display:flex;flex-direction:column;gap:18px}
.contact label{display:flex;flex-direction:column;gap:6px;font-weight:500;font-size:.95rem}
.contact input,.contact textarea{font:inherit;padding:14px 16px;border-radius:10px;border:2px solid rgba(243,241,236,.25);background:rgba(243,241,236,.07);color:var(--paper);resize:vertical}
.contact input:focus,.contact textarea:focus{outline:none;border-color:var(--saffron)}
.contact .btn{align-self:flex-start}
.ceo{font:500 1.2rem/1.5 'Bricolage Grotesque',sans-serif;padding-left:20px;border-left:4px solid var(--saffron)}
.ceo span{display:block;margin-top:10px;font:400 .9rem 'DM Sans',sans-serif;color:rgba(243,241,236,.7)}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:32px 0 16px}
.tabs button{padding:8px 16px;border-radius:999px;border:2px solid rgba(243,241,236,.3);font-size:.92rem;font-weight:500}
.tabs button.on{background:var(--paper);color:var(--ink);border-color:var(--paper)}
.offices iframe{width:100%;height:300px;border:0;border-radius:14px}

.foot{background:#0b1426;color:rgba(243,241,236,.75);padding:70px 0 24px}
.foot-grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:48px}
.foot-logo{height:110px;margin-bottom:12px}
.foot p{max-width:24em}
.foot h4{color:var(--paper);margin-bottom:14px}
.foot-grid button{display:block;padding:5px 0;color:inherit;text-align:left}
.foot-grid button:hover{color:var(--saffron)}
.social{display:flex;gap:12px;margin-top:20px}
.social a{width:42px;height:42px;border-radius:50%;background:rgba(243,241,236,.9);display:grid;place-items:center}
.social img{width:22px;height:22px;object-fit:contain}
.copy{margin:50px auto 0;max-width:1160px;padding:20px 24px 0;border-top:1px solid rgba(243,241,236,.15);font-size:.9rem}

.toast{position:fixed;top:84px;right:20px;z-index:200;max-width:calc(100% - 40px);padding:14px 20px;border-radius:10px;font-weight:500;box-shadow:0 12px 30px rgba(0,0,0,.2);animation:fade .3s}
.toast.success{background:#dff5ec;color:#0b4a33;border-left:5px solid #12a06e}
.toast.error{background:#fde8e8;color:#7a1c24;border-left:5px solid #d23b4a}
.loader{position:fixed;inset:0;z-index:300;background:rgba(18,32,58,.55);display:grid;place-items:center}
.loader div{background:#fff;color:var(--ink);padding:24px 32px;border-radius:14px;display:flex;gap:14px;align-items:center;font-weight:500}
.loader i{width:24px;height:24px;border:3px solid var(--tint);border-top-color:var(--ink);border-radius:50%;animation:turn .8s linear infinite}

@media (max-width:960px){
  .links{display:none}.burger{display:flex}
  .hero-grid,.split,.contact{grid-template-columns:1fr;gap:40px}
  .ring{max-width:320px}
  .stats-row,.why,.partners{grid-template-columns:repeat(2,1fr)}
  .quotes{grid-template-columns:1fr 1fr}
  .svc li{grid-template-columns:64px 1fr}.svc li p{grid-column:2}
  .foot-grid{grid-template-columns:1fr 1fr}.foot-grid>div:first-child{grid-column:1/-1}
}
@media (max-width:600px){
  .sec{padding:72px 0}.hero{padding-top:100px}
  .nav{padding:10px 16px}.brand-mark{height:36px}.brand-word{height:22px}
  .quotes,.why,.partners{grid-template-columns:1fr}
  .defs div{grid-template-columns:1fr;gap:4px}
  .btn{width:100%;text-align:center}
}
@media (prefers-reduced-motion:reduce){.ring svg,.loader i{animation:none}html{scroll-behavior:auto}}
`;