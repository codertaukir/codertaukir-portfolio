import { useEffect, useState } from 'react'
import { ArrowRight, Mail, Download, Github } from 'lucide-react'
import profile from '../assets/profile.jpeg'

const roles = ['Full Stack Web Developer.', 'MERN Stack Engineer.', 'BCA Student, CU.']

function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2)
    } else {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

const floatIcons = ['⚛️', '🟢', '🍃', '🔷', '🦀']

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section id="top" className="relative max-w-6xl mx-auto px-5 pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
      {/* floating tech glyphs */}
      <div className="hidden md:block pointer-events-none select-none">
        {floatIcons.map((icon, i) => (
          <span
            key={i}
            className="absolute text-3xl opacity-30 animate-float"
            style={{
              top: `${10 + i * 15}%`,
              left: i % 2 === 0 ? `${5 + i * 4}%` : undefined,
              right: i % 2 !== 0 ? `${5 + i * 3}%` : undefined,
              animationDelay: `${i * 0.6}s`
            }}
            aria-hidden="true"
          >
            {icon}
          </span>
        ))}
      </div>

      <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <div className="animate-rise">
          <p className="font-mono text-accent text-sm mb-4">
            <span className="text-muted">$</span> whoami
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
            Hi, I'm <span className="text-accent">Taukir</span>.
          </h1>
          <div className="font-mono text-xl md:text-2xl text-muted mb-6 h-8">
            {typed}
            <span className="inline-block w-2 h-6 bg-accent ml-1 align-middle animate-blink" />
          </div>
          <p className="text-muted max-w-xl mb-8 leading-relaxed">
            I build modern, scalable, and high-performance web applications with clean code
            and exceptional user experiences.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-accent text-canvas font-semibold hover:opacity-90 transition"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border hover:border-accent transition"
            >
              <Mail size={16} /> Contact Me
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border hover:border-accent transition"
            >
              <Download size={16} /> Resume
            </a>
          </div>

          <a
            href="https://github.com/codertaukir/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-sm text-muted hover:text-accent transition"
          >
            <Github size={16} /> github.com/codertaukir
          </a>
        </div>

        <div className="justify-self-center animate-rise" style={{ animationDelay: '0.15s' }}>
          <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full p-1 bg-gradient-to-br from-accent to-learn">
            <img
              src={profile}
              alt="Taukir - Full Stack Web Developer"
              className="w-full h-full rounded-full object-cover border-4 border-canvas"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
