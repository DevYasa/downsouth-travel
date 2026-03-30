'use client'

import { useEffect, useRef, useState } from 'react'

const whatsappNumber = '94XXXXXXXXX'

const steps = [
  {
    number: '01',
    title: 'Chat on WhatsApp',
    desc: "Send us a message telling us your travel dates, destinations, and group size. We'll respond within minutes.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
        <path fillRule="evenodd" clipRule="evenodd" d="M24 6C14.06 6 6 14.06 6 24c0 3.18.83 6.16 2.28 8.75L6 42l9.55-2.27A17.9 17.9 0 0024 42c9.94 0 18-8.06 18-18S33.94 6 24 6zM17.5 20.18c-.37-.19-2.22-1.1-2.57-1.23-.34-.12-.59-.18-.84.19-.25.37-.97 1.23-1.19 1.47-.22.25-.43.28-.81.09-.37-.19-1.58-.58-3.01-1.86-1.11-1-1.86-2.22-2.08-2.59-.22-.37-.02-.57.16-.76.17-.17.37-.44.56-.65.19-.22.25-.37.37-.62.12-.25.06-.47-.03-.66-.09-.18-.84-2.03-1.15-2.78-.3-.73-.61-.63-.84-.64-.22-.01-.47-.01-.72-.01-.25 0-.65.09-1 .47-.34.37-1.31 1.28-1.31 3.12s1.34 3.62 1.53 3.87c.19.25 2.63 4.02 6.37 5.64.89.38 1.59.61 2.13.79.9.28 1.71.24 2.35.15.72-.11 2.21-.9 2.53-1.78.31-.87.31-1.62.22-1.78-.09-.16-.34-.25-.72-.44z" fill="currentColor" />
      </svg>
    ),
    color: 'var(--brand-green)',
    cta: true,
  },
  {
    number: '02',
    title: 'Confirm Your Tour',
    desc: "We'll suggest the best tour, vehicle, and driver for you. Agree on the details — date, pickup point, and price.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
        <path d="M14 24l7 7 13-13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="17" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      </svg>
    ),
    color: 'var(--brand-navy)',
    cta: false,
  },
  {
    number: '03',
    title: 'Bank Transfer',
    desc: 'Transfer your deposit to our HNB bank account and send us a photo of the receipt on WhatsApp to lock in your booking.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
        <rect x="10" y="18" width="28" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M10 24h28" stroke="currentColor" strokeWidth="2" />
        <path d="M16 30h4M16 34h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 18v-2a4 4 0 014-4h12a4 4 0 014 4v2" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    color: 'var(--brand-orange)',
    cta: false,
  },
  {
    number: '04',
    title: 'Enjoy Your Tour!',
    desc: "Your driver arrives at your pickup point on time. Sit back, relax, and experience the best of Sri Lanka.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
        <path d="M24 10l3.09 6.26L34 17.27l-5 4.87 1.18 6.86L24 25.77l-6.18 3.23L19 22.14l-5-4.87 6.91-1.01L24 10z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M14 34c2.67-2 6-3 10-3s7.33 1 10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
    color: 'var(--brand-gold-dark)',
    cta: false,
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

export default function HowToBook() {
  const { ref, inView } = useInView()

  return (
    <section className="relative py-20 overflow-hidden" style={{ background: 'var(--brand-gray)' }}>

      {/* Decorative background blobs */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-72 h-72 rounded-full opacity-[0.04] blur-3xl"
        style={{ background: 'var(--brand-navy)' }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-[0.04] blur-3xl"
        style={{ background: 'var(--brand-orange)' }}
      />

      <div className="max-w-6xl mx-auto px-6">

        {/* ── Header ── */}
        <div className="text-center mb-16">
          <span
            className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
            style={{ background: 'rgba(37,211,102,0.1)', color: 'var(--brand-green)' }}
          >
            How It Works
          </span>
          <h2
            className="text-3xl md:text-5xl font-extrabold leading-tight"
            style={{
              fontFamily: 'var(--font-spinnaker)',
              color: 'var(--brand-text)',
            }}
          >
            Book in 4 Simple Steps —{' '}
            <span style={{ color: 'var(--brand-navy)' }}>Only on WhatsApp</span>
          </h2>
          <p
            className="text-base mt-4 max-w-xl mx-auto"
            style={{
              fontFamily: 'var(--font-open-sans)',
              color: 'var(--brand-text-muted)',
            }}
          >
            No forms, no sign-ups, no payment gateways. Just a simple chat and you're set.
          </p>
        </div>

        {/* ── Steps ── */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">

          {/* Connecting line desktop */}
          <div
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 z-0"
            style={{
              background: 'linear-gradient(90deg, var(--brand-green), var(--brand-navy), var(--brand-orange), var(--brand-gold-dark))',
            }}
          />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className="relative z-10 transition-all duration-700"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(36px)',
                transitionDelay: `${i * 120}ms`,
              }}
            >
              <div
                className="rounded-3xl p-6 h-full flex flex-col text-center relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
                style={{
                  background: 'white',
                  border: '1px solid rgba(0,0,0,0.06)',
                  boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
                }}
              >
                {/* Step number watermark */}
                <span
                  className="absolute top-4 right-5 text-5xl font-black opacity-[0.06] select-none"
                  style={{ color: step.color }}
                >
                  {step.number}
                </span>

                {/* Icon */}
                <div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5 mx-auto"
                  style={{ color: step.color, background: `${step.color}12` }}
                >
                  {step.icon}
                </div>

                {/* Step badge */}
                <div
                  className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3 mx-auto"
                  style={{ background: `${step.color}15`, color: step.color }}
                >
                  Step {step.number}
                </div>

                <h3
                  className="text-base font-extrabold mb-2"
                  style={{
                    fontFamily: 'var(--font-spinnaker)',
                    color: 'var(--brand-text)',
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{
                    fontFamily: 'var(--font-open-sans)',
                    color: 'var(--brand-text-muted)',
                  }}
                >
                  {step.desc}
                </p>

                {/* CTA on step 1 */}
                {step.cta && (
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I'd like to plan a trip to Sri Lanka with Down South Travel & Tours.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center justify-center gap-2 text-white text-xs font-bold py-2.5 rounded-xl transition-all duration-200 hover:opacity-90"
                    style={{ background: 'var(--brand-green)' }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                    </svg>
                    Start on WhatsApp
                  </a>
                )}
              </div>

              {/* Arrow between steps mobile */}
              {i < steps.length - 1 && (
                <div className="lg:hidden flex justify-center my-2">
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" style={{ color: 'var(--brand-gray-mid)' }}>
                    <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── HNB Payment note ── */}
        <div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 p-6 rounded-2xl"
          style={{
            background: 'white',
            border: '1px solid rgba(0,0,0,0.06)',
            boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
          }}
        >
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(242,100,25,0.1)' }}
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="var(--brand-orange)" strokeWidth="2">
              <rect x="2" y="6" width="20" height="14" rx="3" />
              <path d="M2 10h20" />
              <path d="M6 15h4" strokeLinecap="round" />
            </svg>
          </div>
          <div className="text-center sm:text-left">
            <p
              className="text-sm font-bold mb-0.5"
              style={{ fontFamily: 'var(--font-spinnaker)', color: 'var(--brand-text)' }}
            >
              Secure Payment via HNB Bank Transfer
            </p>
            <p
              className="text-xs"
              style={{ fontFamily: 'var(--font-open-sans)', color: 'var(--brand-text-muted)' }}
            >
              No payment gateways. No hidden fees. Direct bank transfer to Hatton National Bank — safe and simple.
            </p>
          </div>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! Can you send me the bank transfer details for my booking?")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 text-xs font-bold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
            style={{
              background: 'var(--brand-orange)',
              color: 'white',
              fontFamily: 'var(--font-open-sans)',
            }}
          >
            Get Bank Details
          </a>
        </div>

        {/* ── Bottom note ── */}
        <div className="mt-8 text-center">
          <p
            className="text-sm"
            style={{ fontFamily: 'var(--font-open-sans)', color: 'var(--brand-text-muted)' }}
          >
            Questions? We reply instantly on WhatsApp ·{' '}
            <span className="font-semibold" style={{ color: 'var(--brand-navy)' }}>
              8:00 AM – 9:00 PM Sri Lanka Time
            </span>
          </p>
        </div>

      </div>
    </section >
  )
}