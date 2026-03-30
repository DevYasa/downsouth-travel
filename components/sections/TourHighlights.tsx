'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const tours = [
  {
    id: 'yala-safari',
    href: '/tours/yala-safari',
    label: 'Most Popular',
    labelColor: 'var(--brand-orange)',
    title: 'Yala Safari',
    subtitle: 'Wildlife at its wildest',
    desc: "Spot leopards, elephants, crocodiles and exotic birds in Sri Lanka's most famous national park. A sunrise jeep safari you'll never forget.",
    image: '/images/tours/yala.jpg',
    duration: '1 Day',
    groupSize: '1–8 pax',
    price: 'From $45',
    highlights: ['Leopard sightings', 'Safari jeep included', 'Sunrise entry', 'Expert guide'],
    accent: 'var(--brand-orange)',
    waMessage: "Hi! I'm interested in the Yala Safari tour. Can you give me more details?",
  },
  {
    id: 'udawalawe-safari',
    href: '/tours/udawalawe-safari',
    label: 'Family Favourite',
    labelColor: 'var(--brand-green)',
    title: 'Udawalawe Safari',
    subtitle: 'Elephant paradise',
    desc: 'Home to over 250 wild elephants. Watch entire herds roam free in their natural habitat — magical for all ages.',
    image: '/images/tours/udawalawe.jpg',
    duration: '1 Day',
    groupSize: '1–10 pax',
    price: 'From $40',
    highlights: ['250+ wild elephants', 'Open jeep safari', 'Elephant Transit Home', 'All-inclusive'],
    accent: 'var(--brand-green)',
    waMessage: "Hi! I'm interested in the Udawalawe Safari. Can you send me details?",
  },
  {
    id: 'day-tours',
    href: '/tours',
    label: 'Most Flexible',
    labelColor: 'var(--brand-gold-dark)',
    title: 'Island Day Tours',
    subtitle: 'Go anywhere, your way',
    desc: "Sigiriya Rock, Galle Fort, Nine Arches Bridge, whale watching in Mirissa — pick a destination and we'll handle everything.",
    image: '/images/tours/day-tour.jpg',
    duration: 'Custom',
    groupSize: 'Any size',
    price: 'From $30',
    highlights: ['50+ destinations', 'Custom routes', 'Private driver', 'Flexible schedule'],
    accent: 'var(--brand-gold-dark)',
    waMessage: "Hi! I'd like to plan a custom day tour in Sri Lanka. Can you help?",
  },
  {
    id: 'multi-day',
    href: '/tours',
    label: 'Best Value',
    labelColor: 'var(--brand-navy)',
    title: 'Multi-Day Packages',
    subtitle: 'See it all, stress-free',
    desc: 'From 3-day coastal escapes to 10-day full island circuits — transport, accommodation and itinerary all handled.',
    image: '/images/tours/multi-day.jpg',
    duration: '3–14 Days',
    groupSize: '1–20 pax',
    price: 'From $120',
    highlights: ['Accommodation arranged', 'Full itinerary', 'Dedicated driver', 'Island-wide'],
    accent: 'var(--brand-navy)',
    waMessage: "Hi! I'm interested in a multi-day Sri Lanka package. Can you send me options?",
  },
  {
    id: 'airport-transfer',
    href: '/contact',
    label: 'Most Convenient',
    labelColor: '#7a3b10',
    title: 'Airport Transfers',
    subtitle: 'Stress-free arrivals',
    desc: 'Land in Sri Lanka and find your driver waiting. Comfortable, punctual airport pickups and drop-offs island-wide — any time, any flight.',
    image: '/images/tours/airport.jpg',
    duration: 'Any time',
    groupSize: '1–14 pax',
    price: 'From $20',
    highlights: ['Meet & greet service', 'Flight tracking', 'All vehicle sizes', 'Island-wide'],
    accent: '#7a3b10',
    waMessage: "Hi! I need an airport transfer in Sri Lanka. Can you help me arrange this?",
  },
  {
    id: 'whale-watching',
    href: '/tours',
    label: 'Seasonal Special',
    labelColor: '#1a3d6e',
    title: 'Whale Watching',
    subtitle: 'Giants of the ocean',
    desc: 'Mirissa is one of the best whale watching spots on the planet. Join a sunrise boat tour and witness blue whales and dolphins in the wild.',
    image: '/images/tours/whale.jpg',
    duration: 'Half Day',
    groupSize: '1–20 pax',
    price: 'From $35',
    highlights: ['Blue whale sightings', 'Sunrise departure', 'Dolphin spotting', 'Expert crew'],
    accent: '#1a3d6e',
    waMessage: "Hi! I'm interested in the Whale Watching tour in Mirissa. Can you give me details?",
  },
]

function CheckIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 flex-shrink-0">
      <circle cx="8" cy="8" r="7" fill={color} opacity="0.15" />
      <path d="M5 8l2 2 4-4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function useInView(threshold = 0.1) {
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

