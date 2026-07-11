import { useState } from 'react'
import { Sun, Moon, Menu, X, Terminal } from 'lucide-react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#github', label: 'GitHub' },
  { href: '#contact', label: 'Contact' }
]

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-canvas/80 dark:bg-canvas/80 border-b border-border dark:border-border html-light:bg-canvas-light/80">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 font-mono font-bold text-lg" aria-label="Home">
          <Terminal size={20} className="text-accent" />
          <span>coder<span className="text-accent">taukir</span></span>
        </a>

        <div className="hidden md:flex items-center gap-8 font-mono text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-muted hover:text-accent transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-md border border-border hover:border-accent transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            className="md:hidden p-2 rounded-md border border-border"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden flex flex-col gap-1 px-5 pb-4 font-mono text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-muted hover:text-accent">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
