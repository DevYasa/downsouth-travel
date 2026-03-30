'use client'

import { useEffect, useRef, useState } from 'react'

const reasons = [
  {
    icon: '🌍',
    title: 'Island-Wide Coverage',
    desc: 'From Colombo to Jaffna, Ella to Arugam Bay — our 9,000+ drivers cover every corner of Sri Lanka.',
    color: '#2e7d32',
    bg: '#f0faf0',
  },
  {
    icon: '💬',
    title: 'WhatsApp-First Booking',
    desc: 'No forms, no apps, no confusion. Chat directly with us and get your tour confirmed in minutes.',
    color: '#1a3d6e',
    bg: '#eef3fb',
  },
  {
    icon: '🚗',
    title: '15+ Vehicle Options',
    desc: 'Tuk-tuks, sedans, vans, safari jeeps, and coaches — the perfect vehicle for every trip and group size.',
    color: '#d4a010',
    bg: '#fffbea',
  },
  {
    icon: '🛡️',
    title: 'Trusted & Verified Drivers',
    desc: 'Every driver in our network is vetted, licensed, and experienced with international tourists.',
    color: '#f26419',
    bg: '#fff4ee',
  },
  {
    icon: '💰',
    title: 'Zero Hidden Fees',
    desc: 'The price we agree on WhatsApp is exactly what you pay. Direct HNB bank transfer — no platform charges.',
    color: '#7a3b10',
    bg: '#fdf5f0',
  },
  {
    icon: '🗺️',
    title: 'Custom Itineraries',
    desc: 'Want a unique route? We build bespoke tours around your dates, budget, and interests.',
    color: '#2255a0',
    bg: '#eef3fb',
  },
]

const stats = [
  { number: '9,000+', label: 'Trusted Drivers', sub: 'Island-wide network' },
  { number: '15+', label: 'Vehicle Types', sub: 'Tuk-tuks to coaches' },
  { number: '500+', label: 'Happy Tourists', sub: 'From 40+ countries' },
  { number: '5.0★', label: 'Google Rating', sub: 'Consistently rated' },
]

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, inView }
}

export default function WhyChooseUs() {
  const { ref: statsRef, inView: statsInView } = useInView()
  const { ref: cardsRef, inView: cardsInView } = useInView()

  return (
    <section className="py-24" style={{ background: 'var(--brand-gray)' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* ── Section Header ── */}
        <div className="text-center mb-16">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-4"
            style={{
              background: 'rgba(242,100,25,0.1)',
              color: 'var(--brand-orange)',
              fontFamily: 'var(--font-open-sans)',
            }}
          >
            Why Travellers Choose Us
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              fontFamily: 'var(--font-spinnaker)',
              color: 'var(--brand-navy-dark)',
            }}
          >
            Sri Lanka, Done Right
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{
              fontFamily: 'var(--font-open-sans)',
              color: 'var(--brand-text-muted)',
            }}
          >
            We're not an agency. We're a local operator with 9,000+ real drivers,
            handling every booking personally — so you get a genuine Sri Lanka
            experience, not a packaged one.
          </p>
        </div>

        {/* ── Stats Bar ── */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl transition-all duration-700"
              style={{
                background: 'white',
                border: '1px solid rgba(0,0,0,0.06)',
                boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
                opacity: statsInView ? 1 : 0,
                transform: statsInView ? 'translateY(0)' : 'translateY(24px)',
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <div
                className="text-3xl md:text-4xl font-bold mb-1"
                style={{
                  fontFamily: 'var(--font-spinnaker)',
                  color: 'var(--brand-green)',
                }}
              >
                {stat.number}
              </div>
              <div
                className="text-sm font-bold mb-0.5"
                style={{
                  fontFamily: 'var(--font-open-sans)',
                  color: 'var(--brand-text)',
                }}
              >
                {stat.label}
              </div>
              <div
                className="text-xs"
                style={{
                  fontFamily: 'var(--font-open-sans)',
                  color: 'var(--brand-text-muted)',
                }}
              >
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* ── Reason Cards ── */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className="group p-6 rounded-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
              style={{
                background: 'white',
                border: '1px solid rgba(0,0,0,0.06)',
                boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
                opacity: cardsInView ? 1 : 0,
                transform: cardsInView ? 'translateY(0)' : 'translateY(32px)',
                transitionDelay: `${i * 80}ms`,
                transitionDuration: '600ms',
              }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: reason.bg }}
              >
                {reason.icon}
              </div>

              {/* Top accent line */}
              <div
                className="w-10 h-1 rounded-full mb-4"
                style={{ background: reason.color }}
              />

              <h3
                className="text-xl font-bold mb-2"
                style={{
                  fontFamily: 'var(--font-spinnaker)',
                  color: 'var(--brand-text)',
                }}
              >
                {reason.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{
                  fontFamily: 'var(--font-open-sans)',
                  color: 'var(--brand-text-muted)',
                }}
              >
                {reason.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <div
          className="mt-16 rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
          style={{
            background: 'linear-gradient(135deg, #003466 0%, #1a3d6e 100%)',
          }}
        >
          <div>
            <h3
              className="text-2xl md:text-3xl font-bold text-white mb-2"
              style={{ fontFamily: 'var(--font-spinnaker)' }}
            >
              Ready to explore Sri Lanka?
            </h3>
            <p
              className="text-base"
              style={{
                fontFamily: 'var(--font-open-sans)',
                color: 'rgba(255,255,255,0.7)',
              }}
            >
              Message us on WhatsApp — we'll plan everything for you.
            </p>
          </div>
          <a
            href="https://wa.me/94XXXXXXXXX?text=Hi!%20I'd%20like%20to%20plan%20a%20trip%20to%20Sri%20Lanka."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2.5 font-bold text-sm px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{
              background: 'var(--brand-gold)',
              color: 'var(--brand-navy-dark)',
              fontFamily: 'var(--font-open-sans)',
              boxShadow: '0 4px 24px rgba(249,194,46,0.35)',
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Book on WhatsApp
          </a>
        </div>

      </div>
    </section>
  )
}