export default function TourHighlights() {
  const { ref: headerRef, inView: headerInView } = useInView()
  const { ref: gridRef, inView: gridInView } = useInView()

  return (
    <section
      className="py-24 overflow-hidden"
      style={{ background: 'white' }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className="text-center mb-16 transition-all duration-700"
          style={{
            opacity: headerInView ? 1 : 0,
            transform: headerInView ? 'translateY(0)' : 'translateY(24px)',
          }}
        >
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-4"
            style={{
              background: 'rgba(26,61,110,0.08)',
              color: 'var(--brand-navy)',
              fontFamily: 'var(--font-open-sans)',
            }}
          >
            Our Tours
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              fontFamily: 'var(--font-spinnaker)',
              color: 'var(--brand-text)',
            }}
          >
            Every Adventure,{' '}
            <span style={{ color: 'var(--brand-orange)' }}>One Message Away</span>
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{
              fontFamily: 'var(--font-open-sans)',
              color: 'var(--brand-text-muted)',
            }}
          >
            Safari thrills, cultural wonders, coastal escapes — choose your tour
            and we'll handle everything via WhatsApp.
          </p>
        </div>

        {/* ── Tour Cards Grid ── */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {tours.map((tour, i) => (
            <div
              key={tour.id}
              className="group rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              style={{
                background: 'white',
                border: '1px solid rgba(0,0,0,0.07)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
                opacity: gridInView ? 1 : 0,
                transform: gridInView ? 'translateY(0)' : 'translateY(40px)',
                transitionDelay: `${i * 100}ms`,
                transitionDuration: '600ms',
              }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${tour.accent}33, #001f4088)`,
                  }}
                />
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Label badge */}
                <div
                  className="absolute top-4 left-4 text-white text-xs font-bold px-3 py-1.5 rounded-full"
                  style={{
                    background: tour.accent,
                    fontFamily: 'var(--font-open-sans)',
                  }}
                >
                  {tour.label}
                </div>

                {/* Price badge */}
                <div
                  className="absolute top-4 right-4 text-xs font-bold px-3 py-1.5 rounded-full"
                  style={{
                    background: 'var(--brand-gold)',
                    color: 'var(--brand-navy-dark)',
                    fontFamily: 'var(--font-open-sans)',
                  }}
                >
                  {tour.price}
                </div>

                {/* Title on image */}
                <div className="absolute bottom-4 left-5">
                  <p
                    className="text-white/70 text-sm mb-0.5"
                    style={{ fontFamily: 'var(--font-open-sans)' }}
                  >
                    {tour.subtitle}
                  </p>
                  <h3
                    className="text-2xl font-bold text-white"
                    style={{ fontFamily: 'var(--font-spinnaker)' }}
                  >
                    {tour.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{
                    fontFamily: 'var(--font-open-sans)',
                    color: 'var(--brand-text-muted)',
                  }}
                >
                  {tour.desc}
                </p>

                {/* Meta row */}
                <div
                  className="flex items-center gap-5 mb-5 text-xs font-semibold"
                  style={{
                    fontFamily: 'var(--font-open-sans)',
                    color: 'var(--brand-text-muted)',
                  }}
                >
                  <span className="flex items-center gap-1.5">
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    {tour.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                      <circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M1 14c0-3 2.24-5 5-5s5 2 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    {tour.groupSize}
                  </span>
                </div>

                {/* Highlights */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {tour.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2">
                      <CheckIcon color={tour.accent} />
                      <span
                        className="text-xs font-medium"
                        style={{
                          fontFamily: 'var(--font-open-sans)',
                          color: 'var(--brand-text)',
                        }}
                      >
                        {h}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="h-px mb-5" style={{ background: 'rgba(0,0,0,0.06)' }} />

                {/* Action buttons */}
                <div className="flex items-center gap-3">
                  <a
                    href={`https://wa.me/94XXXXXXXXX?text=${encodeURIComponent(tour.waMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 text-white text-sm font-bold py-3 rounded-xl transition-all duration-200 hover:opacity-90 hover:shadow-lg"
                    style={{
                      background: tour.accent,
                      fontFamily: 'var(--font-open-sans)',
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                    </svg>
                    Book Now
                  </a>
                  <Link
                    href={tour.href}
                    className="flex items-center justify-center gap-1 text-sm font-semibold px-4 py-3 rounded-xl border transition-all duration-200 hover:bg-gray-50"
                    style={{
                      borderColor: 'rgba(0,0,0,0.1)',
                      color: 'var(--brand-text-muted)',
                      fontFamily: 'var(--font-open-sans)',
                    }}
                  >
                    Details
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── View All CTA ── */}
        <div className="text-center mt-12">
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 font-bold text-sm px-8 py-4 rounded-full border-2 transition-all duration-200 hover:shadow-lg"
            style={{
              borderColor: 'var(--brand-navy)',
              color: 'var(--brand-navy)',
              fontFamily: 'var(--font-open-sans)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = 'var(--brand-navy)'
                ; (e.currentTarget as HTMLElement).style.color = 'white'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = 'transparent'
                ; (e.currentTarget as HTMLElement).style.color = 'var(--brand-navy)'
            }}
          >
            View All Tours
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  )
}