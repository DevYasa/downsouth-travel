'use client'

import { useEffect, useRef, useState } from 'react'

const WA_NUMBER = '966594830492'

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

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 16 16" className="w-4 h-4" fill={i < count ? '#f9c22e' : '#e5e7eb'}>
          <path d="M8 1l1.854 3.756L14 5.562l-3 2.924.708 4.131L8 10.5l-3.708 2.117L5 8.486 2 5.562l4.146-.806L8 1z" />
        </svg>
      ))}
    </div>
  )
}

// ── REVIEW DATA ──
const reviews = [
  {
    name: 'Emma Richardson',
    country: 'United Kingdom 🇬🇧',
    avatar: 'ER',
    avatarBg: '#1a3d6e',
    stars: 5,
    tour: 'Yala Safari',
    tourColor: '#f26419',
    date: 'March 2025',
    review: "Absolutely incredible experience! Our driver was punctual, knowledgeable, and genuinely passionate about wildlife. We spotted 3 leopards, a sloth bear, and countless elephants in one morning. Booking via WhatsApp was so easy — they replied instantly and sorted everything within minutes. Highly recommend Down South!",
  },
  {
    name: 'Lars Andersen',
    country: 'Denmark 🇩🇰',
    avatar: 'LA',
    avatarBg: '#2e7d32',
    stars: 5,
    tour: 'Multi-Day Package',
    tourColor: '#1a3d6e',
    date: 'February 2025',
    review: "We did a 7-day island circuit with Down South — Sigiriya, Kandy, Ella, Yala, and Mirissa. Everything was perfectly planned. The driver knew every hidden spot and local restaurant. Accommodation was great value. For anyone wanting a stress-free Sri Lanka trip, this is the way to go.",
  },
  {
    name: 'Aiko Tanaka',
    country: 'Japan 🇯🇵',
    avatar: 'AT',
    avatarBg: '#d4a010',
    stars: 5,
    tour: 'Udawalawe Safari',
    tourColor: '#2e7d32',
    date: 'January 2025',
    review: "The Udawalawe safari was a dream come true! We saw so many elephants — babies too! Our guide explained everything so clearly. The WhatsApp booking system was simple and very fast. The driver arrived exactly on time at 5am. Perfect experience from start to finish.",
  },
  {
    name: 'Sophie & Marc Dubois',
    country: 'France 🇫🇷',
    avatar: 'SD',
    avatarBg: '#7a3b10',
    stars: 5,
    tour: 'Island Day Tours',
    tourColor: '#d4a010',
    date: 'December 2024',
    review: "We hired Down South for 4 separate day trips during our 2-week holiday. Every single driver was friendly, safe, and on time. The WhatsApp communication was excellent — even suggested places we hadn't considered. Galle Fort at sunset was magical. Will definitely use again next visit!",
  },
  {
    name: 'James & Carol Bennett',
    country: 'Australia 🇦🇺',
    avatar: 'JB',
    avatarBg: '#1565c0',
    stars: 5,
    tour: 'Yala Safari',
    tourColor: '#f26419',
    date: 'November 2024',
    review: "Best safari experience we've ever had — and we've done Kenya and Tanzania! The Yala leopard density is unbelievable. Our guide spotted things we'd never have found ourselves. Booking was incredibly easy and the price was very fair. The whole team at Down South are wonderful people.",
  },
  {
    name: 'Priya Nair',
    country: 'India 🇮🇳',
    avatar: 'PN',
    avatarBg: '#c44d0e',
    stars: 5,
    tour: 'Multi-Day Package',
    tourColor: '#1a3d6e',
    date: 'October 2024',
    review: "Planned our honeymoon through Down South and it was perfect! They arranged a beautiful 5-day coastal and hill country package. Every detail was handled. The driver became like a local friend — took us to the most amazing local food spots. Thank you for making our honeymoon unforgettable!",
  },
  {
    name: 'Thomas Müller',
    country: 'Germany 🇩🇪',
    avatar: 'TM',
    avatarBg: '#2e7d32',
    stars: 5,
    tour: 'Island Day Tours',
    tourColor: '#d4a010',
    date: 'September 2024',
    review: "Very professional service. I needed a driver for a last-minute day trip to Sigiriya and they arranged everything within 30 minutes on WhatsApp. Clean car, excellent driver, and a great price. Sri Lanka is beautiful and Down South makes exploring it so easy.",
  },
  {
    name: 'Olivia Chen',
    country: 'Canada 🇨🇦',
    avatar: 'OC',
    avatarBg: '#d4a010',
    stars: 5,
    tour: 'Tuk City Tour',
    tourColor: '#c44d0e',
    date: 'August 2024',
    review: "The tuk-tuk city tour of Galle was so much fun! Our driver was hilarious and knew every corner of the fort. Such a unique way to explore. The whole booking process took about 2 minutes on WhatsApp. Such a refreshing change from complicated booking platforms!",
  },
  {
    name: 'Henrik & Anna Johansson',
    country: 'Sweden 🇸🇪',
    avatar: 'HJ',
    avatarBg: '#1a3d6e',
    stars: 5,
    tour: 'Udawalawe Safari',
    tourColor: '#2e7d32',
    date: 'July 2024',
    review: "We traveled with two young kids and Down South made it so easy. The driver was incredibly patient and the kids absolutely loved the elephants at Udawalawe. They also visited the Elephant Transit Home which was incredible. Family-friendly, safe, and so well organised.",
  },
]

