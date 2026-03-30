'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const vehicles = [
  {
    id: 'wego-r',
    name: 'Wego R',
    category: 'Budget Car',
    seats: 4,
    ac: true,
    luggage: 'Small',
    image: '/images/vehicles/wego.jpg',
    tag: 'Economy',
    tagColor: 'var(--brand-green)',
    waMsg: "Hi! I'm interested in hiring the Wego R.",
  },
  {
    id: 'alto',
    name: 'Alto',
    category: 'Budget Car',
    seats: 4,
    ac: true,
    luggage: 'Small',
    image: '/images/vehicles/alto.jpg',
    tag: 'Economy',
    tagColor: 'var(--brand-green)',
    waMsg: "Hi! I'm interested in hiring the Alto.",
  },
  {
    id: 'aqua',
    name: 'Toyota Aqua',
    category: 'Hybrid Car',
    seats: 4,
    ac: true,
    luggage: 'Medium',
    image: '/images/vehicles/aqua.jpg',
    tag: 'Hybrid',
    tagColor: 'var(--brand-navy)',
    waMsg: "Hi! I'm interested in hiring the Toyota Aqua.",
  },
  {
    id: 'honda-fit',
    name: 'Honda Fit',
    category: 'Budget Car',
    seats: 4,
    ac: true,
    luggage: 'Medium',
    image: '/images/vehicles/honda-fit.jpg',
    tag: 'Popular',
    tagColor: 'var(--brand-orange)',
    waMsg: "Hi! I'm interested in hiring the Honda Fit.",
  },
  {
    id: 'prius',
    name: 'Toyota Prius',
    category: 'Premium Car',
    seats: 4,
    ac: true,
    luggage: 'Large',
    image: '/images/vehicles/prius.jpg',
    tag: 'Premium',
    tagColor: 'var(--brand-gold-dark)',
    waMsg: "Hi! I'm interested in hiring the Toyota Prius.",
  },
  {
    id: 'vezel',
    name: 'Honda Vezel',
    category: 'Premium SUV',
    seats: 5,
    ac: true,
    luggage: 'Large',
    image: '/images/vehicles/vezel.jpg',
    tag: 'Premium',
    tagColor: 'var(--brand-gold-dark)',
    waMsg: "Hi! I'm interested in hiring the Honda Vezel.",
  },
  {
    id: 'every-mini-van',
    name: 'Suzuki Every',
    category: 'Mini Van',
    seats: 8,
    ac: true,
    luggage: 'Medium',
    image: '/images/vehicles/every.jpg',
    tag: 'Groups',
    tagColor: 'var(--brand-navy-light)',
    waMsg: "Hi! I'm interested in hiring the Suzuki Every Mini Van.",
  },
  {
    id: 'kdh-flat',
    name: 'KDH Flat Roof',
    category: 'Van',
    seats: 14,
    ac: true,
    luggage: 'Large',
    image: '/images/vehicles/kdh-flat.jpg',
    tag: 'Groups',
    tagColor: 'var(--brand-navy-light)',
    waMsg: "Hi! I'm interested in hiring the KDH Flat Roof van.",
  },
  {
    id: 'kdh-high',
    name: 'KDH High Roof',
    category: 'Van',
    seats: 14,
    ac: true,
    luggage: 'Extra Large',
    image: '/images/vehicles/kdh-high.jpg',
    tag: 'Groups',
    tagColor: 'var(--brand-navy-light)',
    waMsg: "Hi! I'm interested in hiring the KDH High Roof van.",
  },
  {
    id: 'coach-bus',
    name: 'Toyota Coach Bus',
    category: 'Large Vehicle',
    seats: 33,
    ac: true,
    luggage: 'Extra Large',
    image: '/images/vehicles/coach-bus.jpg',
    tag: 'Large Group',
    tagColor: 'var(--brand-brown)',
    waMsg: "Hi! I'm interested in hiring the Toyota Coach Bus.",
  },
  {
    id: 'safari-jeep',
    name: 'Safari Hilux Jeep',
    category: 'Safari',
    seats: 6,
    ac: false,
    luggage: 'Small',
    image: '/images/vehicles/safari-jeep.jpg',
    tag: '🦁 Safari',
    tagColor: 'var(--brand-orange)',
    waMsg: "Hi! I'm interested in the Safari Hilux Jeep for a safari.",
  },
  {
    id: 'tuk-tuk',
    name: 'Tuk City Tour',
    category: 'Adventure',
    seats: 3,
    ac: false,
    luggage: 'Small',
    image: '/images/vehicles/tuk-tuk.jpg',
    tag: '🛺 Fun',
    tagColor: 'var(--brand-orange-dark)',
    waMsg: "Hi! I'm interested in booking a Tuk Tuk City Tour.",
  },
]

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

