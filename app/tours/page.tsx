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

function WaIcon({ className = 'h-4 w-4' }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.428a.5.5 0 00.611.611l5.588-1.466A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.51-5.218-1.395l-.374-.22-3.878 1.018 1.018-3.878-.22-.374A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        </svg>
    )
}

function CheckIcon() {
    return (
        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 flex-shrink-0">
            <circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.15" />
            <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

const tours = [
    {
        id: 'yala-safari',
        badge: '🦁 Most Popular',
        badgeBg: '#f26419',
        title: 'Yala Safari',
        tagline: 'Sri Lanka\'s wildest adventure',
        description: "Yala National Park is home to the world's highest density of leopards. Spot elephants, crocodiles, sloth bears, and hundreds of exotic bird species on an open jeep sunrise safari — one of the most exhilarating wildlife experiences in Asia.",
        image: '/images/tours/yala.jpg',
        accent: '#f26419',
        accentLight: '#fff3ed',
        duration: '1 Day',
        groupSize: '1 – 8 pax',
        price: 'From $45',
        priceNote: 'Per person · includes jeep & guide',
        highlights: [
            'World\'s highest leopard density',
            'Open safari jeep included',
            'Sunrise park entry',
            'Licensed expert guide',
            'Crocodiles & sloth bears',
            'Exotic birdwatching',
        ],
        itinerary: [
            { time: '4:00 AM', event: 'Pickup from your hotel' },
            { time: '5:30 AM', event: 'Yala park gate entry (sunrise)' },
            { time: '5:30–10:00 AM', event: 'Morning safari drive' },
            { time: '10:30 AM', event: 'Return drop-off to hotel' },
        ],
        waMsg: "Hi! I'm interested in the Yala Safari tour. Can you give me more details and pricing?",
    },
    {
        id: 'udawalawe-safari',
        badge: '🐘 Family Favourite',
        badgeBg: '#2e7d32',
        title: 'Udawalawe Safari',
        tagline: 'Elephant paradise of Sri Lanka',
        description: 'Udawalawe National Park shelters over 250 wild elephants — the highest concentration anywhere in Sri Lanka. Watch entire herds roam freely, bathe in the reservoir, and nurture their young in a stunning open savannah landscape.',
        image: '/images/tours/udawalawe.jpg',
        accent: '#2e7d32',
        accentLight: '#f0faf0',
        duration: '1 Day',
        groupSize: '1 – 10 pax',
        price: 'From $40',
        priceNote: 'Per person · includes jeep & guide',
        highlights: [
            '250+ wild elephants',
            'Open jeep safari',
            'Elephant Transit Home visit',
            'All-inclusive tour',
            'Vast open savannah views',
            'Water buffalo & deer sightings',
        ],
        itinerary: [
            { time: '5:00 AM', event: 'Hotel pickup' },
            { time: '7:00 AM', event: 'Udawalawe park entry' },
            { time: '7:00–11:00 AM', event: 'Safari drive' },
            { time: '11:30 AM', event: 'Elephant Transit Home visit' },
            { time: '1:00 PM', event: 'Drop-off to hotel' },
        ],
        waMsg: "Hi! I'm interested in the Udawalawe Safari. Can you send me details and pricing?",
    },
    {
        id: 'day-tours',
        badge: '🗺️ Most Flexible',
        badgeBg: '#d4a010',
        title: 'Island Day Tours',
        tagline: 'Go anywhere — your way',
        description: "Sri Lanka is small enough to explore in a day — if you have the right driver. Pick any destination: Sigiriya Rock Fortress, Galle Fort, Nine Arches Bridge in Ella, whale watching in Mirissa, Temple of the Tooth in Kandy, or a tea country drive through Nuwara Eliya.",
        image: '/images/tours/day-tour.jpg',
        accent: '#d4a010',
        accentLight: '#fffbea',
        duration: 'Custom',
        groupSize: 'Any size',
        price: 'From $30',
        priceNote: 'Per vehicle · fully customisable',
        highlights: [
            '50+ destinations island-wide',
            'Custom itinerary built for you',
            'Private driver all day',
            'Flexible schedule & stops',
            'AC vehicle included',
            'Local insider knowledge',
        ],
        itinerary: [
            { time: 'Your time', event: 'We pick you up from your hotel' },
            { time: 'Your choice', event: 'Visit any destinations you want' },
            { time: 'Flexible', event: 'Breaks, detours, photo stops — all good' },
            { time: 'Your time', event: 'Drop-off wherever you need' },
        ],
        waMsg: "Hi! I'd like to plan a custom day tour in Sri Lanka. Can you help me with the route and pricing?",
    },
    {
        id: 'multi-day',
        badge: '✨ Best Value',
        badgeBg: '#1a3d6e',
        title: 'Multi-Day Packages',
        tagline: 'See it all, completely stress-free',
        description: "From 3-day southern coast escapes to epic 10-day full-island circuits — we plan everything. Transport, accommodation, daily itinerary, and a dedicated driver who knows every hidden gem. You just show up and enjoy the journey.",
        image: '/images/tours/multi-day.jpg',
        accent: '#1a3d6e',
        accentLight: '#eef2fa',
        duration: '3 – 14 Days',
        groupSize: '1 – 20 pax',
        price: 'From $120',
        priceNote: 'Per package · accommodation included',
        highlights: [
            'Accommodation fully arranged',
            'Complete daily itinerary',
            'Dedicated driver throughout',
            'Island-wide routes',
            'Safaris + culture + beaches',
            'Custom per your budget',
        ],
        itinerary: [
            { time: 'Day 1', event: 'Airport pickup → cultural triangle or coast' },
            { time: 'Day 2–3', event: 'Safaris, ancient cities, hill country' },
            { time: 'Day 4+', event: 'Beaches, Galle, whale watching, surfing' },
            { time: 'Final day', event: 'Airport drop-off' },
        ],
        waMsg: "Hi! I'm interested in a multi-day Sri Lanka tour package. Can you send me options and pricing?",
    },
    {
        id: 'airport-transfer',
        badge: '✈️ Most Convenient',
        badgeBg: '#7a3b10',
        title: 'Airport Transfers',
        tagline: 'Stress-free arrivals & departures',
        description: 'Land in Sri Lanka and find your driver waiting with your name. Comfortable, air-conditioned, punctual pickups and drop-offs from Bandaranaike International Airport to anywhere on the island — any time, any flight.',
        image: '/images/tours/airport.jpg',
        accent: '#7a3b10',
        accentLight: '#fdf5f0',
        duration: 'Any time',
        groupSize: '1 – 14 pax',
        price: 'From $20',
        priceNote: 'Per vehicle · flat rate, no surprises',
        highlights: [
            'Meet & greet at arrivals',
            'Flight tracking included',
            'All vehicle sizes available',
            'Island-wide drop-off',
            'Available 24/7',
            'Fixed price — no meter',
        ],
        itinerary: [
            { time: 'On landing', event: 'Driver waiting at arrivals with name board' },
            { time: 'Immediately', event: 'Luggage assistance & vehicle transfer' },
            { time: 'En route', event: 'Comfortable AC ride to your destination' },
            { time: 'On arrival', event: 'Drop-off at your hotel or address' },
        ],
        waMsg: "Hi! I need an airport transfer in Sri Lanka. Can you help me arrange this?",
    },
    {
        id: 'whale-watching',
        badge: '🐋 Seasonal Special',
        badgeBg: '#1a3d6e',
        title: 'Whale Watching',
        tagline: 'Giants of the Indian Ocean',
        description: 'Mirissa is one of the best whale watching destinations on the planet. Join a sunrise boat tour and witness blue whales — the largest animals on Earth — alongside spinner dolphins and sperm whales in their natural habitat.',
        image: '/images/tours/whale.jpg',
        accent: '#185fa5',
        accentLight: '#e6f1fb',
        duration: 'Half Day',
        groupSize: '1 – 20 pax',
        price: 'From $35',
        priceNote: 'Per person · boat tour included',
        highlights: [
            'Blue whale sightings',
            'Sunrise boat departure',
            'Spinner dolphin pods',
            'Expert marine crew',
            'Breakfast on board',
            'Best Nov – April season',
        ],
        itinerary: [
            { time: '6:00 AM', event: 'Hotel pickup & transfer to Mirissa harbour' },
            { time: '7:00 AM', event: 'Boat departs into Indian Ocean' },
            { time: '7:00–11:00 AM', event: 'Whale & dolphin watching tour' },
            { time: '11:30 AM', event: 'Return to harbour & hotel drop-off' },
        ],
        waMsg: "Hi! I'm interested in the Whale Watching tour in Mirissa. Can you give me details?",
    },
]

const destinations = [
    { name: 'Sigiriya', emoji: '🏰', desc: 'Ancient rock fortress' },
    { name: 'Galle Fort', emoji: '⛵', desc: 'Colonial coastal city' },
    { name: 'Ella', emoji: '🌿', desc: 'Nine Arches & tea hills' },
    { name: 'Kandy', emoji: '🛕', desc: 'Temple of the Tooth' },
    { name: 'Mirissa', emoji: '🐋', desc: 'Whale watching beach' },
    { name: 'Nuwara Eliya', emoji: '🍵', desc: 'Tea country highlands' },
    { name: 'Arugam Bay', emoji: '🏄', desc: 'World-class surf spot' },
    { name: 'Polonnaruwa', emoji: '🗿', desc: 'Ancient ruins city' },
]

function TourCard({ tour, index }: { tour: typeof tours[0]; index: number }) {
    const { ref, inView } = useInView()
    const [tab, setTab] = useState<'highlights' | 'itinerary'>('highlights')

    return (
        <div
            ref={ref}
            id={tour.id}
            className="scroll-mt-28 rounded-3xl overflow-hidden transition-all duration-700"
            style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(40px)',
                transitionDelay: `${index * 80}ms`,
                boxShadow: '0 4px 32px rgba(0,0,0,0.08)',
                border: '1px solid rgba(0,0,0,0.07)',
                background: 'white',
            }}
        >
            {/* Image */}
            <div className="relative h-72 overflow-hidden" style={{ background: tour.accent + '22' }}>
                <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${tour.accent}44, #001f4088)` }} />
                <img
                    src={tour.image}
                    alt={tour.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ opacity: 0.85 }}
                    onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                {/* Badge */}
                <div
                    className="absolute top-5 left-5 text-white text-xs font-bold px-3 py-1.5 rounded-full"
                    style={{ background: tour.badgeBg, fontFamily: 'var(--font-open-sans)' }}
                >
                    {tour.badge}
                </div>

                {/* Price */}
                <div
                    className="absolute top-5 right-5 text-xs font-bold px-3 py-1.5 rounded-full"
                    style={{ background: 'var(--brand-gold)', color: '#1a1a1a', fontFamily: 'var(--font-open-sans)' }}
                >
                    {tour.price}
                </div>

                {/* Title */}
                <div className="absolute bottom-5 left-6 right-6">
                    <p
                        className="text-white/70 text-sm font-medium mb-1"
                        style={{ fontFamily: 'var(--font-open-sans)' }}
                    >
                        {tour.tagline}
                    </p>
                    <h2
                        className="text-3xl font-bold text-white"
                        style={{ fontFamily: 'var(--font-spinnaker)' }}
                    >
                        {tour.title}
                    </h2>
                </div>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8">
                {/* Meta row */}
                <div className="flex flex-wrap items-center gap-4 mb-5">
                    <span
                        className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full"
                        style={{ background: tour.accentLight, color: tour.accent, fontFamily: 'var(--font-open-sans)' }}
                    >
                        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                            <path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        {tour.duration}
                    </span>
                    <span
                        className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full"
                        style={{ background: tour.accentLight, color: tour.accent, fontFamily: 'var(--font-open-sans)' }}
                    >
                        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                            <circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                            <path d="M1 14c0-3 2.24-5 5-5s5 2 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        {tour.groupSize}
                    </span>
                    <span
                        className="text-xs"
                        style={{ color: 'var(--brand-text-muted)', fontFamily: 'var(--font-open-sans)' }}
                    >
                        {tour.priceNote}
                    </span>
                </div>

                <p
                    className="text-sm leading-relaxed mb-6"
                    style={{ color: 'var(--brand-text-muted)', fontFamily: 'var(--font-open-sans)' }}
                >
                    {tour.description}
                </p>

                {/* Tabs */}
                <div className="flex gap-2 mb-5">
                    {(['highlights', 'itinerary'] as const).map(t => (
                        <button
                            key={t}
                            onClick={() => setTab(t)}
                            className="text-xs font-bold px-4 py-2 rounded-full capitalize transition-all duration-200"
                            style={tab === t
                                ? { background: tour.accent, color: 'white', fontFamily: 'var(--font-open-sans)' }
                                : { background: tour.accentLight, color: tour.accent, fontFamily: 'var(--font-open-sans)' }
                            }
                        >
                            {t === 'highlights' ? '✓ Highlights' : '📍 Itinerary'}
                        </button>
                    ))}
                </div>

                {/* Tab content */}
                {tab === 'highlights' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                        {tour.highlights.map(h => (
                            <div
                                key={h}
                                className="flex items-center gap-2 text-sm"
                                style={{ color: tour.accent }}
                            >
                                <CheckIcon />
                                <span style={{ color: 'var(--brand-text)', fontFamily: 'var(--font-open-sans)' }}>
                                    {h}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="mb-6 flex flex-col gap-2">
                        {tour.itinerary.map((item, i) => (
                            <div key={i} className="flex gap-4 items-start">
                                <span
                                    className="text-xs font-bold px-2.5 py-1 rounded-lg flex-shrink-0 mt-0.5"
                                    style={{
                                        background: tour.accentLight,
                                        color: tour.accent,
                                        minWidth: '90px',
                                        textAlign: 'center',
                                        fontFamily: 'var(--font-open-sans)',
                                    }}
                                >
                                    {item.time}
                                </span>
                                <span
                                    className="text-sm"
                                    style={{ color: 'var(--brand-text)', fontFamily: 'var(--font-open-sans)' }}
                                >
                                    {item.event}
                                </span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Divider */}
                <div className="h-px mb-6" style={{ background: 'rgba(0,0,0,0.07)' }} />

                {/* CTA row */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <a
                        href={waLink(tour.waMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 text-white text-sm font-bold py-3.5 rounded-2xl transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
                        style={{ background: tour.accent, fontFamily: 'var(--font-open-sans)' }}
                    >
                        <WaIcon className="h-4 w-4" />
                        Book This Tour on WhatsApp
                    </a>

                    <a
                        href={waLink(`Hi! I'd like to know more about the ${tour.title}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 text-sm font-bold px-5 py-3.5 rounded-2xl border transition-all duration-200 hover:bg-gray-50"
                        style={{
                            borderColor: 'rgba(0,0,0,0.1)',
                            color: 'var(--brand-text-muted)',
                            fontFamily: 'var(--font-open-sans)',
                        }}
                    >
                        Ask a Question
                    </a>
                </div>
            </div>
        </div>
    )
}

export default function ToursPage() {
    const { ref: heroRef, inView: heroInView } = useInView()
    const { ref: destRef, inView: destInView } = useInView()

    return (
        <main style={{ background: 'var(--brand-gray)' }}>

            {/* ── Hero ── */}
            <section
                className="relative pt-36 pb-20 overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #001f40 0%, #003466 60%, #1a3d6e 100%)' }}
            >
                <div className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-10"
                    style={{ background: 'var(--brand-gold)', filter: 'blur(80px)' }} />
                <div className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 rounded-full opacity-10"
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
                        🌴 Our Tours
                    </span>
                    <h1
                        className="text-4xl md:text-6xl font-bold text-white leading-tight mb-5"
                        style={{ fontFamily: 'var(--font-spinnaker)' }}
                    >
                        Every Adventure,{' '}
                        <span style={{ color: 'var(--brand-gold)' }}>One WhatsApp Away</span>
                    </h1>
                    <p
                        className="text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
                        style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-open-sans)' }}
                    >
                        Safari thrills, cultural wonders, coastal escapes, multi-day packages —
                        pick your dream tour and we'll handle everything. Booked instantly on WhatsApp.
                    </p>

                    {/* Quick jump links */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {tours.map(t => (
                            <a
                                key={t.id}
                                href={`#${t.id}`}
                                className="text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
                                style={{
                                    background: 'rgba(255,255,255,0.1)',
                                    color: 'white',
                                    border: '1px solid rgba(255,255,255,0.15)',
                                    fontFamily: 'var(--font-open-sans)',
                                }}
                            >
                                {t.title}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Tour Cards ── */}
            <section className="max-w-5xl mx-auto px-6 py-16 flex flex-col gap-10">
                {tours.map((tour, i) => (
                    <TourCard key={tour.id} tour={tour} index={i} />
                ))}
            </section>

            {/* ── Popular Destinations ── */}
            <section className="py-16" style={{ background: 'white' }}>
                <div className="max-w-5xl mx-auto px-6">
                    <div
                        ref={destRef}
                        className="text-center mb-10 transition-all duration-700"
                        style={{ opacity: destInView ? 1 : 0, transform: destInView ? 'translateY(0)' : 'translateY(24px)' }}
                    >
                        <span
                            className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
                            style={{ background: 'rgba(26,61,110,0.08)', color: 'var(--brand-navy)', fontFamily: 'var(--font-open-sans)' }}
                        >
                            Destinations
                        </span>
                        <h2
                            className="text-3xl md:text-4xl font-bold"
                            style={{ fontFamily: 'var(--font-spinnaker)', color: 'var(--brand-text)' }}
                        >
                            Popular Places We Take You
                        </h2>
                        <p
                            className="text-sm mt-3 max-w-lg mx-auto"
                            style={{ color: 'var(--brand-text-muted)', fontFamily: 'var(--font-open-sans)' }}
                        >
                            These are just a few favourites — we go anywhere in Sri Lanka.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {destinations.map((d, i) => (
                            <a
                                key={d.name}
                                href={waLink(`Hi! I'd like to visit ${d.name} in Sri Lanka. Can you help me plan this?`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col items-center text-center p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                                style={{
                                    border: '1px solid rgba(0,0,0,0.07)',
                                    background: 'var(--brand-gray)',
                                    opacity: destInView ? 1 : 0,
                                    transform: destInView ? 'translateY(0)' : 'translateY(20px)',
                                    transitionDelay: `${i * 60}ms`,
                                    transitionDuration: '600ms',
                                }}
                            >
                                <span className="text-3xl mb-2">{d.emoji}</span>
                                <h3
                                    className="text-sm font-bold mb-0.5"
                                    style={{ fontFamily: 'var(--font-spinnaker)', color: 'var(--brand-text)' }}
                                >
                                    {d.name}
                                </h3>
                                <p
                                    className="text-xs"
                                    style={{ color: 'var(--brand-text-muted)', fontFamily: 'var(--font-open-sans)' }}
                                >
                                    {d.desc}
                                </p>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Bottom CTA ── */}
            <section className="py-16 px-6">
                <div
                    className="max-w-3xl mx-auto rounded-3xl p-10 text-center"
                    style={{ background: 'linear-gradient(135deg, #001f40, #003466)' }}
                >
                    <div className="text-4xl mb-4">🌴</div>
                    <h2
                        className="text-2xl md:text-3xl font-bold text-white mb-3"
                        style={{ fontFamily: 'var(--font-spinnaker)' }}
                    >
                        Not sure which tour is right for you?
                    </h2>
                    <p
                        className="text-sm mb-8 max-w-md mx-auto"
                        style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'var(--font-open-sans)' }}
                    >
                        Tell us your travel dates, group size, and interests — we'll recommend
                        the perfect tour and handle everything from there.
                    </p>

                    <a
                        href={waLink("Hi! I'd like to plan a trip to Sri Lanka with Down South Travel & Tours. Can you help me choose the right tour?")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 font-bold text-sm px-8 py-4 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        style={{ background: 'var(--brand-gold)', color: '#001f40', fontFamily: 'var(--font-open-sans)' }}
                    >
                        <WaIcon className="h-5 w-5" />
                        Chat with Us on WhatsApp
                    </a>
                </div>
            </section>

        </main>
    )
}