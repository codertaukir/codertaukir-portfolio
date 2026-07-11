import useReveal from '../hooks/useReveal'

const groups = [
  {
    title: 'Languages',
    items: [
      { name: 'HTML' }, { name: 'CSS' }, { name: 'JavaScript' },
      { name: 'TypeScript', learning: true }, { name: 'Rust', learning: true }
    ]
  },
  {
    title: 'Frontend',
    items: [{ name: 'React' }, { name: 'Tailwind CSS' }, { name: 'Redux Toolkit' }, { name: 'Next.js' }]
  },
  {
    title: 'Backend',
    items: [{ name: 'Node.js' }, { name: 'Express.js' }, { name: 'REST API' }, { name: 'JWT Auth' }, { name: 'Socket.io' }]
  },
  {
    title: 'Database',
    items: [{ name: 'MongoDB' }]
  }
]

export default function Skills() {
  const ref = useReveal()

  return (
    <section id="skills" className="max-w-6xl mx-auto px-5 py-20 border-t border-border">
      <div ref={ref} className="reveal">
        <p className="font-mono text-accent text-sm mb-2"># skills</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-10">What I work with</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-sm text-muted mb-3">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className="px-3 py-1.5 text-xs rounded-full border border-border bg-surface hover:border-accent hover:-translate-y-0.5 transition-all cursor-default flex items-center gap-1.5"
                  >
                    {item.name}
                    {item.learning && (
                      <span className="text-learn text-[10px] font-mono">• learning</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
