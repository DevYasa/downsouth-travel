'use client'

import Link from 'next/link'

const whatsappNumber = '94XXXXXXXXX' // replace with client's number

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Tours', href: '/tours' },
  { label: 'Fleet', href: '/fleet' },
  { label: 'Safaris', href: '/safaris' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
]

const tourLinks = [
  { label: 'Yala Safari', href: '/tours/yala-safari' },
  { label: 'Udawalawa Safari', href: '/tours/udawalawa' },
  { label: 'Island Day Tours', href: '/tours' },
  { label: 'Multi-Day Packages', href: '/tours' },
  { label: 'Airport Transfers', href: '/tours' },
  { label: 'Custom Itineraries', href: '/contact' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#001f40' }}>

      {/* ── Main footer body ── */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1 — Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <img
                src="/images/logo.png"
                alt="Down South Travel & Tours"
                className="h-16 w-auto"
              />
            </Link>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{
                fontFamily: 'var(--font-open-sans)',
                color: 'rgba(255,255,255,0.55)',
              }}
            >
              Sri Lanka's most trusted travel operator. 9,000+ drivers, 15+ vehicles,
              island-wide coverage — all bookable in one WhatsApp message.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: '#25d366' }}
                aria-label="WhatsApp"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="#"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(255,255,255,0.08)' }}
                aria-label="Facebook"
              >
                <svg className="h-4 w-4" fill="white" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="#"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(255,255,255,0.08)' }}
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="white" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h4
              className="text-sm font-extrabold uppercase tracking-widest mb-5"
              style={{
                fontFamily: 'var(--font-spinnaker)',
                color: 'var(--brand-gold)',
              }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="flex items-center gap-2 text-sm transition-colors duration-150"
                    style={{
                      fontFamily: 'var(--font-open-sans)',
                      color: 'rgba(255,255,255,0.6)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.color = 'var(--brand-gold)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)'
                    }}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: 'var(--brand-orange)' }}
                    />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Tours */}
          <div>
            <h4
              className="text-sm font-extrabold uppercase tracking-widest mb-5"
              style={{
                fontFamily: 'var(--font-spinnaker)',
                color: 'var(--brand-gold)',
              }}
            >
              Our Tours
            </h4>
            <ul className="flex flex-col gap-2.5">
              {tourLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="flex items-center gap-2 text-sm transition-colors duration-150"
                    style={{
                      fontFamily: 'var(--font-open-sans)',
                      color: 'rgba(255,255,255,0.6)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.color = 'var(--brand-gold)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)'
                    }}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: 'var(--brand-orange)' }}
                    />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact & Payment */}
          <div>
            <h4
              className="text-sm font-extrabold uppercase tracking-widest mb-5"
              style={{
                fontFamily: 'var(--font-spinnaker)',
                color: 'var(--brand-gold)',
              }}
            >
              Get In Touch
            </h4>

            {/* WhatsApp contact */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I'd like to plan a trip to Sri Lanka with Down South Travel & Tours.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 mb-5 group"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(37,211,102,0.15)' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="#25d366" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
              </div>
              <div>
                <p
                  className="text-xs mb-0.5"
                  style={{
                    fontFamily: 'var(--font-open-sans)',
                    color: 'rgba(255,255,255,0.4)',
                  }}
                >
                  WhatsApp Us
                </p>
                <p
                  className="text-sm font-bold text-white group-hover:text-green-400 transition-colors"
                  style={{ fontFamily: 'var(--font-open-sans)' }}
                >
                  +{whatsappNumber}
                </p>
              </div>
            </a>

            {/* Hours */}
            <div className="flex items-start gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(249,194,46,0.12)' }}
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="var(--brand-gold)" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 3" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p
                  className="text-xs mb-0.5"
                  style={{
                    fontFamily: 'var(--font-open-sans)',
                    color: 'rgba(255,255,255,0.4)',
                  }}
                >
                  Business Hours
                </p>
                <p
                  className="text-sm font-semibold text-white"
                  style={{ fontFamily: 'var(--font-open-sans)' }}
                >
                  8:00 AM – 9:00 PM
                </p>
                <p
                  className="text-xs"
                  style={{
                    fontFamily: 'var(--font-open-sans)',
                    color: 'rgba(255,255,255,0.4)',
                  }}
                >
                  Sri Lanka Time (GMT+5:30)
                </p>
              </div>
            </div>

            {/* HNB Payment badge */}
            <div
              className="rounded-xl p-4"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <p
                className="text-xs font-bold uppercase tracking-wider mb-2"
                style={{
                  fontFamily: 'var(--font-open-sans)',
                  color: 'var(--brand-gold)',
                }}
              >
                Secure Payment
              </p>
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--brand-orange)' }}
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                    <rect x="3" y="6" width="18" height="13" rx="2" stroke="white" strokeWidth="2" />
                    <path d="M3 10h18" stroke="white" strokeWidth="2" />
                    <path d="M7 15h4" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <p
                    className="text-xs font-semibold text-white"
                    style={{ fontFamily: 'var(--font-open-sans)' }}
                  >
                    HNB Bank Transfer
                  </p>
                  <p
                    className="text-xs"
                    style={{
                      fontFamily: 'var(--font-open-sans)',
                      color: 'rgba(255,255,255,0.4)',
                    }}
                  >
                    Hatton National Bank · Zero fees
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs"
            style={{
              fontFamily: 'var(--font-open-sans)',
              color: 'rgba(255,255,255,0.35)',
            }}
          >
            © {new Date().getFullYear()} Down South Travel & Tours. All rights reserved.
          </p>
          <div
            className="flex items-center gap-1 text-xs"
            style={{
              fontFamily: 'var(--font-open-sans)',
              color: 'rgba(255,255,255,0.35)',
            }}
          >
            <span>🇱🇰</span>
            <span>Made with love in Sri Lanka</span>
          </div>
        </div>
      </div>

    </footer>
  )
}