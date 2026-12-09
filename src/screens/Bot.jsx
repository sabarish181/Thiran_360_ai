import React, { useState, useRef, useEffect } from 'react';

/* ---------------------------------------------------------------
   Thiran360AI chatbot — redesigned
   Concept: a "360 dial". A rotating-text ring launcher, a peacock-teal
   panel with a kolam-style dot grid, marigold accents.
   Self-contained: no image files needed.
---------------------------------------------------------------- */

const KB = {
  company: {
    description: 'A global software powerhouse where innovation meets excellence.',
    story:
      "The name 'Thiran' symbolizes talent and ability. '360' represents our all-encompassing approach to development. 'AI' reflects our commitment to creating forward-thinking, transformative experiences.",
    vision: 'To become a global leader in intelligent digital transformation.',
    mission: 'To craft future-ready experiences by blending creativity, technology, and strategy.',
    values: ['Innovation', 'Excellence', 'Client-Centric', 'Integrity'],
    branches: ['Gobichettipalayam', 'Gobi Arts & Science', 'Chennai', 'Bengaluru'],
    stats: { projects: '60+', partnerships: '40+', team: '48+', years: '5+' },
  },
  services: [
    {
      name: 'Web Development',
      keys: ['web', 'website', 'react', 'next'],
      description: 'Responsive and scalable web applications built using React, Next.js, and Tailwind CSS.',
      details: 'We build modern, high-performance websites and web applications.',
    },
    {
      name: 'Mobile Apps',
      keys: ['mobile', 'flutter', 'android', 'ios'],
      description: 'Cross-platform apps built with Flutter and React Native for seamless mobile experiences.',
      details: 'Native and hybrid mobile applications for iOS and Android.',
    },
    {
      name: 'IoT Solutions',
      keys: ['iot', 'gps', 'automation', 'smart'],
      description: 'Smart systems including GPS tracking, home automation, and industrial control.',
      details: 'Home automation, smart monitoring systems, GPS tracking solutions.',
    },
    {
      name: 'Backend & DevOps',
      keys: ['backend', 'devops', 'docker', 'kubernetes', 'api', 'cloud'],
      description: 'RESTful APIs, database integration, Docker, Kubernetes, and CI/CD pipelines.',
      details: 'Cloud infrastructure, deployment automation, and backend development.',
    },
    {
      name: 'Digital Marketing',
      keys: ['marketing', 'seo', 'sem', 'social'],
      description: 'Data-driven strategies including SEO, SEM, and social media campaigns.',
      details: 'SEO optimization, social media marketing, content strategy.',
    },
  ],
  products: {
    iot: ['Home and Industry Automation', 'Smart Monitoring System', 'GPS Tracking & Automation'],
    web: [
      'Capture360', 'Ecom360', 'Shine Laptops', 'Kovais Beauty', 'Spoken Hindi Academy', 'Sithi Masala',
      'Coding Boss', 'MSR Automation', 'Ruby Wellness', 'Thiran CRM', 'Thiran POS Billing',
    ],
    mobile: ['Ecom360 Mobile', 'Kovais Beauty App', 'Thiran Mail', 'Kaykar Logistics', 'Thiran POS Mobile', 'Thiran Attendance'],
  },
  clients: ['MSR', 'Kovais Beauty', 'Shine', 'Kaykar', 'Spoken Hindi Academy', 'Sithi', 'Coding Boss', 'Ruby Wellness'],
  partnerships: [
    'AWS Partner (Advanced Partner)',
    'Microsoft Azure (Cloud Provider)',
    'Oracle (Gold Level Partner)',
    'CodingBoss (Tech Partner)',
  ],
  internships: ['Web Development', 'Mobile App Development', 'MERN Stack', 'Full Stack', 'IoT Development', 'Cloud & DevOps'],
  contact: { email: 'contact@thiran360ai.com', phone: '+91 XXXXXXXXXX' }, // TODO: add the real phone number
};

const list = (arr) => arr.map((x) => `• ${x}`).join('\n');

// whole-word-start match, so "hi" can never fire inside "thiran" or "this"
const has = (text, words) => words.some((w) => new RegExp(`\\b${w}`, 'i').test(text));

