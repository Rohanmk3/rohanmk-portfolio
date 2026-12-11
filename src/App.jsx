import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'

const GITHUB_USER = 'Rohanmk3'
const CERT_REPO_URL = 'https://github.com/Rohanmk3/CERTIFICATE'

const LINKS = {
  github: `https://github.com/${GITHUB_USER}`,
  linkedin: 'https://linkedin.com/in/rohan-m-k-547375307/',
  email: 'rohanmk33@gmail.com',
  phone: '+91 94827 15020',
}

const NAV = ['About', 'Projects', 'Certifications', 'Process', 'Contact']

const FEATURED_PROJECTS = [
  {
    repoName: 'cybershield',
    name: 'CyberShield',
    text: 'Real-time network intrusion detection and prevention for small networks, built with Python, Scapy, Isolation Forest, iptables and Streamlit. Published in JETIR.',
    tags: ['Python', 'Scapy', 'Streamlit'],
    href: 'http://www.jetir.org/view?paper=JETIR2605348',
    cta: 'Read the paper',
  },
  {
    repoName: 'secure-surf',
    name: 'Secure-Surf (Hunt)',
    text: 'Scores a website from 0 to 100 using WHOIS and VirusTotal data. Ships as a Node.js web app and a Chrome extension.',
    tags: ['JavaScript', 'Node.js', 'Chrome extension'],
    href: LINKS.github,
    cta: 'See the code',
  },
  {
    repoName: 'privacy-doc-vault',
    name: 'PrivacyVault AI',
    text: 'Local-first privacy document Q&A and PII redaction web application built with Python, FastAPI, React, Tailwind CSS, SQLite and Ollama.',
    tags: ['Python', 'FastAPI', 'React', 'Ollama'],
    href: 'https://github.com/Rohanmk3/privacy-doc-vault',
    cta: 'See the code',
  },
  {
    repoName: 'reshark',
    name: 'Reshark (Resume & JD Analyzer)',
    text: 'Full-stack resume and job description analyzer supporting PDF/DOCX parsing, keyword matching, and tailored document export.',
    tags: ['React', 'Node.js', 'Express.js', 'Tailwind CSS'],
    href: LINKS.github,
    cta: 'See the code',
  },
  {
    repoName: 'online-event-booking-and-management-system',
    name: 'Online Event Booking and Management System',
    text: 'A web system for listing events, booking them and managing bookings.',
    tags: ['Express', 'SQLite', 'HTML'],
    href: 'https://github.com/Rohanmk3/ONLINE-EVENT-BOOKING-AND-MANAGEMENT-SYSTEM',
    cta: 'See the code',
  },
]

const CERTIFICATIONS = [
  {
    title: 'TCS iON Job Achiever — Graduate Engineer Trainee (GET-IT)',
    issuer: 'TCS iON',
    href: CERT_REPO_URL,
  },
  {
    title: 'TCS iON National Proficiency Test (NPT)',
    issuer: 'TCS iON',
    href: CERT_REPO_URL,
  },
  {
    title: 'Advanced Network Attacks, Web Hacking, and Cryptography',
    issuer: 'Coursera',
    href: CERT_REPO_URL,
  },
  {
    title: 'Classical Cryptosystems and Core Concepts',
    issuer: 'Coursera',
    href: CERT_REPO_URL,
  },
  {
    title: 'Ethical Hacking',
    issuer: 'Infosys Springboard',
    href: CERT_REPO_URL,
  },
  {
    title: 'Microsoft Azure DevOps Solutions',
    issuer: 'Infosys Springboard',
    href: CERT_REPO_URL,
  },
  {
    title: 'Exploratory Data Analysis for Machine Learning',
    issuer: 'Coursera',
    href: CERT_REPO_URL,
  },
  {
    title: 'Social Network Analysis',
    issuer: 'Coursera',
    href: CERT_REPO_URL,
  },
  {
    title: 'Introduction to Python',
    issuer: 'Infosys Springboard',
    href: CERT_REPO_URL,
  },
  {
    title: 'Research Methodologies',
    issuer: 'Coursera',
    href: CERT_REPO_URL,
  },
]

const PROCESS = [
  ['Understand', 'Read the problem and agree on what done looks like.'],
  ['Design', 'Sketch the data flow and pick the simplest tools that fit.'],
  ['Build', 'Write clear Python or Java in small, working steps.'],
  ['Test', 'Break it on purpose before anyone else does.'],
  ['Ship', 'Deploy, document and keep improving it.'],
]

function Preloader({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 1600); return () => clearTimeout(t) }, [onDone])
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black" exit={{ y: '-100%' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
      <div className="overflow-hidden">
        <motion.h1 className="font-display text-5xl font-bold md:text-7xl" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
          Leeshark<span className="text-shark">.</span>
        </motion.h1>
      </div>
    </motion.div>
  )
}

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4" aria-label="Main">
        <a href="#top" className="font-display text-xl font-bold">Leeshark<span className="text-shark">.</span></a>
        <ul className="flex flex-wrap gap-4 text-sm md:gap-8">
          {NAV.map((n) => (
            <li key={n}><a className="text-white/70 transition hover:text-shark" href={`#${n.toLowerCase()}`}>{n}</a></li>
          ))}
        </ul>
      </nav>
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

