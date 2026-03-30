'use client'

import { useEffect, useRef, useState } from 'react'

const WA_NUMBER = '94XXXXXXXXX'

function waLink(msg: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
}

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

function WaIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  )
}

const categories = [
  {
    id: 'budget',
    label: '🚗 Budget Cars',
    desc: 'Perfect for solo travellers and couples',
    color: '#2e7d32',
    vehicles: [
      {
        name: 'Wego R',
        seats: 4, ac: true, luggage: 'Small',
        ideal: 'City rides & short trips',
        image: '/images/vehicles/wego.jpg',
        tag: 'Economy', tagBg: '#2e7d32',
        features: ['Air Conditioned', '4 Seats', 'Fuel Efficient', 'Easy Parking'],
        waMsg: "Hi! I'm interested in hiring the Wego R. Can you give me pricing and availability?",
      },
      {
        name: 'Alto',
        seats: 4, ac: true, luggage: 'Small',
        ideal: 'City rides & day tours',
        image: '/images/vehicles/alto.jpg',
        tag: 'Economy', tagBg: '#2e7d32',
        features: ['Air Conditioned', '4 Seats', 'Budget Friendly', 'Compact'],
        waMsg: "Hi! I'm interested in hiring the Alto. Can you give me pricing and availability?",
      },
      {
        name: 'Toyota Aqua',
        seats: 4, ac: true, luggage: 'Medium',
        ideal: 'Island tours & highways',
        image: '/images/vehicles/aqua.jpg',
        tag: 'Hybrid', tagBg: '#1565c0',
        features: ['Air Conditioned', '4 Seats', 'Hybrid Engine', 'Eco Friendly'],
        waMsg: "Hi! I'm interested in hiring the Toyota Aqua. Can you give me pricing and availability?",
      },
      {
        name: 'Honda Fit',
        seats: 4, ac: true, luggage: 'Medium',
        ideal: 'Day tours & transfers',
        image: '/images/vehicles/honda-fit.jpg',
        tag: 'Popular', tagBg: '#f26419',
        features: ['Air Conditioned', '4 Seats', 'Comfortable', 'Reliable'],
        waMsg: "Hi! I'm interested in hiring the Honda Fit. Can you give me pricing and availability?",
      },
    ],
  },
  {
    id: 'premium',
    label: '⭐ Premium Cars',
    desc: 'Comfort and style for discerning travellers',
    color: '#d4a010',
    vehicles: [
      {
        name: 'Toyota Prius',
        seats: 4, ac: true, luggage: 'Large',
        ideal: 'Long-distance & airport transfers',
        image: '/images/vehicles/prius.jpg',
        tag: 'Premium', tagBg: '#d4a010',
        features: ['Air Conditioned', '4 Seats', 'Hybrid', 'Spacious Boot'],
        waMsg: "Hi! I'm interested in hiring the Toyota Prius. Can you give me pricing and availability?",
      },
      {
        name: 'Honda Vezel',
        seats: 5, ac: true, luggage: 'Large',
        ideal: 'Families & multi-day tours',
        image: '/images/vehicles/vezel.jpg',
        tag: 'Premium SUV', tagBg: '#d4a010',
        features: ['Air Conditioned', '5 Seats', 'SUV Comfort', 'Large Boot'],
        waMsg: "Hi! I'm interested in hiring the Honda Vezel. Can you give me pricing and availability?",
      },
    ],
  },
  {
    id: 'vans',
    label: '🚐 Vans & Shuttles',
    desc: 'Groups of 8 to 14 — all travelling together',
    color: '#1a3d6e',
    vehicles: [
      {
        name: 'Suzuki Every',
        seats: 8, ac: true, luggage: 'Medium',
        ideal: 'Small group tours',
        image: '/images/vehicles/every.jpg',
        tag: 'Mini Van', tagBg: '#1a3d6e',
        features: ['Air Conditioned', '8 Seats', 'Compact Van', 'Group Friendly'],
        waMsg: "Hi! I'm interested in hiring the Suzuki Every. Can you give me pricing and availability?",
      },
      {
        name: 'KDH Flat Roof',
        seats: 14, ac: true, luggage: 'Large',
        ideal: 'Large group island tours',
        image: '/images/vehicles/kdh-flat.jpg',
        tag: 'Large Van', tagBg: '#1a3d6e',
        features: ['Air Conditioned', '14 Seats', 'Island-Wide', 'Luggage Space'],
        waMsg: "Hi! I'm interested in hiring the KDH Flat Roof van. Can you give me pricing and availability?",
      },
      {
        name: 'KDH High Roof',
        seats: 14, ac: true, luggage: 'Extra Large',
        ideal: 'Tall passengers & lots of luggage',
        image: '/images/vehicles/kdh-high.jpg',
        tag: 'High Roof', tagBg: '#1a3d6e',
        features: ['Air Conditioned', '14 Seats', 'Extra Headroom', 'Max Luggage'],
        waMsg: "Hi! I'm interested in hiring the KDH High Roof van. Can you give me pricing and availability?",
      },
    ],
  },
  {
    id: 'large',
    label: '🚌 Large Vehicles',
    desc: 'Big groups — no one gets left behind',
    color: '#7a3b10',
    vehicles: [
      {
        name: 'Toyota Coach Bus',
        seats: 33, ac: true, luggage: 'Extra Large',
        ideal: 'Large tour groups & events',
        image: '/images/vehicles/coach-bus.jpg',
        tag: 'Coach Bus', tagBg: '#7a3b10',
        features: ['Air Conditioned', '33 Seats', 'Reclining Seats', 'Undercarriage Storage'],
        waMsg: "Hi! I'm interested in hiring the Toyota Coach Bus. Can you give me pricing and availability?",
      },
    ],
  },
  {
    id: 'safari',
    label: '🦁 Safari & Adventure',
    desc: 'Built for the wild — open-air thrills',
    color: '#f26419',
    vehicles: [
      {
        name: 'Safari Hilux Jeep',
        seats: 6, ac: false, luggage: 'Small',
        ideal: 'Yala & Udawalawa safaris',
        image: '/images/vehicles/safari-jeep.jpg',
        tag: '🦁 Safari', tagBg: '#f26419',
        features: ['Open Air Jeep', '6 Seats', 'Off-Road 4WD', 'Safari Certified'],
        waMsg: "Hi! I'm interested in the Safari Hilux Jeep for a safari. Can you give me pricing?",
      },
      {
        name: 'Tuk City Tour',
        seats: 3, ac: false, luggage: 'Small',
        ideal: 'City sightseeing & beach towns',
        image: '/images/vehicles/tuk-tuk.jpg',
        tag: '🛺 Fun', tagBg: '#c44d0e',
        features: ['Open Air Tuk', '3 Seats', 'City Sightseeing', 'Unique Experience'],
        waMsg: "Hi! I'm interested in booking a Tuk Tuk City Tour. Can you give me pricing?",
      },
    ],
  },
]

