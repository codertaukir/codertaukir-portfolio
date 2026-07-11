import useReveal from '../hooks/useReveal'
import { GraduationCap, Code2, Rocket } from 'lucide-react'

const points = [
  { icon: GraduationCap, text: 'BCA Student at Chandigarh University' },
  { icon: Code2, text: 'Passionate Full Stack Web Developer — MERN Stack' },
  { icon: Rocket, text: 'Loves building real-world applications, continuously learning modern tech' }
]

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="max-w-6xl mx-auto px-5 py-20 border-t border-border">
      <div ref={ref} className="reveal">
        <p className="font-mono text-accent text-sm mb-2"># about</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-8">A bit about me</h2>

        <p className="text-muted max-w-2xl leading-relaxed mb-10">
          I'm a BCA student at Chandigarh University with a genuine love for building things on
          the web. Over the last year, I've been shipping full stack projects end-to-end —
          designing the UI, wiring up the backend, and getting them live. I care about clean
          code, real-world usability, and constantly picking up new tools along the way.
        </p>

        <div className="grid sm:grid-cols-3 gap-4">
          {points.map(({ icon: Icon, text }, i) => (
            <div key={i} className="p-5 rounded-lg border border-border bg-surface hover:border-accent transition-colors">
              <Icon size={22} className="text-accent mb-3" />
              <p className="text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