const FALLBACKS = [
  "I didn't catch that. Try asking about our services, products, internships or contact details.",
  'I can only answer questions about Thiran360AI. Try "What services do you offer?"',
  'Not sure about that one. Ask me about web, mobile, IoT, DevOps or digital marketing.',
];

const getResponse = (raw) => {
  const t = raw.toLowerCase().trim();

  if (/^(hi|hello|hey|vanakkam|good (morning|afternoon|evening))\b/.test(t))
    return 'Hello! How can I help you today?';

  if (has(t, ['help', 'what can you do']))
    return `I can help with:\n${list([
      'Company information',
      'Services',
      'Products & solutions',
      'Clients',
      'Numbers & achievements',
      'Partnerships',
      'Internships',
      'Contact details',
    ])}`;

  if (has(t, ['price', 'pricing', 'cost', 'rate', 'quote']))
    return 'Pricing depends on the project. Contact our sales team and we will prepare a quote for you.';

  if (has(t, ['product', 'solution']))
    return `**IoT**\n${list(KB.products.iot)}\n\n**Web apps**\n${list(KB.products.web)}\n\n**Mobile apps**\n${list(KB.products.mobile)}`;

  for (const s of KB.services) {
    if (has(t, s.keys) || t.includes(s.name.toLowerCase()))
      return `**${s.name}**\n${s.details}\n\n${s.description}`;
  }

  if (has(t, ['service', 'offer', 'what do you do']))
    return `**What we build**\n${KB.services.map((s) => `• **${s.name}:** ${s.description}`).join('\n')}\n\nAsk about any one of them for details.`;

  if (has(t, ['client', 'customer', 'who uses']))
    return `**Clients**\n${list(KB.clients)}`;

  if (has(t, ['stat', 'number', 'project', 'achievement', 'experience']))
    return `**By the numbers**\n${list([
      `${KB.company.stats.projects} projects completed`,
      `${KB.company.stats.partnerships} global partnerships`,
      `${KB.company.stats.team} team members`,
      `${KB.company.stats.years} years of experience`,
    ])}`;

  if (has(t, ['partner', 'aws', 'azure', 'microsoft', 'oracle']))
    return `**Technology partners**\n${list(KB.partnerships)}`;

  if (has(t, ['intern', 'career', 'job', 'training', 'hiring']))
    return `**Internship tracks**\n${list(KB.internships)}\n\nYou get hands-on training on real projects.`;

  if (has(t, ['contact', 'location', 'branch', 'email', 'phone', 'address', 'reach']))
    return `**Branches**\n${list(KB.company.branches)}\n\n**Email:** ${KB.contact.email}\n**Phone:** ${KB.contact.phone}`;

  if (has(t, ['company', 'about', 'thiran', 'who are you', 'vision', 'mission']))
    return `**Thiran360AI**\n${KB.company.description}\n\n**Our story:** ${KB.company.story}\n\n**Vision:** ${KB.company.vision}\n**Mission:** ${KB.company.mission}\n**Values:** ${KB.company.values.join(', ')}`;

  return FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
};

// Renders **bold** and "• " bullets (the old version showed raw asterisks)
const Rich = ({ text }) =>
  text.split('\n').map((line, i) => {
    const bullet = line.startsWith('• ');
    const body = bullet ? line.slice(2) : line;
    if (!body.trim()) return <div key={i} className="t360-gap" />;
    const parts = body.split(/\*\*(.+?)\*\*/g);
    return (
      <p key={i} className={bullet ? 't360-li' : undefined}>
        {parts.map((p, j) => (j % 2 ? <strong key={j}>{p}</strong> : p))}
      </p>
    );
  });