function VehicleCard({ vehicle, accent, index }: {
  vehicle: typeof categories[0]['vehicles'][0]
  accent: string
  index: number
}) {
  const { ref, inView } = useInView()

  return (
    <div
      ref={ref}
      className="rounded-2xl overflow-hidden group transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
      style={{
        background: 'white',
        border: '1px solid rgba(0,0,0,0.07)',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transitionDelay: `${index * 70}ms`,
      }}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden" style={{ background: accent + '15' }}>
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${accent}22, transparent)` }} />
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Tag */}
        <div
          className="absolute top-3 left-3 text-white text-xs font-bold px-2.5 py-1 rounded-full"
          style={{ background: vehicle.tagBg, fontFamily: 'var(--font-open-sans)' }}
        >
          {vehicle.tag}
        </div>

        {/* AC badge */}
        <div
          className="absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full"
          style={{
            background: vehicle.ac ? 'rgba(37,99,235,0.9)' : 'rgba(0,0,0,0.4)',
            color: 'white',
            fontFamily: 'var(--font-open-sans)',
          }}
        >
          {vehicle.ac ? '❄️ A/C' : 'No A/C'}
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3
          className="text-base font-bold mb-0.5"
          style={{ fontFamily: 'var(--font-spinnaker)', color: 'var(--brand-text)' }}
        >
          {vehicle.name}
        </h3>
        <p
          className="text-xs mb-3"
          style={{ fontFamily: 'var(--font-open-sans)', color: 'var(--brand-text-muted)' }}
        >
          {vehicle.ideal}
        </p>

        {/* Seats & luggage */}
        <div className="flex items-center gap-3 mb-4">
          <span
            className="flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: accent, fontFamily: 'var(--font-open-sans)' }}
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
              <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2 14c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {vehicle.seats} seats
          </span>
          <span
            className="flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: 'var(--brand-text-muted)', fontFamily: 'var(--font-open-sans)' }}
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
              <rect x="2" y="5" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 5V4a3 3 0 016 0v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {vehicle.luggage} luggage
          </span>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {vehicle.features.map(f => (
            <span
              key={f}
              className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{
                background: accent + '12',
                color: accent,
                fontFamily: 'var(--font-open-sans)',
              }}
            >
              {f}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={waLink(vehicle.waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full text-white text-xs font-bold py-2.5 rounded-xl transition-all duration-200 hover:opacity-90 hover:shadow-md"
          style={{ background: accent, fontFamily: 'var(--font-open-sans)' }}
        >
          <WaIcon className="h-3.5 w-3.5" />
          Inquire on WhatsApp
        </a>
      </div>
    </div>
  )
}

export default function FleetPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const { ref: heroRef, inView: heroInView } = useInView()

  const totalVehicles = categories.reduce((acc, c) => acc + c.vehicles.length, 0)

  return (
    <main style={{ background: 'var(--brand-gray)' }}>

      {/* ── Hero ── */}
      <section
        className="relative pt-36 pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001f40 0%, #003466 60%, #1a3d6e 100%)' }}
      >
        <div className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'var(--brand-gold)', filter: 'blur(80px)' }} />
        <div className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10"
          style={{ background: 'var(--brand-orange)', filter: 'blur(60px)' }} />

        <div
          ref={heroRef}
          className="max-w-4xl mx-auto px-6 text-center transition-all duration-700"
          style={{ opacity: heroInView ? 1 : 0, transform: heroInView ? 'translateY(0)' : 'translateY(28px)' }}
        >
          <span
            className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(249,194,46,0.15)', color: 'var(--brand-gold)', fontFamily: 'var(--font-open-sans)' }}
          >
            🚗 Our Fleet
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold text-white leading-tight mb-5"
            style={{ fontFamily: 'var(--font-spinnaker)' }}
          >
            {totalVehicles}+ Vehicles for{' '}
            <span style={{ color: 'var(--brand-gold)' }}>Every Journey</span>
          </h1>
          <p
            className="text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-open-sans)' }}
          >
            Tuk-tuks to coach buses — solo travellers to groups of 33. We have the
            perfect vehicle for your group size, budget, and adventure.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { number: '15+', label: 'Vehicle Types' },
              { number: '9,000+', label: 'Trusted Drivers' },
              { number: '100%', label: 'Air Conditioned*' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-spinnaker)', color: 'var(--brand-gold)' }}
                >
                  {s.number}
                </div>
                <div
                  className="text-xs mt-0.5"
                  style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-open-sans)' }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Category Filter ── */}
      <div
        className="sticky top-20 z-30 py-4 px-6"
        style={{ background: 'var(--brand-gray)', borderBottom: '1px solid rgba(0,0,0,0.07)' }}
      >
        <div className="max-w-6xl mx-auto flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          <button
            onClick={() => setActiveCategory('all')}
            className="flex-shrink-0 text-xs font-bold px-4 py-2 rounded-full transition-all duration-200"
            style={activeCategory === 'all'
              ? { background: 'var(--brand-navy)', color: 'white', fontFamily: 'var(--font-open-sans)' }
              : { background: 'white', color: 'var(--brand-text-muted)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'var(--font-open-sans)' }
            }
          >
            All Vehicles
          </button>
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className="flex-shrink-0 text-xs font-bold px-4 py-2 rounded-full transition-all duration-200"
              style={activeCategory === c.id
                ? { background: c.color, color: 'white', fontFamily: 'var(--font-open-sans)' }
                : { background: 'white', color: 'var(--brand-text-muted)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'var(--font-open-sans)' }
              }
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Vehicle Sections ── */}
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col gap-16">
        {categories
          .filter(c => activeCategory === 'all' || activeCategory === c.id)
          .map(category => (
            <section key={category.id} id={category.id}>
              {/* Category header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
                <div>
                  <h2
                    className="text-2xl md:text-3xl font-bold mb-1"
                    style={{ fontFamily: 'var(--font-spinnaker)', color: 'var(--brand-text)' }}
                  >
                    {category.label}
                  </h2>
                  <p
                    className="text-sm"
                    style={{ fontFamily: 'var(--font-open-sans)', color: 'var(--brand-text-muted)' }}
                  >
                    {category.desc}
                  </p>
                </div>
                <div
                  className="text-xs font-bold px-3 py-1.5 rounded-full flex-shrink-0"
                  style={{
                    background: category.color + '15',
                    color: category.color,
                    fontFamily: 'var(--font-open-sans)',
                  }}
                >
                  {category.vehicles.length} vehicle{category.vehicles.length > 1 ? 's' : ''}
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {category.vehicles.map((v, i) => (
                  <VehicleCard key={v.name} vehicle={v} accent={category.color} index={i} />
                ))}
              </div>
            </section>
          ))}
      </div>

      {/* ── Bottom CTA ── */}
      <section className="py-16 px-6">
        <div
          className="max-w-3xl mx-auto rounded-3xl p-10 text-center"
          style={{ background: 'linear-gradient(135deg, #001f40, #003466)' }}
        >
          <div className="text-4xl mb-4">🚗</div>
          <h2
            className="text-2xl md:text-3xl font-bold text-white mb-3"
            style={{ fontFamily: 'var(--font-spinnaker)' }}
          >
            Not sure which vehicle to pick?
          </h2>
          <p
            className="text-sm mb-8 max-w-md mx-auto"
            style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'var(--font-open-sans)' }}
          >
            Tell us your group size, luggage, and destinations — we'll recommend
            the perfect vehicle and give you the best price.
          </p>

          <a
            href={waLink("Hi! I need help choosing the right vehicle for my Sri Lanka trip. Can you help?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 font-bold text-sm px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-xl"
            style={{ background: 'var(--brand-gold)', color: '#001f40', fontFamily: 'var(--font-open-sans)' }}
          >
            <WaIcon className="h-5 w-5" />
            Ask Us on WhatsApp
          </a>
          <p
            className="text-xs mt-4"
            style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-open-sans)' }}
          >
            * Safari jeep & tuk-tuk are open-air vehicles
          </p>
        </div>
      </section>

    </main >
  )
}