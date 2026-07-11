import { useEffect, useState } from 'react'
import { Users, UserPlus, BookMarked, MapPin } from 'lucide-react'
import useReveal from '../hooks/useReveal'

const GITHUB_USER = 'codertaukir'

export default function GitHubDashboard({ theme }) {
  const ref = useReveal()
  const [profile, setProfile] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USER}`)
      .then((res) => {
        if (!res.ok) throw new Error('fail')
        return res.json()
      })
      .then((data) => {
        setProfile(data)
        setStatus('ok')
      })
      .catch(() => setStatus('error'))
  }, [])

  const statsTheme = theme === 'dark' ? 'github_dark' : 'default'

  return (
    <section id="github" className="max-w-6xl mx-auto px-5 py-20 border-t border-border">
      <div ref={ref} className="reveal">
        <p className="font-mono text-accent text-sm mb-2"># github</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Live from GitHub</h2>

        {status === 'error' && (
          <p className="text-sm text-muted font-mono mb-8">
            GitHub profile data is temporarily unavailable.
          </p>
        )}

        {status === 'ok' && profile && (
          <div className="flex flex-wrap items-center gap-6 mb-10 p-6 rounded-lg border border-border bg-surface">
            <img src={profile.avatar_url} alt={profile.name || GITHUB_USER} className="w-20 h-20 rounded-full border-2 border-accent" />
            <div className="flex-1 min-w-[200px]">
              <h3 className="font-bold text-lg">{profile.name || profile.login}</h3>
              {profile.bio && <p className="text-sm text-muted mb-1">{profile.bio}</p>}
              {profile.location && (
                <p className="text-xs text-muted flex items-center gap-1"><MapPin size={12} /> {profile.location}</p>
              )}
            </div>
            <div className="flex gap-6 font-mono text-sm">
              <span className="flex items-center gap-1.5"><Users size={14} className="text-accent" /> {profile.followers} followers</span>
              <span className="flex items-center gap-1.5"><UserPlus size={14} className="text-accent" /> {profile.following} following</span>
              <span className="flex items-center gap-1.5"><BookMarked size={14} className="text-accent" /> {profile.public_repos} repos</span>
            </div>
          </div>
        )}

        <div className="space-y-6">
          <div className="p-4 rounded-lg border border-border bg-surface overflow-x-auto">
            <p className="font-mono text-xs text-muted mb-3">contribution calendar</p>
            <img
              src={`https://ghchart.rshah.org/3fb950/${GITHUB_USER}`}
              alt="GitHub contribution calendar"
              className="min-w-[600px] w-full"
              loading="lazy"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 rounded-lg border border-border bg-surface flex justify-center">
              <img
                src={`https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USER}&theme=${statsTheme}&hide_border=true&background=00000000`}
                alt="GitHub streak stats"
                loading="lazy"
                className="max-w-full"
              />
            </div>
            <div className="p-4 rounded-lg border border-border bg-surface flex justify-center">
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USER}&layout=compact&theme=${statsTheme}&hide_border=true&bg_color=00000000`}
                alt="Top languages"
                loading="lazy"
                className="max-w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
