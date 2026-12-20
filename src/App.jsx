import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'

const GITHUB_USER = 'Rohanmk3'
const GH = `https://github.com/${GITHUB_USER}`
const CERT_REPO_URL = `${GH}/CERTIFICATE`
const cert = (file) => `${CERT_REPO_URL}/blob/main/${encodeURIComponent(file)}`

const LINKS = {
  github: GH,
  linkedin: 'https://www.linkedin.com/in/rohan-m-k-547375307/',
  email: 'rohanmk33@gmail.com',
  phone: '+91 9482715020',
  // Put your resume PDF in the "public" folder with exactly this name.
  resume: '/Rohan_MK_Resume.pdf',
}

const NAV = ['About', 'Skills', 'Projects', 'Certifications', 'Contact']

const STATS = [
  { value: '96%', label: 'TCS iON National Proficiency Test', color: 'from-violet-500 to-fuchsia-500' },
  { value: '5', label: 'Projects on GitHub', color: 'from-cyan-400 to-blue-500' },
  { value: '9', label: 'Certifications', color: 'from-amber-400 to-orange-500' },
  { value: '1', label: 'Published research paper', color: 'from-emerald-400 to-teal-500' },
]

const SKILLS = [
  { group: 'Languages', icon: '💻', color: 'from-violet-500/20 to-violet-500/5', chip: 'bg-violet-500/15 text-violet-200 border-violet-400/30', items: ['Python', 'JavaScript', 'Java', 'C', 'SQL'] },
  { group: 'AI & Automation', icon: '🤖', color: 'from-pink-500/20 to-pink-500/5', chip: 'bg-pink-500/15 text-pink-200 border-pink-400/30', items: ['IBM watsonx Orchestrate', 'Scikit-Learn', 'Intent Classification', 'Isolation Forest', 'Microsoft Presidio', 'Ollama'] },
  { group: 'Web & Backend', icon: '🌐', color: 'from-cyan-500/20 to-cyan-500/5', chip: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/30', items: ['React', 'FastAPI', 'Node.js', 'Express.js', 'Tailwind CSS', 'REST APIs', 'Chrome Extensions'] },
  { group: 'Security & Networking', icon: '🛡️', color: 'from-emerald-500/20 to-emerald-500/5', chip: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30', items: ['Scapy', 'Linux iptables', 'IDS / IPS', 'TCP/IP', 'DNS'] },
  { group: 'Data & Tools', icon: '🧰', color: 'from-amber-500/20 to-amber-500/5', chip: 'bg-amber-500/15 text-amber-200 border-amber-400/30', items: ['MySQL', 'SQLite', 'ChromaDB', 'Git & GitHub', 'Linux (Ubuntu)', 'Streamlit', 'pytest'] },
]

// repo = exact GitHub repository name, so it is not repeated under "More on GitHub".
const FEATURED_PROJECTS = [
  {
    repo: 'helpdesk-assistant',
    icon: '🎧',
    badge: 'IBM watsonx Orchestrate',
    color: 'from-violet-600 via-fuchsia-500 to-pink-500',
    name: 'IT Helpdesk Agent',
    text: 'An IT support agent on IBM watsonx Orchestrate. A scikit-learn model classifies each request, Python tools create and list tickets, and unclear requests (below 0.45 confidence) go to a human agent with the top 3 suggested intents.',
    tags: ['Python', 'watsonx Orchestrate', 'Scikit-Learn', 'SQLite', 'pytest'],
    links: [{ label: 'See the code', href: `${GH}/helpdesk-assistant` }],
  },
  {
    repo: 'CYBERSHIELD-AI-Based-Smart-Networt-Security-System',
    icon: '🛡️',
    badge: 'Published in JETIR',
    color: 'from-emerald-500 via-teal-500 to-cyan-500',
    name: 'CyberShield',
    text: 'Real-time intrusion prevention for small networks. Captures live packets with Scapy, flags anomalies with Isolation Forest plus rule-based filters, blocks attackers with Linux iptables and shows alerts on a Streamlit dashboard.',
    tags: ['Python', 'Scapy', 'Scikit-Learn', 'iptables', 'Streamlit'],
    links: [
      { label: 'See the code', href: `${GH}/CYBERSHIELD-AI-Based-Smart-Networt-Security-System` },
      { label: 'Read the paper', href: 'https://jetir.org/viewpaperforall.php?paper=JETIR2605348' },
    ],
  },
  {
    repo: 'privacy-doc-vault',
    icon: '🔐',
    badge: 'Local AI',
    color: 'from-sky-500 via-blue-500 to-indigo-500',
    name: 'PrivacyVault AI',
    text: 'A local-first web app that finds and permanently redacts personal data (names, emails, phone numbers, Aadhaar, PAN) in PDF and DOCX files, then answers questions over the redacted text with cited sources.',
    tags: ['Python', 'FastAPI', 'React', 'Presidio', 'ChromaDB', 'Ollama'],
    links: [{ label: 'See the code', href: `${GH}/privacy-doc-vault` }],
  },
  {
    repo: 'Hunt-secure-surf-digital-score',
    icon: '🌐',
    badge: 'Chrome extension',
    color: 'from-amber-400 via-orange-500 to-rose-500',
    name: 'Secure-Surf (Hunt)',
    text: 'Scores how trustworthy a website is, from 0 to 100, using WHOIS and VirusTotal data. Works as a Node.js web app and as a Chrome extension.',
    tags: ['JavaScript', 'Node.js', 'Express.js', 'Chrome extension'],
    links: [{ label: 'See the code', href: `${GH}/Hunt-secure-surf-digital-score` }],
  },
  {
    repo: 'ONLINE-EVENT-BOOKING-AND-MANAGEMENT-SYSTEM',
    icon: '🎟️',
    badge: 'TCS iON capstone',
    color: 'from-pink-500 via-rose-500 to-red-500',
    name: 'Online Event Booking',
    text: 'Web pages for browsing and booking events, with an admin area to add and manage events. Built as the TCS iON capstone project.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'See the code', href: `${GH}/ONLINE-EVENT-BOOKING-AND-MANAGEMENT-SYSTEM` }],
  },
]

// Repositories that are not projects, or not ready to show.
const HIDDEN_REPOS = ['certificate', 'resumes', 'paper-publication', 'rohanmk-portfolio', 'reshark-resume-jd-analyzer-', GITHUB_USER.toLowerCase()]

const CERTIFICATIONS = [
  { title: 'TCS iON Job Achiever – Graduate Engineer Trainee (IT)', issuer: 'TCS iON', date: 'Jul 2026', note: '96% in the National Proficiency Test · 82% in the NQT Cognitive test', file: 'tcsion intership completion certificate.pdf', color: 'border-violet-400/40 bg-violet-500/10', dot: 'bg-violet-400' },
  { title: 'TCS iON National Proficiency Test – GET (IT)', issuer: 'TCS iON', date: 'Jun 2026', file: 'Proficiency  certificate.pdf', color: 'border-violet-400/40 bg-violet-500/10', dot: 'bg-violet-400' },
  { title: 'Exploratory Data Analysis for Machine Learning', issuer: 'IBM via Coursera', date: 'Oct 2025', file: 'Exploratory Data Analysis for Machine Learning certificate.pdf', color: 'border-sky-400/40 bg-sky-500/10', dot: 'bg-sky-400' },
  { title: 'Advanced Network Attacks, Web Hacking, and Cryptography', issuer: 'Packt via Coursera', date: 'Nov 2025', file: 'Advanced Network Attacks certificate.pdf', color: 'border-sky-400/40 bg-sky-500/10', dot: 'bg-sky-400' },
  { title: 'Introduction to Python', issuer: 'Infosys Springboard', date: 'Nov 2025', file: 'Introduction to Python certificate.pdf', color: 'border-amber-400/40 bg-amber-500/10', dot: 'bg-amber-400' },
  { title: 'Microsoft Azure DevOps Solutions: Introducing Azure DevOps', issuer: 'Infosys Springboard', date: 'Jun 2025', file: 'Microsoft Azure DevOps Solutions Introducing Azure DevOps certificate.pdf', color: 'border-amber-400/40 bg-amber-500/10', dot: 'bg-amber-400' },
  { title: 'Java Concepts', issuer: 'Infosys Springboard', date: 'Jan 2024', file: 'Java Concepts certificate.pdf', color: 'border-amber-400/40 bg-amber-500/10', dot: 'bg-amber-400' },
  { title: 'Ethical Hacking for the Everyday Developer', issuer: 'Infosys Springboard', date: 'Dec 2022', file: 'Ethical Hacking for the Everyday Developer certificate.pdf', color: 'border-emerald-400/40 bg-emerald-500/10', dot: 'bg-emerald-400' },
  { title: 'Introduction to Cyber Security', issuer: 'Infosys Springboard', date: 'Dec 2022', file: 'Introduction to Cyber Security certificate.pdf', color: 'border-emerald-400/40 bg-emerald-500/10', dot: 'bg-emerald-400' },
]

const PROCESS = [
  ['🔍', 'Understand', 'Read the problem and agree on what done looks like.', 'from-violet-500 to-fuchsia-500'],
  ['✏️', 'Design', 'Sketch the data flow and pick the simplest tools that fit.', 'from-sky-500 to-cyan-400'],
  ['⚙️', 'Build', 'Write clear Python or Java in small, working steps.', 'from-emerald-500 to-teal-400'],
  ['🧪', 'Test', 'Break it on purpose before anyone else does.', 'from-amber-400 to-orange-500'],
  ['🚀', 'Ship', 'Deploy, document and keep improving it.', 'from-pink-500 to-rose-500'],
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: 'easeOut' },
}

function Logo({ size = 36 }) {
  return <img src="/logo.svg" width={size} height={size} alt="" className="shrink-0" />
}

function SectionTitle({ kicker, title }) {
  return (
    <motion.div {...fadeUp}>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">{kicker}</p>
      <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">{title}</h2>
    </motion.div>
  )
}

function Preloader({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 700); return () => clearTimeout(t) }, [onDone])
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#0b1020]" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -10 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 14 }}>
        <Logo size={96} />
      </motion.div>
    </motion.div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0b1020]/75 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3" aria-label="Main">
        <a href="#top" className="flex items-center gap-3 font-display text-lg font-bold">
          <Logo size={36} />
          <span>ROHAN M K</span>
        </a>
        <ul className="hidden items-center gap-7 text-sm md:flex">
          {NAV.map((n) => (
            <li key={n}><a className="text-slate-300 transition hover:text-white" href={`#${n.toLowerCase()}`}>{n}</a></li>
          ))}
          <li>
            <a href={LINKS.resume} target="_blank" rel="noreferrer" className="rounded-full bg-gradient-to-r from-violet-500 to-pink-500 px-4 py-2 font-medium text-white shadow-lg shadow-pink-500/20 transition hover:brightness-110">
              Resume
            </a>
          </li>
        </ul>
        <button className="rounded-xl border border-white/15 px-3 py-2 text-sm md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Open menu">
          {open ? '✕' : '☰'}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 px-6 md:hidden">
            {NAV.map((n) => (
              <li key={n}><a onClick={() => setOpen(false)} className="block py-3 text-slate-200" href={`#${n.toLowerCase()}`}>{n}</a></li>
            ))}
            <li className="pb-4"><a href={LINKS.resume} target="_blank" rel="noreferrer" className="block py-3 font-medium text-pink-300">Download resume</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}

