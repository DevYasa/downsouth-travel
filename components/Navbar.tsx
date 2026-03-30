'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

const whatsappNumber = '94XXXXXXXXX' // replace with client's number

const navLinks = [
  { label: 'Home',    href: '/' },
  { label: 'Tours',   href: '/tours' },
  { label: 'Fleet',   href: '/fleet' },
  { label: 'Safaris', href: '/safaris' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)
  const [activePath, setActivePath] = useState('/')

  useEffect(() => {
    setActivePath(window.location.pathname)
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── Desktop / tablet navbar ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 pointer-events-none">
        <nav
          className="pointer-events-auto w-full max-w-7xl flex items-center justify-between px-4 py-2 transition-all duration-300"
          style={{
            background: '#003466',
            borderRadius: '9999px',
            boxShadow: scrolled
              ? '0 8px 32px rgba(0,52,102,0.45)'
              : '0 4px 24px rgba(0,52,102,0.35)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="Down South Travel & Tours"
              className="h-16 w-auto"
            />
          </Link>

          {/* Desktop links — centered */}
          <div className="hidden md:flex items-center ">
            {navLinks.map((link) => {
              const isActive = activePath === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-3 py-2 text-l font-semibold rounded-full transition-all duration-200"
                  style={{
                    color: isActive ? 'var(--brand-gold)' : 'rgba(255,255,255,0.85)',
                    background: isActive ? 'rgba(249,194,46,0.12)' : 'transparent',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      ;(e.currentTarget as HTMLElement).style.color = 'white'
                      ;(e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      ;(e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.85)'
                      ;(e.currentTarget as HTMLElement).style.background = 'transparent'
                    }
                  }}
                >
                  {link.label}
                  {/* Active dot */}
                  {isActive && (
                    <span
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ background: 'var(--brand-gold)' }}
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Book Now CTA */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I'd like to plan a trip to Sri Lanka with Down South Travel & Tours.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{
                background: 'var(--brand-orange)',
                color: 'white',
                boxShadow: '0 3px 14px rgba(242,100,25,0.4)',
              }}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLElement).style.background = 'var(--brand-orange-dark)'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLElement).style.background = 'var(--brand-orange)'
              }}
            >
              {/* WhatsApp icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              Book Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-full gap-1.5 transition-colors duration-200"
            style={{ background: 'rgba(255,255,255,0.08)' }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-5 h-0.5 bg-white rounded-full transition-all duration-300 origin-center"
              style={{ transform: menuOpen ? 'translateY(6px) rotate(45deg)' : 'none' }}
            />
            <span
              className="block w-5 h-0.5 bg-white rounded-full transition-all duration-300"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block w-5 h-0.5 bg-white rounded-full transition-all duration-300 origin-center"
              style={{ transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none' }}
            />
          </button>
        </nav>
      </header>

      {/* ── Mobile dropdown menu ── */}
      <div
        className="fixed top-20 left-4 right-4 z-40 md:hidden overflow-hidden transition-all duration-300 pointer-events-none"
        style={{
          maxHeight: menuOpen ? '420px' : '0px',
          opacity: menuOpen ? 1 : 0,
          transform: menuOpen ? 'translateY(0)' : 'translateY(-8px)',
        }}
      >
        <div
          className="pointer-events-auto rounded-3xl py-4 px-2 flex flex-col gap-1"
          style={{
            background: '#003466',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
          }}
        >
          {navLinks.map((link) => {
            const isActive = activePath === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center px-4 py-3 rounded-2xl text-sm font-semibold transition-colors duration-150"
                style={{
                  color: isActive ? 'var(--brand-gold)' : 'rgba(255,255,255,0.85)',
                  background: isActive ? 'rgba(249,194,46,0.1)' : 'transparent',
                }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                {isActive && (
                  <span
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ background: 'var(--brand-gold)' }}
                  />
                )}
              </Link>
            )
          })}

          {/* Divider */}
          <div className="mx-4 my-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />

          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I'd like to plan a trip to Sri Lanka with Down South Travel & Tours.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2 flex items-center justify-center gap-2 text-white text-sm font-bold py-3 rounded-2xl transition-opacity hover:opacity-90"
            style={{ background: 'var(--brand-orange)' }}
            onClick={() => setMenuOpen(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Book Now on WhatsApp
          </a>
        </div>
      </div>
    </>
  )
}