const CHIPS = [
  { label: 'Services', q: 'What services do you offer?' },
  { label: 'Products', q: 'What products do you have?' },
  { label: 'Internships', q: 'Tell me about internships' },
  { label: 'Contact', q: 'How can I contact you?' },
];

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTag, setShowTag] = useState(true);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "Welcome to Thiran360AI. Ask me about our services, products, internships or how to reach us.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  const send = (text) => {
    const value = (text ?? input).trim();
    if (!value || isTyping) return;
    setMessages((m) => [...m, { type: 'user', text: value }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { type: 'bot', text: getResponse(value) }]);
      setIsTyping(false);
    }, 700);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return;
    setShowTag(false);
    const id = setTimeout(() => inputRef.current?.focus(), 250);
    const onEsc = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onEsc);
    return () => {
      clearTimeout(id);
      window.removeEventListener('keydown', onEsc);
    };
  }, [isOpen]);

  return (
    <>
      <style>{`
        .t360 {
          --ink: var(--t360-ink);
          --teal: var(--t360-blue);
          --teal-deep: var(--t360-deep);
          --marigold: var(--t360-aqua);
          --paper: var(--t360-paper);
          --line: var(--t360-line);
          --muted: var(--t360-muted);
          font-family: 'DM Sans', system-ui, sans-serif;
          color: var(--ink);
        }
        .t360 *, .t360 *::before, .t360 *::after { box-sizing: border-box; }
        .t360 button, .t360 textarea { font: inherit; }
        .t360 :focus-visible { outline: 3px solid var(--marigold); outline-offset: 2px; }

        /* ---------- Launcher: a dial with rotating text ---------- */
        .t360-launcher {
          position: fixed; right: 28px; bottom: 28px; z-index: 10000;
          width: 92px; height: 92px; padding: 0; border: 0; border-radius: 50%;
          background: var(--teal-deep); cursor: pointer;
          box-shadow: 0 14px 30px -10px rgba(10, 54, 64, .65);
          transition: transform .25s ease;
        }
        .t360-launcher:hover { transform: scale(1.06); }
        .t360-ring { position: absolute; inset: 0; width: 100%; height: 100%; animation: t360-spin 24s linear infinite; }
        .t360-ring text { font: 600 10.5px 'DM Sans', sans-serif; fill: #8fc3f4; letter-spacing: .04em; }
        .t360-core {
          position: absolute; inset: 22px; border-radius: 50%;
          background: var(--marigold); color: var(--ink);
          display: grid; place-items: center;
          transition: transform .25s ease;
        }
        .t360-launcher[aria-expanded="true"] .t360-core { transform: rotate(90deg); }

        .t360-tag {
          position: fixed; right: 132px; bottom: 54px; z-index: 10000;
          background: #fff; color: var(--ink); border-radius: 14px 14px 4px 14px;
          padding: 10px 14px; font-size: .9rem; font-weight: 600; white-space: nowrap;
          box-shadow: 0 10px 28px -12px rgba(10, 54, 64, .5);
          border-left: 4px solid var(--marigold);
          animation: t360-tag-in .5s .8s both cubic-bezier(.2,.9,.3,1.2);
          pointer-events: none;
        }

        /* ---------- Panel ---------- */
        .t360-panel {
          position: fixed; right: 28px; bottom: 134px; z-index: 9999;
          width: 400px; height: min(620px, calc(100dvh - 160px));
          display: flex; flex-direction: column; overflow: hidden;
          background: var(--paper);
          border-radius: 28px 28px 6px 28px;
          box-shadow: 0 30px 70px -24px rgba(10, 54, 64, .6);
          transform-origin: bottom right;
          transition: transform .28s cubic-bezier(.2,.9,.3,1), opacity .2s ease, visibility .28s;
        }
        .t360-panel[data-open="false"] { transform: scale(.88) translateY(16px); opacity: 0; visibility: hidden; }

        .t360-head {
          position: relative; background: var(--teal-deep); color: #fff;
          padding: 20px 20px 20px 22px; display: flex; align-items: center; gap: 14px;
          isolation: isolate;
        }
        .t360-head::before {
          content: ''; position: absolute; inset: 0; z-index: -1;
          background-image: radial-gradient(rgba(244, 168, 29, .5) 1.3px, transparent 1.6px);
          background-size: 15px 15px;
          -webkit-mask-image: linear-gradient(100deg, transparent 35%, #000);
                  mask-image: linear-gradient(100deg, transparent 35%, #000);
        }
        .t360-badge {
          flex: none; width: 46px; height: 46px; border-radius: 50%;
          border: 3px solid var(--marigold); border-right-color: rgba(244, 168, 29, .25);
          display: grid; place-items: center;
          font: 700 .85rem 'Space Grotesk', sans-serif; letter-spacing: -.01em;
        }
        .t360-title { margin: 0; font: 700 1.2rem/1.1 'Space Grotesk', sans-serif; letter-spacing: -.01em; }
        .t360-status { margin: 5px 0 0; font-size: .82rem; color: #A9C7C8; display: flex; align-items: center; gap: 6px; }
        .t360-status::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: #5FD39A; }
        .t360-close {
          margin-left: auto; flex: none; width: 36px; height: 36px; border-radius: 50%;
          border: 1.5px solid rgba(255,255,255,.35); background: transparent; color: #fff;
          cursor: pointer; display: grid; place-items: center; transition: background .2s;
        }
        .t360-close:hover { background: rgba(255,255,255,.14); }

        /* ---------- Messages ---------- */
        .t360-log { flex: 1; overflow-y: auto; padding: 20px 18px 8px; scrollbar-width: thin; scrollbar-color: var(--line) transparent; }
        .t360-msg { display: flex; margin-bottom: 14px; }
        .t360-msg[data-from="user"] { justify-content: flex-end; }
        .t360-bubble { max-width: 88%; padding: 12px 15px; font-size: .96rem; line-height: 1.5; overflow-wrap: anywhere; }
        .t360-bubble p { margin: 0; }
        .t360-bubble p + p { margin-top: 3px; }
        .t360-gap { height: 9px; }
        .t360-msg[data-from="bot"] .t360-bubble {
          background: #fff; border: 1px solid var(--line); border-radius: 4px 18px 18px 18px;
        }
        .t360-msg[data-from="user"] .t360-bubble {
          background: var(--teal); color: #fff; border-radius: 18px 4px 18px 18px;
        }
        .t360-li { position: relative; padding-left: 16px; }
        .t360-li::before {
          content: ''; position: absolute; left: 2px; top: .62em;
          width: 6px; height: 6px; background: var(--marigold); transform: rotate(45deg);
        }
        .t360-wait { display: inline-flex; padding: 12px 15px; background: #fff; border: 1px solid var(--line); border-radius: 4px 18px 18px 18px; }
        .t360-wait svg { animation: t360-spin .9s linear infinite; }

        /* ---------- Composer ---------- */
        .t360-chips { display: flex; gap: 8px; overflow-x: auto; padding: 8px 18px 12px; scrollbar-width: none; }
        .t360-chips::-webkit-scrollbar { display: none; }
        .t360-chip {
          flex: none; padding: 7px 14px; border-radius: 999px; cursor: pointer;
          background: transparent; color: var(--teal); border: 1.5px solid var(--teal);
          font-size: .86rem; font-weight: 600; transition: background .15s, color .15s;
        }
        .t360-chip:hover:not(:disabled) { background: var(--teal); color: #fff; }
        .t360-chip:disabled { opacity: .45; cursor: not-allowed; }

        .t360-composer { display: flex; gap: 10px; align-items: flex-end; padding: 12px 14px 14px; background: #fff; border-top: 1px solid var(--line); }
        .t360-field {
          flex: 1; resize: none; max-height: 110px; min-height: 46px;
          padding: 12px 14px; border-radius: 14px; border: 1.5px solid var(--line);
          background: var(--paper); color: var(--ink); font-size: .96rem; line-height: 1.4;
        }
        .t360-field::placeholder { color: var(--muted); }
        .t360-field:focus { outline: none; border-color: var(--teal); background: #fff; }
        .t360-send {
          flex: none; width: 46px; height: 46px; border: 0; border-radius: 14px; cursor: pointer;
          background: var(--marigold); color: var(--ink); display: grid; place-items: center;
          transition: transform .15s ease, opacity .15s;
        }
        .t360-send:hover:not(:disabled) { transform: translateY(-2px); }
        .t360-send:disabled { opacity: .4; cursor: not-allowed; }

        @keyframes t360-spin { to { transform: rotate(360deg); } }
        @keyframes t360-tag-in { from { opacity: 0; transform: translateX(14px) scale(.9); } to { opacity: 1; transform: none; } }

        .t360-chatbot .t360-launcher {
          background: rgba(246, 249, 252, .96);
          border: 1px solid rgba(48,119,197,.22);
          box-shadow: 0 12px 30px rgba(20,38,62,.2);
        }
        .t360-chatbot .t360-launcher:hover,
        .t360-chatbot .t360-launcher:active {
          background: linear-gradient(140deg, #63a9f0, #6176ed 62%, #35c5b2);
          box-shadow: 0 16px 38px rgba(37, 91, 157, .34);
        }
        .t360-chatbot .t360-ring text {
          fill: var(--t360-blue);font-weight:700;
        }
        .t360-chatbot .t360-launcher:hover .t360-ring text,
        .t360-chatbot .t360-launcher:active .t360-ring text { fill: #fff; }
        .t360-chatbot .t360-core {
          inset: 23px;background: #f7fbff;color: var(--t360-blue);
          box-shadow: inset 0 0 0 1px rgba(48,119,197,.2);
        }
        .t360-chatbot .t360-tag {
          border: 1px solid rgba(48,119,197,.14);border-left: 4px solid var(--t360-aqua);
          border-radius: 14px 14px 5px 14px;background: #fff;color: var(--t360-ink);
          box-shadow: 0 12px 32px rgba(12,26,46,.18);
        }
        .t360-chatbot .t360-panel {
          border: 1px solid rgba(183,205,225,.7);border-radius: 24px 24px 8px 24px;
          background: var(--t360-paper);box-shadow: 0 28px 76px rgba(8,24,44,.3);
        }
        .t360-chatbot .t360-head {
          background: linear-gradient(120deg,#10243d,#205da6 76%,#157d8b);
          color: #fff;border-bottom: 1px solid rgba(255,255,255,.14);
        }
        .t360-chatbot .t360-head::before {
          background-image: radial-gradient(rgba(183,213,243,.34) 1.2px, transparent 1.6px);
        }
        .t360-chatbot .t360-badge {
          border: 1px solid rgba(183,213,243,.34);border-right-color: var(--t360-aqua);
          background: rgba(255,255,255,.08);color:#fff;
        }
        .t360-chatbot .t360-badge img { width: 30px;height: 30px;object-fit:contain; }
        .t360-chatbot .t360-status { color: #c5d8ea; }
        .t360-chatbot .t360-close {
          border-color: rgba(255,255,255,.28);color:#fff;background:rgba(255,255,255,.06);
        }
        .t360-chatbot .t360-close:hover { background:rgba(255,255,255,.16); }
        .t360-chatbot .t360-close:active { background:var(--t360-blue);border-color:var(--t360-blue); }
        .t360-chatbot .t360-log { scrollbar-color: #b7cde1 transparent; }
        .t360-chatbot .t360-msg[data-from="bot"] .t360-bubble {
          border-color:rgba(48,119,197,.12);border-radius:5px 17px 17px 17px;
          background:#fff;color:var(--t360-ink);box-shadow:0 6px 16px rgba(20,38,62,.045);
        }
        .t360-chatbot .t360-msg[data-from="user"] .t360-bubble {
          border-radius:17px 5px 17px 17px;
          background:linear-gradient(130deg,var(--t360-blue),var(--t360-indigo));
          color:#fff;box-shadow:0 8px 18px rgba(48,119,197,.18);
        }
        .t360-chatbot .t360-wait {
          border-color:rgba(48,119,197,.12);border-radius:5px 17px 17px 17px;
          background:#fff;box-shadow:0 6px 16px rgba(20,38,62,.045);
        }
        .t360-chatbot button.t360-chip {
          border:1px solid rgba(48,119,197,.26);border-radius:999px;
          background:rgba(48,119,197,.06);color:var(--t360-blue);
          transition:transform .18s,background .18s,color .18s,box-shadow .18s;
        }
        .t360-chatbot button.t360-chip:hover:not(:disabled) {
          transform:translateY(-1px);background:var(--t360-blue);color:#fff;
          box-shadow:0 6px 14px rgba(48,119,197,.2);
        }
        .t360-chatbot button.t360-chip:active:not(:disabled) {
          background:var(--t360-indigo);border-color:var(--t360-indigo);color:#fff;
          transform:scale(.97);
        }
        .t360-chatbot .t360-composer { border-top-color:var(--t360-line);background:#fff; }
        .t360-chatbot .t360-field {
          border-color:var(--t360-line);border-radius:13px;background:#f7fbff;color:var(--t360-ink);
        }
        .t360-chatbot .t360-field::placeholder { color:#71849a; }
        .t360-chatbot .t360-field:focus {
          border-color:var(--t360-blue);background:#fff;box-shadow:0 0 0 3px rgba(48,119,197,.12);
        }
        .t360-chatbot .t360-send {
          border-radius:13px;background:linear-gradient(130deg,var(--t360-blue),var(--t360-indigo));
          color:#fff;box-shadow:0 8px 18px rgba(48,119,197,.18);
        }
        .t360-chatbot .t360-send:hover:not(:disabled) { box-shadow:0 12px 24px rgba(48,119,197,.28); }
        .t360-chatbot .t360-send:active:not(:disabled) {
          transform:scale(.95);background:linear-gradient(130deg,var(--t360-indigo),var(--t360-aqua));
        }
        .t360-chatbot :focus-visible { outline:3px solid var(--t360-aqua);outline-offset:3px; }

        @media (max-width: 600px) {
          .t360-launcher { right: 16px; bottom: 16px; width: 80px; height: 80px; }
          .t360-core { inset: 19px; }
          .t360-tag { right: 108px; bottom: 36px; }
          .t360-panel { right: 12px; left: 12px; width: auto; bottom: 108px; height: min(600px, calc(100dvh - 124px)); }
          .t360-chatbot .t360-panel { border-radius:20px 20px 8px 20px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .t360-ring, .t360-wait svg { animation: none; }
          .t360-tag { animation: none; }
          .t360-panel, .t360-core, .t360-launcher { transition: none; }
        }

        .t360-chatbot button.t360-chip { color: #3077c5; border-color: #3077c5; }
        .t360-chatbot button.t360-chip:hover:not(:disabled) { background: #3077c5; color: #fff; }
      `}</style>

      <div className="t360 t360-chatbot">
        {showTag && !isOpen && <div className="t360-tag">Questions? Ask Thiran</div>}

        <button
          className="t360-launcher"
          onClick={() => setIsOpen((o) => !o)}
          aria-expanded={isOpen}
          aria-controls="t360-panel"
          aria-label={isOpen ? 'Close chat' : 'Open chat with Thiran360AI'}
        >
          <svg className="t360-ring" viewBox="0 0 92 92" aria-hidden="true">
            <defs>
              <path id="t360-circle" d="M46,46 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0" />
            </defs>
            <text>
              <textPath href="#t360-circle" textLength="215" lengthAdjust="spacing">
                Thiran360AI • Ask us anything • Thiran360AI • Ask us anything •
              </textPath>
            </text>
          </svg>
          <span className="t360-core" aria-hidden="true">
            {isOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
                <rect x="4.5" y="8" width="15" height="11" rx="3.5" />
                <path d="M12 8V5" />
                <circle cx="12" cy="3.9" r="1.1" fill="currentColor" />
                <path d="M2.5 12.5v3M21.5 12.5v3" />
                <circle cx="9.2" cy="12.6" r="1.25" fill="currentColor" stroke="none" />
                <circle cx="14.8" cy="12.6" r="1.25" fill="currentColor" stroke="none" />
                <path d="M9.5 16h5" />
              </svg>
            )}
          </span>
        </button>

        <section id="t360-panel" className="t360-panel" data-open={isOpen} role="dialog" aria-label="Thiran360AI assistant" aria-hidden={!isOpen}>
          <header className="t360-head">
            <div className="t360-badge" aria-hidden="true"><img src="/Thiran360Ai.png" alt="" /></div>
            <div>
              <h3 className="t360-title">Thiran360AI</h3>
              <p className="t360-status">Assistant online</p>
            </div>
            <button className="t360-close" onClick={() => setIsOpen(false)} aria-label="Close chat">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </header>

          <div className="t360-log" role="log" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className="t360-msg" data-from={m.type}>
                <div className="t360-bubble">
                  <Rich text={m.text} />
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="t360-msg" data-from="bot">
                <div className="t360-wait" aria-label="Assistant is typing">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="3.2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="9" stroke="#D8E3ED" />
                    <path d="M12 3a9 9 0 0 1 9 9" stroke="#22B7A5" />
                  </svg>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="t360-chips">
            {CHIPS.map((c) => (
              <button key={c.label} className="t360-chip" onClick={() => send(c.q)} disabled={isTyping}>
                {c.label}
              </button>
            ))}
          </div>

          <div className="t360-composer">
            <textarea
              ref={inputRef}
              className="t360-field"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Type your question"
              rows={1}
              aria-label="Your message"
            />
            <button className="t360-send" onClick={() => send()} disabled={!input.trim() || isTyping} aria-label="Send message">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export default ChatBot;
