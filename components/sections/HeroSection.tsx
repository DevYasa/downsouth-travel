'use client'

import { useEffect, useState } from 'react'

const whatsappNumber = '94XXXXXXXXX'

export default function HeroSection() {
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        setLoaded(true)
    }, [])

    return (
        <section
            className="relative w-full min-h-screen flex items-center overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #f0faf4 0%, #e8f5e9 50%, #fff8e7 100%)' }}
        >
            {/* Background subtle pattern */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage: `radial-gradient(circle at 20% 50%, rgba(46,125,50,0.08) 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, rgba(249,194,46,0.1) 0%, transparent 40%)`,
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* ── LEFT: Text Content ── */}
                    <div
                        className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                            }`}
                    >
                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-widest"
                            style={{
                                background: 'rgba(46,125,50,0.1)',
                                border: '1px solid rgba(46,125,50,0.25)',
                                color: 'var(--brand-green)',
                                fontFamily: 'var(--font-nunito)',
                            }}
                        >
                            <span
                                className="w-2 h-2 rounded-full animate-pulse"
                                style={{ background: 'var(--brand-green)' }}
                            />
                            Sri Lanka's #1 Travel Experience
                        </div>

                        {/* Main Heading */}
                        <h1
                            className="uppercase leading-none mb-6"
                            style={{
                                fontFamily: 'var(--font-oswald)',
                                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                                color: 'var(--brand-navy-dark)',
                                letterSpacing: '0.02em',
                            }}
                        >
                            Discover
                            <br />
                            <span style={{ color: 'var(--brand-green)' }}>The Magic</span>
                            <br />
                            <span
                                style={{
                                    color: 'var(--brand-gold-dark)',
                                    WebkitTextStroke: '1px var(--brand-gold-dark)',
                                }}
                            >
                                Of Sri Lanka
                            </span>
                        </h1>

                        {/* Subtext */}
                        <p
                            className="text-lg leading-relaxed mb-8 max-w-lg"
                            style={{
                                fontFamily: 'var(--font-nunito)',
                                color: 'var(--brand-text-muted)',
                            }}
                        >
                            From Yala Safari adventures to island-wide tours — safaris, beaches,
                            culture and more. 9,000+ trusted drivers. 15+ vehicles.
                            All booked in one WhatsApp message.
                        </p>

                        {/* Search / CTA bar — Tripate style */}
                        <div
                            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-2 rounded-2xl mb-8 max-w-lg"
                            style={{
                                background: 'white',
                                boxShadow: '0 4px 32px rgba(0,0,0,0.1)',
                                border: '1px solid rgba(0,0,0,0.06)',
                            }}
                        >
                            {/* Destination selector */}
                            <div className="flex items-center gap-2 flex-1 px-3 py-2">
                                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--brand-green)' }}>
                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Where to? Yala, Galle, Kandy..."
                                    className="flex-1 outline-none text-sm bg-transparent"
                                    style={{
                                        fontFamily: 'var(--font-nunito)',
                                        color: 'var(--brand-text)',
                                    }}
                                />
                            </div>

                            {/* Divider */}
                            <div className="hidden sm:block w-px h-8 bg-gray-200" />

                            {/* Book button */}
                            <a
                                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I'd like to plan a trip to Sri Lanka with Down South Travel & Tours.")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 font-bold text-sm px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105 flex-shrink-0"
                                style={{
                                    background: 'linear-gradient(135deg, var(--brand-green), #1b5e20)',
                                    color: 'white',
                                    fontFamily: 'var(--font-nunito)',
                                    boxShadow: '0 4px 16px rgba(46,125,50,0.35)',
                                }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                                </svg>
                                Book on WhatsApp
                            </a>
                        </div>

                        {/* Popular destinations pills */}
                        <div
                            className="flex flex-wrap items-center gap-2"
                            style={{ fontFamily: 'var(--font-nunito)' }}
                        >
                            <span className="text-xs font-semibold" style={{ color: 'var(--brand-text-muted)' }}>
                                Popular:
                            </span>
                            {['Yala Safari', 'Galle Fort', 'Sigiriya', 'Ella', 'Kandy', 'Mirissa'].map((dest) => (
                                <a
                                    key={dest}
                                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi! I'm interested in visiting ${dest} in Sri Lanka. Can you help me plan this?`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-150 hover:scale-105"
                                    style={{
                                        background: 'white',
                                        border: '1px solid rgba(0,0,0,0.1)',
                                        color: 'var(--brand-navy)',
                                        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                                    }}
                                >
                                    {dest}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* ── RIGHT: Image ── */}
                    <div
                        className={`relative transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                            }`}
                    >
                        {/* Main image */}
                        <div
                            className="relative rounded-3xl overflow-hidden"
                            style={{
                                height: 'clamp(400px, 55vh, 620px)',
                                boxShadow: '0 24px 64px rgba(0,0,0,0.15)',
                            }}
                        >
                            <img
                                src="/images/hero/bg3.png"
                                alt="Sri Lanka travel experience"
                                className="w-full h-full object-cover"
                            />
                            {/* Subtle gradient on image */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background: 'linear-gradient(to bottom, transparent 60%, rgba(15,60,20,0.3) 100%)',
                                }}
                            />
                        </div>

                        {/* Floating stats card — Tripate style */}
                        <div
                            className="absolute -bottom-6 -left-6 rounded-2xl p-4 flex items-center gap-4"
                            style={{
                                background: 'white',
                                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                                border: '1px solid rgba(0,0,0,0.06)',
                                minWidth: '220px',
                            }}
                        >
                            {/* Avatars */}
                            <div className="flex -space-x-2">
                                {['#2e7d32', '#f9c22e', '#1a3d6e'].map((color, i) => (
                                    <div
                                        key={i}
                                        className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                                        style={{ background: color }}
                                    >
                                        {['JD', 'AM', 'SK'][i]}
                                    </div>
                                ))}
                            </div>
                            <div>
                                <div
                                    className="text-lg font-bold"
                                    style={{ fontFamily: 'var(--font-oswald)', color: 'var(--brand-navy-dark)' }}
                                >
                                    500+ Tourists
                                </div>
                                <div
                                    className="text-xs"
                                    style={{ fontFamily: 'var(--font-nunito)', color: 'var(--brand-text-muted)' }}
                                >
                                    Travelled with us this year
                                </div>
                            </div>
                        </div>

                        {/* Floating rating card */}
                        <div
                            className="absolute -top-4 -right-4 rounded-2xl px-4 py-3"
                            style={{
                                background: 'white',
                                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                                border: '1px solid rgba(0,0,0,0.06)',
                            }}
                        >
                            <div className="flex items-center gap-1 mb-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} viewBox="0 0 16 16" className="w-4 h-4" fill="var(--brand-gold)">
                                        <path d="M8 1l1.854 3.756L14 5.562l-3 2.924.708 4.131L8 10.5l-3.708 2.117L5 8.486 2 5.562l4.146-.806L8 1z" />
                                    </svg>
                                ))}
                            </div>
                            <div
                                className="text-xs font-bold"
                                style={{ fontFamily: 'var(--font-nunito)', color: 'var(--brand-text)' }}
                            >
                                5.0 · Google Rated
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}