// ── Stat cards ──
const stats = [
  { number: '5.0', label: 'Average Rating', sub: 'Google Reviews', icon: '⭐' },
  { number: '500+', label: 'Happy Travellers', sub: 'From 40+ countries', icon: '🌍' },
  { number: '100%', label: 'Would Recommend', sub: 'Based on feedback', icon: '👍' },
  { number: '4.9★', label: 'WhatsApp Rating', sub: 'Response & service', icon: '💬' },
]

// ── Review Card ──
function ReviewCard({ review, index }: { review: typeof reviews[0]; index: number }) {
  const { ref, inView } = useInView()
  const [expanded, setExpanded] = useState(false)
  const isLong = review.review.length > 200

  return (
    <div
      ref={ref}
      className="rounded-2xl p-6 flex flex-col gap-4 transition-all duration-600 hover:-translate-y-1 hover:shadow-xl"
      style={{
        background: 'white',
        border: '1px solid rgba(0,0,0,0.07)',
        boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transitionDelay: `${index * 70}ms`,
        transitionDuration: '600ms',
      }}
    >
      {/* Quote mark */}
      <div className="text-5xl leading-none font-serif" style={{ color: '#f9c22e', lineHeight: 1 }}>"</div>

      {/* Review text */}
      <p className="text-sm leading-relaxed" style={{ color: 'var(--brand-text-muted)' }}>
        {isLong && !expanded
          ? review.review.slice(0, 200) + '…'
          : review.review}
      </p>
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs font-bold self-start"
          style={{ color: 'var(--brand-navy)' }}
        >
          {expanded ? 'Show less ↑' : 'Read more ↓'}
        </button>
      )}

      {/* Divider */}
      <div className="h-px" style={{ background: 'rgba(0,0,0,0.06)' }} />

      {/* Reviewer */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-extrabold text-white flex-shrink-0"
            style={{ background: review.avatarBg }}
          >
            {review.avatar}
          </div>
          <div>
            <p className="text-sm font-extrabold" style={{ color: 'var(--brand-text)' }}>{review.name}</p>
            <p className="text-xs" style={{ color: 'var(--brand-text-muted)' }}>{review.country}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Stars count={review.stars} />
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: review.tourColor + '15', color: review.tourColor }}
          >
            {review.tour}
          </span>
        </div>
      </div>

      {/* Date */}
      <p className="text-xs" style={{ color: 'rgba(0,0,0,0.3)' }}>{review.date}</p>
    </div>
  )
}