function Hero() {
  const typed = useTyping(['Python development', 'Java development'])
  return (
    <section id="top" className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-24">
      <p className="mb-4 text-white/60">Rohan M K</p>
      <h2 className="font-display text-5xl font-bold leading-[1.05] md:text-8xl">
        I build secure,<br />reliable software.
      </h2>
      <p className="mt-8 h-8 font-display text-2xl text-shark md:text-3xl" aria-live="off">
        {typed}<span className="ml-0.5 inline-block w-[2px] animate-pulse bg-shark">&nbsp;</span>
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a href="#projects" className="rounded-full bg-shark px-7 py-3 font-medium text-black transition hover:bg-white">View projects</a>
        <a href="#certifications" className="rounded-full border border-white/30 px-7 py-3 transition hover:border-shark hover:text-shark">Certifications</a>
        <a href="#contact" className="rounded-full border border-white/30 px-7 py-3 transition hover:border-shark hover:text-shark">Contact me</a>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <h2 className="font-display text-4xl font-bold md:text-5xl">About</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <p className="max-w-prose text-lg leading-relaxed text-white/80">
          I am a Computer Science and Engineering graduate (2023 to 2026) from PES College of Engineering, Mandya, with a diploma from Govt. CPC Polytechnic, Mysuru. I am looking for my first role as a Python or Java developer in Bengaluru or Mysuru.
        </p>
        <p className="max-w-prose text-lg leading-relaxed text-white/80">
          My strongest work is in Python, networking and security. I built CyberShield, an intrusion prevention system, and co-authored the paper on it. I also know Agile, Docker and Kubernetes concepts.
        </p>
      </div>
    </section>
  )
}

function Projects({ githubRepos, loadingRepos }) {
  const featuredSlugs = new Set(FEATURED_PROJECTS.map((p) => p.repoName.toLowerCase()))
  const extraRepos = githubRepos.filter((r) => {
    const lower = r.name.toLowerCase()
    const isCert = lower === 'certificate' || lower.includes('certif')
    const isProfile = lower === GITHUB_USER.toLowerCase()
    return !r.fork && !featuredSlugs.has(lower) && !isCert && !isProfile
  })

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-4xl font-bold md:text-5xl">Projects</h2>
        <a href={LINKS.github} target="_blank" rel="noreferrer" className="text-sm text-shark hover:underline">
          All repositories on GitHub &rarr;
        </a>
      </div>

      <div className="mt-12 divide-y divide-white/15 border-y border-white/15">
        {FEATURED_PROJECTS.map((p) => (
          <motion.article key={p.name} whileHover={{ x: 8 }} className="grid gap-4 py-8 md:grid-cols-[1fr_2fr_auto] md:items-center md:gap-10">
            <h3 className="font-display text-2xl font-bold">{p.name}</h3>
            <div>
              <p className="max-w-prose text-white/75">{p.text}</p>
              <p className="mt-3 text-sm text-shark">{p.tags.join(', ')}</p>
            </div>
            <a href={p.href} target="_blank" rel="noreferrer" className="w-fit rounded-full border border-white/30 px-5 py-2 text-sm transition hover:border-shark hover:text-shark">{p.cta}</a>
          </motion.article>
        ))}
      </div>

      {!loadingRepos && extraRepos.length > 0 && (
        <div className="mt-16">
          <h3 className="font-display text-2xl font-bold text-white/90">More GitHub Repositories</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {extraRepos.map((repo) => (
              <motion.article
                key={repo.id}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between border border-white/15 p-6 transition hover:border-shark/60"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-display text-xl font-bold">{repo.name.replace(/[-_]/g, ' ')}</h4>
                    {repo.language && <span className="text-xs font-medium text-shark">{repo.language}</span>}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {repo.description || 'Software repository hosted on GitHub.'}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-white/40">Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                  <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-sm font-medium text-white transition hover:text-shark">
                    View repo &rarr;
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-6 py-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-4xl font-bold md:text-5xl">Certifications</h2>
        <a
          href={CERT_REPO_URL}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-shark px-5 py-2 text-sm font-medium text-black transition hover:bg-white"
        >
          Open CERTIFICATE Repository &rarr;
        </a>
      </div>

      <div className="mt-12 divide-y divide-white/15 border-y border-white/15">
        {CERTIFICATIONS.map((c) => (
          <motion.article key={c.title} whileHover={{ x: 8 }} className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-shark">{c.issuer}</p>
            </div>
            <a href={c.href} target="_blank" rel="noreferrer" className="w-fit rounded-full border border-white/30 px-5 py-2 text-sm transition hover:border-shark hover:text-shark">
              View Certificate
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-28">
      <h2 className="font-display text-4xl font-bold md:text-5xl">How I work</h2>
      <ol className="relative mt-14 ml-3 space-y-10 border-l border-shark/60">
        {PROCESS.map(([t, d], i) => (
          <motion.li key={t} className="pl-8" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
            <span className="absolute -left-[7px] mt-2 h-3 w-3 rounded-full bg-shark" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold">{t}</h3>
            <p className="mt-1 max-w-prose text-white/70">{d}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" className="border-t border-white/15">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="font-display text-4xl font-bold md:text-6xl">Let's work together.</h2>
        <ul className="mt-10 space-y-3 text-lg">
          <li><a className="hover:text-shark" href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
          <li><a className="hover:text-shark" href={`tel:${LINKS.phone.replace(/\s/g, '')}`}>{LINKS.phone}</a></li>
          <li><a className="hover:text-shark" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a className="hover:text-shark" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        </ul>
        <p className="mt-16 text-sm text-white/40">&copy; {new Date().getFullYear()} Leeshark. Rohan M K</p>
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
      .then((data) => {
        if (Array.isArray(data)) setGithubRepos(data)
      })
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
        <Projects githubRepos={githubRepos} loadingRepos={loadingRepos} />
        <Certifications />
        <Process />
      </main>
      <Footer />
    </MotionConfig>
  )
}