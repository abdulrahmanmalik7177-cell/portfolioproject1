"use client"

import { useState } from 'react'
import {
  Code2,
  Gauge,
  Globe2,
  Search,
  Sparkles,
  X,
  Zap,
} from 'lucide-react'

const orbitServices = [
  {
    title: 'SEO',
    description: 'Technical, on-page and local SEO strategies that improve relevance, visibility and sustainable organic growth.',
    impact: 'High',
    chips: ['SEO Strategy', 'Organic Growth'],
    icon: Search,
  },
  {
    title: 'WordPress',
    description: 'Responsive, accessible WordPress websites built for clear presentation, easy management and search performance.',
    impact: 'High',
    chips: ['WordPress', 'Development'],
    icon: Globe2,
  },
  {
    title: 'AEO',
    description: 'Answer-focused content and structured information designed to improve visibility in direct answer experiences.',
    impact: 'Growing',
    chips: ['AEO', 'Answer Content'],
    icon: Sparkles,
  },
  {
    title: 'GEO',
    description: 'Generative search optimization that makes important expertise clear, trustworthy and discoverable across AI-led searches.',
    impact: 'Growing',
    chips: ['GEO', 'AI Visibility'],
    icon: Zap,
  },
  {
    title: 'AI Visibility',
    description: 'Content structure and authority signals that help your brand remain understandable and visible across modern search platforms.',
    impact: 'High',
    chips: ['AI Search', 'Content'],
    icon: Gauge,
  },
  {
    title: 'Frontend Development',
    description: 'Fast, polished and responsive frontend experiences that combine clean UI, usability and strong technical foundations.',
    impact: 'High',
    chips: ['Frontend', 'Performance'],
    icon: Code2,
  },
]

export function ServicesOrbit() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [cardOpen, setCardOpen] = useState(true)
  const activeService = orbitServices[activeIndex]

  return (
    <div className="services-orbit" id="servicesOrbit">
      <div className="services-ring services-ring-one" aria-hidden="true" />
      <div className="services-ring services-ring-two" aria-hidden="true" />
      <div className="services-ring services-ring-three" aria-hidden="true" />

      <div className="services-hub" aria-hidden="true">
        <div className="services-hub-title">My Services</div>
        <div className="services-hub-sub">Explore what I do</div>
      </div>

      {cardOpen && (
        <div className="services-card" role="region" aria-live="polite" aria-label={`${activeService.title} service details`}>
          <button
            className="services-close"
            type="button"
            aria-label="Close service details"
            onClick={() => setCardOpen(false)}
          >
            <X size={15} />
          </button>
          <span className="services-badge">My Expertise</span>
          <h3>{activeService.title}</h3>
          <p>{activeService.description}</p>
          <div className="services-metric">
            <div className="services-metric-head">
              <span>Business Impact</span>
              <span>{activeService.impact}</span>
            </div>
            <div className="services-bar"><i /></div>
          </div>
          <div className="services-connect">Works With</div>
          <div className="services-chips">
            {activeService.chips.map((chip) => <span key={chip}>{chip}</span>)}
          </div>
        </div>
      )}

      <div className="services-orbit-spin">
        {orbitServices.map((service, index) => {
          const Icon = service.icon
          return (
            <button
              className={activeIndex === index ? 'services-node active' : 'services-node'}
              type="button"
              data-index={index}
              key={service.title}
              aria-label={`View ${service.title} service`}
              aria-pressed={activeIndex === index}
              onClick={() => {
                setActiveIndex(index)
                setCardOpen(true)
              }}
            >
              <span className="services-node-inner">
                <span className="services-icon"><Icon size={20} strokeWidth={1.8} /></span>
                <span className="services-name">{service.title}</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