function useTyping(words) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    const t = setTimeout(() => {
      if (!del && text === w) return setDel(true)
      if (del && text === '') { setDel(false); return setI(i + 1) }
      setText(del ? w.slice(0, text.length - 1) : w.slice(0, text.length + 1))
    }, !del && text === w ? 1400 : del ? 40 : 90)
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return text
}

const TYPED_WORDS = ['Python development', 'AI process automation', 'Network security']

function Hero() {
  const typed = useTyping(TYPED_WORDS)
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="blob left-[-10%] top-20 h-80 w-80 bg-violet-600" aria-hidden="true" />
      <div className="blob right-[-5%] top-40 h-96 w-96 bg-pink-500" style={{ animationDelay: '-5s' }} aria-hidden="true" />
      <div className="blob bottom-0 left-1/3 h-72 w-72 bg-cyan-500" style={{ animationDelay: '-9s' }} aria-hidden="true" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pb-16 pt-28">
        <motion.span {...fadeUp} className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm text-emerald-200">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Open to work · Available to join immediately
        </motion.span>
        <motion.h1 {...fadeUp} className="font-display text-5xl font-bold leading-[1.05] md:text-7xl">
          Hi, I'm <span className="gradient-text">Rohan M K</span>.
          <span className="mt-3 block text-3xl font-semibold leading-tight text-slate-200 md:text-5xl">A recent Computer Science Engineering graduate, looking to launch my career as a software engineer.</span>
        </motion.h1>
        <motion.p {...fadeUp} className="mt-6 max-w-2xl text-lg text-slate-300">
          I enjoy turning ideas into working projects with Python, from an IT helpdesk agent on IBM watsonx Orchestrate to a published network security system. Ready to learn fast, contribute from day one, and join immediately in Bengaluru or Mysuru.
        </motion.p>
        <p className="mt-6 h-9 font-display text-2xl text-cyan-300 md:text-3xl" aria-live="off">
          {typed}<span className="ml-0.5 inline-block w-[2px] animate-pulse bg-cyan-300">&nbsp;</span>
        </p>
        <motion.div {...fadeUp} className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 px-7 py-3 font-medium text-white shadow-lg shadow-fuchsia-500/30 transition hover:scale-105">View projects</a>
          <a href={LINKS.resume} target="_blank" rel="noreferrer" className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-7 py-3 font-medium text-cyan-100 transition hover:scale-105">Download resume</a>
          <a href="#contact" className="rounded-full border border-white/20 px-7 py-3 transition hover:scale-105 hover:border-white/50">Contact me</a>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div key={s.label} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="glass p-5">
              <p className={`bg-gradient-to-r ${s.color} bg-clip-text font-display text-4xl font-bold text-transparent`}>{s.value}</p>
              <p className="mt-1 text-sm text-slate-300">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle kicker="Who I am" title="About me" />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <motion.div {...fadeUp} className="glass p-7">
          <p className="text-2xl">🎓</p>
          <p className="mt-3 text-lg leading-relaxed text-slate-300">
            I am a Computer Science and Engineering graduate (2023 to 2026) from PES College of Engineering, Mandya, with a diploma from Govt. CPC Polytechnic, Mysuru. I am looking for a software or IT role in Bengaluru or Mysuru.
          </p>
        </motion.div>
        <motion.div {...fadeUp} className="glass p-7">
          <p className="text-2xl">⚡</p>
          <p className="mt-3 text-lg leading-relaxed text-slate-300">
            My strongest work is in Python, AI automation and security. I built an IT helpdesk agent on IBM watsonx Orchestrate, and CyberShield, an intrusion prevention system I co-authored a published paper on. I am a TCS iON certified Graduate Engineer Trainee (IT).
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle kicker="What I use" title="Skills" />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((s, i) => (
          <motion.div key={s.group} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.06 }} whileHover={{ y: -6 }} className={`rounded-3xl border border-white/10 bg-gradient-to-br ${s.color} p-6`}>
            <p className="flex items-center gap-3 font-display text-xl font-bold"><span className="text-2xl">{s.icon}</span>{s.group}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.items.map((it) => (
                <span key={it} className={`rounded-full border px-3 py-1 text-sm ${s.chip}`}>{it}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Projects({ githubRepos, loadingRepos }) {
  const skip = new Set([...FEATURED_PROJECTS.map((p) => p.repo.toLowerCase()), ...HIDDEN_REPOS])
  const extraRepos = githubRepos.filter((r) => !r.fork && !skip.has(r.name.toLowerCase()))

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle kicker="What I built" title="Projects" />
        <a href={LINKS.github} target="_blank" rel="noreferrer" className="text-sm text-cyan-300 hover:underline">All repositories on GitHub &rarr;</a>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {FEATURED_PROJECTS.map((p, i) => (
          <motion.article key={p.name} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 2) * 0.08 }} whileHover={{ y: -8 }}
            className={`group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] ${i === 0 ? 'md:col-span-2' : ''}`}>
            <div className={`flex items-center justify-between bg-gradient-to-r ${p.color} px-6 py-5`}>
              <span className="text-4xl drop-shadow">{p.icon}</span>
              <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-semibold text-white">{p.badge}</span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl font-bold">{p.name}</h3>
              <p className="mt-3 leading-relaxed text-slate-300">{p.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">{t}</span>)}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {p.links.map((l, j) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer"
                    className={j === 0
                      ? `rounded-full bg-gradient-to-r ${p.color} px-5 py-2 text-sm font-medium text-white transition hover:brightness-110`
                      : 'rounded-full border border-white/25 px-5 py-2 text-sm transition hover:border-white/60'}>
                    {l.label} &rarr;
                  </a>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {!loadingRepos && extraRepos.length > 0 && (
        <div className="mt-16">
          <h3 className="font-display text-2xl font-bold">More on GitHub</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {extraRepos.map((repo) => (
              <motion.a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" whileHover={{ y: -4 }} className="glass block p-6 transition hover:border-cyan-300/40">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="font-display text-lg font-bold">{repo.name.replace(/[-_]/g, ' ')}</h4>
                  {repo.language && <span className="rounded-full bg-cyan-400/15 px-2 py-0.5 text-xs text-cyan-200">{repo.language}</span>}
                </div>
                <p className="mt-2 text-sm text-slate-400">{repo.description || 'Software repository hosted on GitHub.'}</p>
              </motion.a>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle kicker="What I learned" title="Certifications" />
        <a href={CERT_REPO_URL} target="_blank" rel="noreferrer" className="rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2 text-sm font-medium text-black transition hover:brightness-110">
          All certificates &rarr;
        </a>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((c, i) => (
          <motion.a key={c.title} href={cert(c.file)} target="_blank" rel="noreferrer" {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 3) * 0.06 }} whileHover={{ y: -6 }}
            className={`flex flex-col justify-between rounded-3xl border p-6 ${c.color} ${i === 0 ? 'lg:col-span-2' : ''}`}>
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <span className={`h-2 w-2 rounded-full ${c.dot}`} />{c.issuer} · {c.date}
              </p>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug">{c.title}</h3>
              {c.note && <p className="mt-2 text-sm font-medium text-violet-200">🏆 {c.note}</p>}
            </div>
            <span className="mt-5 text-sm text-slate-200">View certificate &rarr;</span>
          </motion.a>
        ))}
      </div>
      <motion.div {...fadeUp} className="glass mt-6 flex flex-col gap-3 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">📄 Publication · May 2026</p>
          <p className="mt-2 font-display text-lg font-bold">CyberShield: AI Based Smart Network Security System</p>
          <p className="text-sm text-slate-400">Co-author · JETIR, Vol. 13, Issue 5 · Paper ID JETIR2605348</p>
        </div>
        <a href="https://jetir.org/viewpaperforall.php?paper=JETIR2605348" target="_blank" rel="noreferrer" className="w-fit rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 px-5 py-2 text-sm font-medium text-black">Read the paper &rarr;</a>
      </motion.div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle kicker="My approach" title="How I work" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {PROCESS.map(([icon, t, d, color], i) => (
          <motion.div key={t} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.06 }} className="glass p-5">
            <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${color} text-2xl`}>{icon}</div>
            <p className="mt-4 text-xs text-slate-400">Step {i + 1}</p>
            <h3 className="font-display text-lg font-bold">{t}</h3>
            <p className="mt-1 text-sm text-slate-300">{d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

const CONTACTS = [
  { icon: '✉️', label: 'Email', value: LINKS.email, href: `mailto:${LINKS.email}`, color: 'from-violet-500/25' },
  { icon: '📞', label: 'Phone', value: LINKS.phone, href: `tel:${LINKS.phone.replace(/\s/g, '')}`, color: 'from-emerald-500/25' },
  { icon: '💼', label: 'LinkedIn', value: 'rohan-m-k-547375307', href: LINKS.linkedin, color: 'from-sky-500/25' },
  { icon: '🐙', label: 'GitHub', value: GITHUB_USER, href: LINKS.github, color: 'from-pink-500/25' },
]

function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/10">
      <div className="blob -right-20 top-10 h-80 w-80 bg-fuchsia-600" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 py-24">
        <SectionTitle kicker="Say hello" title="Let's work together." />
        <p className="mt-4 max-w-xl text-slate-300">Hiring for a software or IT role in Bengaluru or Mysuru? I'd love to hear from you.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACTS.map((c) => (
            <motion.a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" whileHover={{ y: -6 }}
              className={`rounded-3xl border border-white/10 bg-gradient-to-br ${c.color} to-transparent p-6`}>
              <p className="text-2xl">{c.icon}</p>
              <p className="mt-3 text-sm text-slate-400">{c.label}</p>
              <p className="break-all font-medium">{c.value}</p>
            </motion.a>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-500">
          <span className="flex items-center gap-3"><Logo size={28} /> &copy; {new Date().getFullYear()} ROHAN M K</span>
          <a href="#top" className="hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [githubRepos, setGithubRepos] = useState([])
  const [loadingRepos, setLoadingRepos] = useState(true)

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => { if (Array.isArray(data)) setGithubRepos(data) })
      .catch(() => {})
      .finally(() => setLoadingRepos(false))
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader onDone={() => setLoading(false)} />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects githubRepos={githubRepos} loadingRepos={loadingRepos} />
        <Certifications />
        <Process />
      </main>
      <Contact />
    </MotionConfig>
  )
}
