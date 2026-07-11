import { useEffect, useState } from 'react'
import { ExternalLink, Github, Star, GitFork, Clock } from 'lucide-react'
import useReveal from '../hooks/useReveal'

const GITHUB_USER = 'codertaukir'

const featured = [
  {
    name: 'Property Rental',
    description: 'A full stack property rental platform for browsing, listing, and booking properties with a clean, responsive UI.',
    demo: 'https://property-rentaly.vercel.app/',
    repo: `https://github.com/${GITHUB_USER}/`,
    tags: ['React', 'Node.js', 'MongoDB']
  },
  {
    name: 'Speaking AI',
    description: 'AI-powered English speaking practice app using Groq Llama — IELTS/PTE practice, job interview prep, debate practice, voice input & output, and a vocabulary builder.',
    demo: 'https://speeking-ai.vercel.app/',
    repo: `https://github.com/${GITHUB_USER}/`,
    tags: ['React', 'Groq Llama', 'Redux Toolkit', 'Voice AI']
  }
]

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  if (days < 1) return 'today'
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(months / 12)}y ago`
}

export default function Projects() {
  const ref = useReveal()
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('loading') // loading | ok | error

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`)
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API error')
        return res.json()
      })
      .then((data) => {
        const filtered = data
          .filter((r) => !r.fork && r.description && !r.name.toLowerCase().includes('test'))
          .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
          .slice(0, 6)
        setRepos(filtered)
        setStatus('ok')
      })
      .catch(() => setStatus('error'))
  }, [])

  return (
    <section id="projects" className="max-w-6xl mx-auto px-5 py-20 border-t border-border">
      <div ref={ref} className="reveal">
        <p className="font-mono text-accent text-sm mb-2"># projects</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Featured work</h2>

        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {featured.map((p) => (
            <div key={p.name} className="p-6 rounded-lg border border-border bg-surface hover:border-accent transition-colors flex flex-col">
              <h3 className="text-xl font-bold mb-2">{p.name}</h3>
              <p className="text-sm text-muted mb-4 leading-relaxed flex-1">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {p.tags.map((t) => (
                  <span key={t} className="text-[11px] font-mono px-2 py-1 rounded border border-border text-muted">{t}</span>
                ))}
              </div>
              <div className="flex gap-3">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-md bg-accent text-canvas font-semibold hover:opacity-90 transition">
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
                <a href={p.repo} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-md border border-border hover:border-accent transition">
                  <Github size={14} /> Code
                </a>
              </div>
            </div>
          ))}
        </div>

        <h3 className="font-mono text-sm text-muted mb-4">Latest from GitHub</h3>

        {status === 'loading' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 rounded-lg border border-border bg-surface animate-pulse" />
            ))}
          </div>
        )}

        {status === 'error' && (
          <p className="text-sm text-muted font-mono">
            Couldn't load repositories right now — check back later, or visit the{' '}
            <a href={`https://github.com/${GITHUB_USER}/`} className="text-accent underline" target="_blank" rel="noopener noreferrer">
              GitHub profile
            </a> directly.
          </p>
        )}

        {status === 'ok' && repos.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.map((r) => (
              <a
                key={r.id}
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-lg border border-border bg-surface hover:border-accent transition-colors block"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-sm truncate">{r.name}</h4>
                  {r.language && <span className="text-[11px] font-mono text-learn">{r.language}</span>}
                </div>
                <p className="text-xs text-muted line-clamp-2 mb-4 min-h-[2rem]">{r.description}</p>
                <div className="flex items-center gap-4 text-[11px] text-muted font-mono">
                  <span className="flex items-center gap-1"><Star size={12} /> {r.stargazers_count}</span>
                  <span className="flex items-center gap-1"><GitFork size={12} /> {r.forks_count}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {timeAgo(r.updated_at)}</span>
                </div>
              </a>
            ))}
          </div>
        )}

        {status === 'ok' && repos.length === 0 && (
          <p className="text-sm text-muted font-mono">More projects coming soon.</p>
        )}
      </div>
    </section>
  )
}
