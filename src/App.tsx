"use client"

import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react'
import Image from 'next/image'
import {
  ArrowUpRight, BriefcaseBusiness, Check, Globe, Mail, MessageCircle,
  Plus, Search
} from 'lucide-react'
import { Navbar } from './components/navbar'
import { Footer } from './components/footer'
import { SectionHeading } from './components/section-heading'
import { ContactForm } from './components/contact-form'
import { ServicesOrbit } from './components/services-orbit'
import './App.css'

const tools = ['Google Search Console', 'Google Analytics 4', 'Screaming Frog', 'WordPress', 'Elementor', 'Rank Math', 'Wix', 'Ahrefs', 'Semrush']

const projects = [
  { name: 'Busy Bee Play', industry: 'Entertainment', services: 'Website Design · SEO', description: 'A design and search optimization project focused on presenting a playful brand with clarity and a stronger digital foundation.', accent: 'coral' },
  { name: 'Thorough Talk Therapy', industry: 'Healthcare', services: 'SEO · Local Search', description: 'A local search and SEO project designed to improve discoverability and communicate services professionally.', accent: 'sage' },
  { name: 'Pixel & Prayer', industry: 'Lifestyle & Content', services: 'Content SEO · Pinterest', description: 'Content-focused SEO with Pinterest marketing to support organic discovery across search and social channels.', accent: 'violet' },
  { name: 'Throne of Grace Financial', industry: 'Financial Services', services: 'Local SEO · Digital Marketing', description: 'A digital marketing and local SEO project focused on increasing relevant local visibility and brand credibility.', accent: 'gold' },
]

const processSteps = [
  { number: '01', title: 'Discover', text: 'Understand the business, audience, goals and current website situation.' },
  { number: '02', title: 'Audit', text: 'Review technical health, search intent, content and the competitive landscape.' },
  { number: '03', title: 'Improve', text: 'Prioritize practical changes across SEO, content and website experience.' },
  { number: '04', title: 'Monitor', text: 'Measure progress, report clearly and refine the strategy as opportunities emerge.' },
]

const faqs = [
  { question: 'What SEO services do you provide?', answer: 'I work across technical SEO, on-page optimization, local search, off-page SEO, keyword research, content optimization and AI search visibility.' },
  { question: 'Do you also build websites?', answer: 'Yes. I develop and optimize responsive WordPress and Wix websites with search performance, usability and conversion in mind.' },
  { question: 'Can you help with an existing website?', answer: 'Yes. I can audit the current website, identify priorities and make improvements without rebuilding everything unnecessarily.' },
  { question: 'How do we start a project?', answer: 'Start by sharing your goals, website or business challenge. I will recommend the most relevant next steps.' },
]