export default function FleetPreview() {
  const { ref: headerRef, inView: headerInView } = useInView()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 10)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
  }

  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({
      left: dir === 'left' ? -300 : 300,
      behavior: 'smooth',
    })
  }

  return (
    <section
      className="py-24 overflow-hidden"
      style={{ background: 'var(--brand-navy-dark)' }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 transition-all duration-700"
          style={{
            opacity: headerInView ? 1 : 0,
            transform: headerInView ? 'translateY(0)' : 'translateY(24px)',
          }}
        >
          <div>
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-4"
              style={{
                background: 'rgba(249,194,46,0.15)',
                color: 'var(--brand-gold)',
                fontFamily: 'var(--font-open-sans)',
              }}
            >
              Our Fleet
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-2"
              style={{ fontFamily: 'var(--font-spinnaker)' }}
            >
              15+ Vehicles for{' '}
              <span style={{ color: 'var(--brand-gold)' }}>Every Journey</span>
            </h2>
            <p
              className="text-base"
              style={{
                fontFamily: 'var(--font-open-sans)',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              Tuk-tuks to coach buses — we have the perfect ride for your group and budget.
            </p>
          </div>

          {/* Scroll controls + View All */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{
                background: canScrollLeft ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: canScrollLeft ? 'white' : 'rgba(255,255,255,0.2)',
              }}
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{
                background: canScrollRight ? 'rgba(249,194,46,0.2)' : 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(249,194,46,0.3)',
                color: canScrollRight ? 'var(--brand-gold)' : 'rgba(255,255,255,0.2)',
              }}
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            <Link
              href="/fleet"
              className="hidden md:flex items-center gap-1.5 text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
              style={{
                background: 'var(--brand-orange)',
                color: 'white',
                fontFamily: 'var(--font-open-sans)',
              }}
            >
              View All
              <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>

        {/* ── Horizontal Scroll Strip ── */}
        <div
          ref={scrollRef}
          onScroll={updateScroll}
          className="flex gap-5 overflow-x-auto pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {vehicles.map((v, i) => (
            <div
              key={v.id}
              className="flex-shrink-0 w-60 rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {/* Vehicle Image */}
              <div
                className="relative h-40 overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.04)' }}
              >
                <img
                  src={v.image}
                  alt={v.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                {/* Tag */}
                <div
                  className="absolute top-3 left-3 text-white text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{
                    background: v.tagColor,
                    fontFamily: 'var(--font-open-sans)',
                  }}
                >
                  {v.tag}
                </div>

                {/* AC badge */}
                <div
                  className="absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full"
                  style={{
                    background: v.ac ? 'rgba(30,136,229,0.85)' : 'rgba(0,0,0,0.5)',
                    color: 'white',
                    fontFamily: 'var(--font-open-sans)',
                  }}
                >
                  {v.ac ? '❄️ A/C' : 'No A/C'}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4">
                <p
                  className="text-xs font-medium mb-0.5"
                  style={{
                    fontFamily: 'var(--font-open-sans)',
                    color: 'rgba(255,255,255,0.45)',
                  }}
                >
                  {v.category}
                </p>
                <h3
                  className="text-base font-bold text-white mb-3"
                  style={{ fontFamily: 'var(--font-spinnaker)' }}
                >
                  {v.name}
                </h3>

                {/* Seats & Luggage */}
                <div className="flex items-center gap-4 mb-4">
                  <span
                    className="flex items-center gap-1.5 text-xs font-medium"
                    style={{
                      fontFamily: 'var(--font-open-sans)',
                      color: 'rgba(255,255,255,0.6)',
                    }}
                  >
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                      <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M2 14c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                    {v.seats} seats
                  </span>
                  <span
                    className="flex items-center gap-1.5 text-xs font-medium"
                    style={{
                      fontFamily: 'var(--font-open-sans)',
                      color: 'rgba(255,255,255,0.6)',
                    }}
                  >
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                      <rect x="2" y="5" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M5 5V4a3 3 0 016 0v1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                    {v.luggage}
                  </span>
                </div>

                {/* Inquire Button */}
                <a
                  href={`https://wa.me/94XXXXXXXXX?text=${encodeURIComponent(v.waMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 w-full text-xs font-bold py-2.5 rounded-xl transition-all duration-200 hover:opacity-90"
                  style={{
                    background: 'rgba(249,194,46,0.15)',
                    color: 'var(--brand-gold)',
                    border: '1px solid rgba(249,194,46,0.25)',
                    fontFamily: 'var(--font-open-sans)',
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                  </svg>
                  Inquire on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/fleet"
            className="inline-flex items-center gap-2 text-sm font-bold px-6 py-3 rounded-full"
            style={{
              background: 'var(--brand-orange)',
              color: 'white',
              fontFamily: 'var(--font-open-sans)',
            }}
          >
            View All Vehicles
          </Link>
        </div>

      </div>
    </section>
  )
}