// ── PAGE ──
export default function ReviewsPage() {
  const { ref: heroRef, inView: heroInView } = useInView()
  const { ref: statsRef, inView: statsInView } = useInView()
  const { ref: ctaRef, inView: ctaInView } = useInView()

  return (
    <main style={{ background: 'var(--brand-gray)' }}>

      {/* ── Hero ── */}
      <section
        className="relative pt-36 pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001f40 0%, #003466 60%, #1a3d6e 100%)' }}
      >
        <div className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-10"
          style={{ background: '#f9c22e', filter: 'blur(80px)' }} />
        <div className="pointer-events-none absolute bottom-0 -left-20 w-72 h-72 rounded-full opacity-10"
          style={{ background: 'var(--brand-orange)', filter: 'blur(60px)' }} />

        <div
          ref={heroRef}
          className="max-w-3xl mx-auto px-6 text-center transition-all duration-700"
          style={{ opacity: heroInView ? 1 : 0, transform: heroInView ? 'translateY(0)' : 'translateY(28px)' }}
        >
          <span
            className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(249,194,46,0.15)', color: 'var(--brand-gold)' }}
          >
            ⭐ Traveller Reviews
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-5">
            Real Stories from{' '}
            <span style={{ color: 'var(--brand-gold)' }}>Real Travellers</span>
          </h1>
          <p className="text-base md:text-lg max-w-xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
            500+ happy tourists from over 40 countries have explored Sri Lanka with us. Here's what they had to say.
          </p>

          {/* Overall rating display */}
          <div className="mt-10 inline-flex items-center gap-4 px-8 py-5 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
            <div>
              <div className="text-5xl font-extrabold" style={{ color: '#f9c22e' }}>5.0</div>
              <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>out of 5</div>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div>
              <div className="flex gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 16 16" className="w-6 h-6" fill="#f9c22e">
                    <path d="M8 1l1.854 3.756L14 5.562l-3 2.924.708 4.131L8 10.5l-3.708 2.117L5 8.486 2 5.562l4.146-.806L8 1z" />
                  </svg>
                ))}
              </div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>500+ Google Reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <div
        ref={statsRef}
        className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-5"
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="text-center p-5 rounded-2xl transition-all duration-600"
            style={{
              background: 'white',
              border: '1px solid rgba(0,0,0,0.07)',
              opacity: statsInView ? 1 : 0,
              transform: statsInView ? 'translateY(0)' : 'translateY(24px)',
              transitionDelay: `${i * 80}ms`,
              transitionDuration: '600ms',
            }}
          >
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className="text-2xl font-extrabold" style={{ color: 'var(--brand-navy)' }}>{s.number}</div>
            <div className="text-sm font-bold mt-0.5" style={{ color: 'var(--brand-text)' }}>{s.label}</div>
            <div className="text-xs mt-0.5" style={{ color: 'var(--brand-text-muted)' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* ── Reviews Grid ── */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <ReviewCard key={review.name} review={review} index={i} />
          ))}
        </div>
      </section>

      {/* ── Google Reviews CTA ── */}
      <section className="px-6 pb-16">
        <div
          ref={ctaRef}
          className="max-w-4xl mx-auto rounded-3xl overflow-hidden transition-all duration-700"
          style={{
            opacity: ctaInView ? 1 : 0,
            transform: ctaInView ? 'translateY(0)' : 'translateY(32px)',
          }}
        >
          <div
            className="p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
            style={{ background: 'linear-gradient(135deg, #001f40, #003466)' }}
          >
            <div>
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 16 16" className="w-6 h-6" fill="#f9c22e">
                    <path d="M8 1l1.854 3.756L14 5.562l-3 2.924.708 4.131L8 10.5l-3.708 2.117L5 8.486 2 5.562l4.146-.806L8 1z" />
                  </svg>
                ))}
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
                Had a great experience?
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.65)' }} className="text-sm max-w-md">
                Your review helps other travellers find us and plan their Sri Lanka adventure. It only takes 2 minutes and means the world to us! 🙏
              </p>
            </div>
            <div className="flex flex-col gap-3 flex-shrink-0 w-full md:w-auto">
              {/* Google Review button */}
              <a
                href="https://g.page/r/REPLACE_WITH_GOOGLE_REVIEW_LINK"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 font-extrabold text-sm px-8 py-4 rounded-2xl transition-all duration-200 hover:scale-105 hover:shadow-xl"
                style={{ background: 'white', color: '#1a1a1a' }}
              >
                {/* Google G icon */}
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Leave a Google Review
              </a>
              {/* WhatsApp feedback */}
              <a
                href={waLink("Hi! I recently travelled with Down South Travel & Tours and wanted to share my feedback.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 font-extrabold text-sm px-8 py-4 rounded-2xl transition-all duration-200 hover:opacity-90"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
              >
                <WaIcon className="h-5 w-5" />
                Share via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}