function App() {
  const [loading, setLoading] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const loaderTimer = window.setTimeout(() => setLoading(false), 900)
    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(height > 0 ? (window.scrollY / height) * 100 : 0)
    }
    const handlePointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`)
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('pointermove', handlePointer, { passive: true })
    handleScroll()

    return () => {
      window.clearTimeout(loaderTimer)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('pointermove', handlePointer)
      observer.disconnect()
    }
  }, [])

  const handleTilt = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`)
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`)
  }

  const resetTilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <div className="site-shell">
      {loading && (
        <div className="page-loader" aria-hidden="true">
          <div className="loader-mark">AR</div>
          <div className="loader-line"><span></span></div>
        </div>
      )}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true"></div>
      <div className="cursor-glow" aria-hidden="true"></div>
      <Navbar />

      <main>
        <section className="hero-section" id="top">
          <div className="hero-copy reveal">
            <div className="availability"><span></span> Available for Projects</div>
            <div className="hero-kicker">SEO <b>•</b> AEO <b>•</b> GEO <b>•</b> WORDPRESS</div>
            <h1>Helping Businesses Grow Through <em>Smarter SEO</em> &amp; Digital Experiences.</h1>
            <p>I'm Abdul Rahman, an SEO Specialist and WordPress Developer passionate about improving search visibility, optimizing websites and building digital experiences that help businesses grow.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore My Work <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="#contact">Let's Work Together</a>
            </div>
          </div>

          <div className="hero-visual reveal" aria-label="Abdul Rahman professional profile">
            <div className="portrait-frame">
              <div className="portrait-grid"></div>
              <div className="portrait-orb"></div>
              <Image
                className="portrait-photo"
                src="/abdul-rahman.jpg"
                alt="Abdul Rahman"
                width="390"
                height="500"
                sizes="(max-width: 760px) 270px, 390px"
                priority
              />
              <div className="portrait-caption">
                <span>SEO SPECIALIST</span>
                <strong>Abdul Rahman</strong>
              </div>
            </div>
            <div className="floating-card card-a"><Search size={17} /><span>Search Visibility</span></div>
            <div className="floating-card card-b"><Check size={17} /><span>Growth Strategy</span></div>
          </div>
        </section>

        <div className="capability-marquee" aria-label="Core expertise">
          <div className="marquee-track">
            {[...Array(2)].flatMap((_, duplicate) => [
              'SEO Strategy', 'Technical SEO', 'WordPress', 'Local Search', 'AEO & GEO', 'Digital Growth'
            ].map((item) => <span key={`${duplicate}-${item}`}>{item}<i>✦</i></span>))}
          </div>
        </div>

        <section className="section about-section" id="about" data-reveal>
          <div className="section-label"><span>01</span> About Me</div>
          <div className="about-grid">
            <h2>Building a stronger digital presence, one <em>intentional</em> improvement at a time.</h2>
            <div className="about-copy">
              <p>I work across SEO, digital marketing and WordPress development to help businesses connect with the people searching for what they offer. My approach combines technical clarity, useful content and a practical understanding of how websites grow.</p>
              <p>I'm continuously learning and applying new technologies to create better search experiences—balancing performance, relevance and authentic brand communication.</p>
              <div className="about-tags">
                <span>Search Strategy</span><span>Web Development</span><span>Digital Growth</span><span>Continuous Learning</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services" data-reveal>
          <SectionHeading
            number="02"
            eyebrow="Services"
            title="What I can help you with"
            description="Focused solutions that improve visibility, usability and sustainable digital growth."
          />
          <ServicesOrbit />
        </section>

        <section className="section skills-section" data-reveal>
          <SectionHeading number="03" eyebrow="Skills & Tools" title="A practical digital toolkit" compact />
          <div className="tools-grid">
            {tools.map((tool, index) => <div className="tool-card" key={tool} data-reveal style={{ '--reveal-delay': `${index * 45}ms` } as CSSProperties}><span className="tool-dot"></span>{tool}</div>)}
          </div>
        </section>

        <section className="section work-section" id="work" data-reveal>
          <SectionHeading
            number="04"
            eyebrow="Featured Work"
            title="Selected projects"
            description="A selection of website, search and digital marketing work."
          />
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name} onMouseMove={handleTilt} onMouseLeave={resetTilt}>
                <div className={`project-preview ${project.accent}`}>
                  <div className="browser-bar"><span></span><span></span><span></span></div>
                  <div className="preview-layout">
                    <div className="preview-copy"><small>PROJECT 0{index + 1}</small><strong>{project.name}</strong><i></i></div>
                    <div className="preview-visual"><span></span><span></span><span></span></div>
                  </div>
                </div>
                <div className="project-info">
                  <div className="project-meta"><span>{project.industry}</span><span>{project.services}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <a href="#contact" aria-label={`Discuss a project like ${project.name}`}>View Project <ArrowUpRight size={16} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section process-section" data-reveal>
          <SectionHeading
            number="05"
            eyebrow="How I Work"
            title="A clear path from audit to growth"
            description="A practical process built around your goals, not a generic checklist."
          />
          <div className="process-grid">
            {processSteps.map((step) => (
              <article className="process-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience" data-reveal>
          <div className="section-label"><span>06</span> Experience</div>
          <div className="experience-grid">
            <h2>Where I’ve grown my craft.</h2>
            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-date">Current Role <span>·</span> Dates available to add</div>
                <h3>SEO Specialist</h3>
                <p>Kineteck Solutions</p>
                <div className="timeline-tags"><span>SEO Strategy</span><span>Technical Audits</span><span>Optimization</span></div>
              </article>
              <article className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-date">Project Experience <span>·</span> Dates available to add</div>
                <h3>SEO, WordPress &amp; Digital Marketing Projects</h3>
                <p>Independent and practical project work across client websites, local visibility, content optimization and web development.</p>
              </article>
              <article className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-date">Ongoing Learning <span>·</span> Experience</div>
                <h3>Practical Development &amp; Search Learning</h3>
                <p>Building knowledge through hands-on work, experimentation and continuous development in search and digital technology.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section faq-section" data-reveal>
          <div className="faq-heading">
            <div className="section-label"><span>07</span> FAQ</div>
            <h2>Questions, answered clearly.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}<Plus size={18} /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact" data-reveal>
          <div className="contact-grid">
            <div className="contact-copy">
              <div className="section-label"><span>08</span> Contact</div>
              <h2>Have a Project in Mind? <em>Let's Grow Together.</em></h2>
              <p>Tell me about your goals, your website or the challenge you're working on.</p>
              <div className="social-links">
                <a href="#" aria-label="LinkedIn"><BriefcaseBusiness size={18} /></a>
                <a href="#" aria-label="Facebook"><Globe size={18} /></a>
                <a href="#" aria-label="WhatsApp"><MessageCircle size={18} /></a>
                <a href="mailto:" aria-label="Email"><Mail size={18} /></a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App
