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

function WaIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  )
}

// ── Quick Message Topics ──
const quickTopics = [
  { emoji: '🦁', label: 'Yala Safari',        msg: "Hi! I'm interested in the Yala Safari. Can you give me details and pricing?" },
  { emoji: '🐘', label: 'Udawalawe Safari',   msg: "Hi! I'm interested in the Udawalawe Safari. Can you give me details and pricing?" },
  { emoji: '🗺️', label: 'Day Tour',           msg: "Hi! I'd like to plan a custom day tour in Sri Lanka. Can you help?" },
  { emoji: '✨', label: 'Multi-Day Package',  msg: "Hi! I'm interested in a multi-day Sri Lanka package. Can you send me options?" },
  { emoji: '🚗', label: 'Vehicle Hire',       msg: "Hi! I'd like to inquire about hiring a vehicle in Sri Lanka." },
  { emoji: '✈️', label: 'Airport Transfer',   msg: "Hi! I need an airport transfer in Sri Lanka. Can you help?" },
]

// ── FAQ ──
const faqs = [
  {
    q: 'How quickly do you reply on WhatsApp?',
    a: 'We typically reply within minutes during business hours (8 AM – 9 PM Sri Lanka time). Outside hours, we reply first thing in the morning.',
  },
  {
    q: 'How do I pay for my booking?',
    a: 'We accept payment via HNB bank transfer only — no payment gateways, no hidden fees. You transfer a deposit, send us the receipt photo on WhatsApp, and your booking is confirmed.',
  },
  {
    q: 'Do you pick up from any hotel in Sri Lanka?',
    a: 'Yes! Our 9,000+ driver network covers the entire island — from Colombo to Jaffna, Ella to Arugam Bay. Just tell us your hotel name and location.',
  },
  {
    q: 'Can I customise my tour itinerary?',
    a: 'Absolutely. All our tours are fully flexible. Tell us what you want to see and we will build the perfect route around your schedule and budget.',
  },
  {
    q: 'What if I need to cancel or reschedule?',
    a: 'Just message us on WhatsApp and we will work something out. We understand plans change, especially when travelling, and we are always flexible.',
  },
  {
    q: 'Are your drivers licensed and trustworthy?',
    a: 'Yes — every driver in our network is vetted, licensed, and experienced with international tourists. Your safety and comfort are our top priority.',
  },
]

function FaqItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false)
  const { ref, inView } = useInView()

  return (
    <div
      ref={ref}
      className="rounded-2xl overflow-hidden transition-all duration-600"
      style={{
        background: 'white',
        border: '1px solid rgba(0,0,0,0.07)',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(20px)',
        transitionDelay: `${index * 60}ms`,
        transitionDuration: '500ms',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
      >
        <span className="text-sm font-bold" style={{ color: 'var(--brand-text)' }}>{faq.q}</span>
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: open ? 'var(--brand-navy)' : 'rgba(0,0,0,0.06)',
            color: open ? 'white' : 'var(--brand-text-muted)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-sm leading-relaxed" style={{ color: 'var(--brand-text-muted)' }}>{faq.a}</p>
        </div>
      )}
    </div>
  )
}

