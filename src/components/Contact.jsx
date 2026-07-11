import { useState } from 'react'
import {  Mail, Github, Linkedin } from 'lucide-react'
import useReveal from '../hooks/useReveal'





export default function Contact() {
  const ref = useReveal()
 

  return (
    <section id="contact" className="max-w-6xl mx-auto px-5 py-20 border-t border-border">
      <div ref={ref} className="reveal grid md:grid-cols-[1fr_1.2fr] gap-12">
        <div>
          <p className="font-mono text-accent text-sm mb-2"># contact</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's build something</h2>
          <p className="text-muted mb-8 leading-relaxed">
            Have a project in mind, or just want to say hi? My inbox is open.
          </p>
          <div className="space-y-3 font-mono text-sm">
            <a href="mailto:codertaukir@gmail.com" className="flex items-center gap-2 text-muted hover:text-accent transition">
              <Mail size={16} /> codertaukir@gmail.com
            </a>
            <a href="https://github.com/codertaukir/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted hover:text-accent transition">
              <Github size={16} /> github.com/codertaukir
            </a>
            <a href="https://www.linkedin.com/in/codertaukir/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted hover:text-accent transition">
              <Linkedin size={16} /> linkedin.com/in/codertaukir
            </a>
          </div>
        </div>

        
      </div>
    </section>
  )
}