export default function ContactPage() {
  const { ref: heroRef, inView: heroInView } = useInView()
  const { ref: topicsRef, inView: topicsInView } = useInView()
  const { ref: infoRef, inView: infoInView } = useInView()
  const { ref: faqRef, inView: faqInView } = useInView()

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
            💬 Contact Us
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-5">
            We Reply in{' '}
            <span style={{ color: 'var(--brand-gold)' }}>Minutes</span>
          </h1>
          <p className="text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.7)' }}>
            No forms, no waiting, no email chains. Just send us a WhatsApp message and we'll get your Sri Lanka trip sorted fast.
          </p>

          {/* Main WhatsApp CTA */}
          <a
            href={waLink("Hi! I'd like to plan a trip to Sri Lanka with Down South Travel & Tours.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-extrabold text-base px-10 py-4 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #25d366, #128c47)',
              color: 'white',
              boxShadow: '0 6px 32px rgba(37,211,102,0.4)',
            }}
          >
            <WaIcon className="h-6 w-6" />
            Message Us on WhatsApp
          </a>

          {/* Hours badge */}
          <div className="mt-6 inline-flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Open 8:00 AM – 9:00 PM · Sri Lanka Time (GMT+5:30)
          </div>
        </div>
      </section>

      {/* ── Quick Topic Buttons ── */}
      <section className="max-w-4xl mx-auto px-6 py-14">
        <div
          ref={topicsRef}
          className="transition-all duration-700"
          style={{ opacity: topicsInView ? 1 : 0, transform: topicsInView ? 'translateY(0)' : 'translateY(24px)' }}
        >
          <h2 className="text-xl font-extrabold text-center mb-2" style={{ color: 'var(--brand-text)' }}>
            What can we help you with?
          </h2>
          <p className="text-sm text-center mb-8" style={{ color: 'var(--brand-text-muted)' }}>
            Tap a topic — it opens WhatsApp with the right message ready to send.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {quickTopics.map((topic, i) => (
              <a
                key={topic.label}
                href={waLink(topic.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-lg group"
                style={{
                  background: 'white',
                  border: '1px solid rgba(0,0,0,0.07)',
                  opacity: topicsInView ? 1 : 0,
                  transform: topicsInView ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: `${i * 60}ms`,
                  transitionDuration: '500ms',
                }}
              >
                <span className="text-2xl">{topic.emoji}</span>
                <div>
                  <p className="text-sm font-extrabold" style={{ color: 'var(--brand-text)' }}>{topic.label}</p>
                  <p className="text-xs" style={{ color: 'var(--brand-text-muted)' }}>Tap to message</p>
                </div>
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--brand-navy)' }}>
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Info Cards ── */}
      <section className="max-w-4xl mx-auto px-6 pb-14">
        <div
          ref={infoRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 transition-all duration-700"
          style={{ opacity: infoInView ? 1 : 0, transform: infoInView ? 'translateY(0)' : 'translateY(24px)' }}
        >
          {/* WhatsApp */}
          <div
            className="rounded-2xl p-6 text-center"
            style={{ background: 'white', border: '1px solid rgba(0,0,0,0.07)' }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(37,211,102,0.1)' }}
            >
              <WaIcon className="h-7 w-7" />
            </div>
            <h3 className="text-sm font-extrabold mb-1" style={{ color: 'var(--brand-text)' }}>WhatsApp</h3>
            <p className="text-xs mb-3" style={{ color: 'var(--brand-text-muted)' }}>Primary contact — fastest response</p>
            <a
              href={waLink("Hi! I'd like to plan a trip to Sri Lanka with Down South Travel & Tours.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-extrabold"
              style={{ color: '#25d366' }}
            >
              +{WA_NUMBER}
            </a>
          </div>

          {/* Hours */}
          <div
            className="rounded-2xl p-6 text-center"
            style={{ background: 'white', border: '1px solid rgba(0,0,0,0.07)' }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(249,194,46,0.1)' }}
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="var(--brand-gold)" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className="text-sm font-extrabold mb-1" style={{ color: 'var(--brand-text)' }}>Business Hours</h3>
            <p className="text-xs mb-3" style={{ color: 'var(--brand-text-muted)' }}>Sri Lanka Time · GMT+5:30</p>
            <p className="text-sm font-extrabold" style={{ color: 'var(--brand-navy)' }}>8:00 AM – 9:00 PM</p>
            <p className="text-xs mt-1" style={{ color: 'var(--brand-text-muted)' }}>7 days a week</p>
          </div>

          {/* Coverage */}
          <div
            className="rounded-2xl p-6 text-center"
            style={{ background: 'white', border: '1px solid rgba(0,0,0,0.07)' }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(26,61,110,0.08)' }}
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="var(--brand-navy)" strokeWidth="2">
                <circle cx="12" cy="10" r="4" />
                <path d="M12 2C7.03 2 3 6.03 3 11c0 6.5 9 13 9 13s9-6.5 9-12c0-4.97-4.03-9-9-9z" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className="text-sm font-extrabold mb-1" style={{ color: 'var(--brand-text)' }}>Coverage</h3>
            <p className="text-xs mb-3" style={{ color: 'var(--brand-text-muted)' }}>We go anywhere on the island</p>
            <p className="text-sm font-extrabold" style={{ color: 'var(--brand-navy)' }}>🇱🇰 All of Sri Lanka</p>
            <p className="text-xs mt-1" style={{ color: 'var(--brand-text-muted)' }}>9,000+ drivers island-wide</p>
          </div>
        </div>
      </section>

      {/* ── Payment Info ── */}
      <section className="max-w-4xl mx-auto px-6 pb-14">
        <div
          className="rounded-3xl p-8 flex flex-col md:flex-row items-center gap-6"
          style={{ background: 'white', border: '1px solid rgba(0,0,0,0.07)' }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(242,100,25,0.1)' }}
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" stroke="var(--brand-orange)" strokeWidth="2">
              <rect x="2" y="6" width="20" height="14" rx="3" />
              <path d="M2 10h20" />
              <path d="M6 15h4" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-base font-extrabold mb-1" style={{ color: 'var(--brand-text)' }}>
              💳 Payment via HNB Bank Transfer
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--brand-text-muted)' }}>
              All payments are made via direct HNB bank transfer — zero transaction fees, zero platform charges. Once you confirm your booking on WhatsApp, we send you the bank details. Transfer a deposit, send us the receipt photo, and you're confirmed!
            </p>
          </div>
          <a
            href={waLink("Hi! Can you send me the bank transfer details for my booking?")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 font-extrabold text-sm px-6 py-3 rounded-full transition-all duration-200 hover:scale-105"
            style={{ background: 'var(--brand-orange)', color: 'white' }}
          >
            <WaIcon className="h-4 w-4" />
            Get Bank Details
          </a>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div
          ref={faqRef}
          className="text-center mb-8 transition-all duration-700"
          style={{ opacity: faqInView ? 1 : 0, transform: faqInView ? 'translateY(0)' : 'translateY(24px)' }}
        >
          <span
            className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
            style={{ background: 'rgba(26,61,110,0.08)', color: 'var(--brand-navy)' }}
          >
            FAQ
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold" style={{ color: 'var(--brand-text)' }}>
            Common Questions
          </h2>
        </div>
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FaqItem key={faq.q} faq={faq} index={i} />
          ))}
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="px-6 pb-16">
        <div
          className="max-w-3xl mx-auto rounded-3xl p-10 text-center"
          style={{ background: 'linear-gradient(135deg, #001f40, #003466)' }}
        >
          <div className="text-4xl mb-4">🌴</div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
            Ready to explore Sri Lanka?
          </h2>
          <p className="text-sm mb-8 max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Send us a message right now — tell us your travel dates and what you'd like to do, and we'll plan everything for you.
          </p>
          <a
            href={waLink("Hi! I'd like to plan a trip to Sri Lanka with Down South Travel & Tours. Can you help?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 font-extrabold text-sm px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-xl"
            style={{ background: 'linear-gradient(135deg, #25d366, #128c47)', color: 'white', boxShadow: '0 6px 24px rgba(37,211,102,0.35)' }}
          >
            <WaIcon className="h-5 w-5" />
            Start Planning on WhatsApp
          </a>
        </div>
      </section>

    </main>
  )
}