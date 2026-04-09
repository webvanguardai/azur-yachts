'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useState } from 'react'

/* ─── Image URLs (all verified 200 OK) ─── */
const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1920&q=80',
  yacht1: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=1200&q=80',
  yacht2: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80',
  yacht3: 'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=1200&q=80',
  sunset: 'https://images.unsplash.com/photo-1559599238-308793637427?w=1200&q=80',
  party: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1200&q=80',
  corporate: 'https://images.unsplash.com/photo-1517260739337-6799d239ce83?w=1200&q=80',
  overnight: 'https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?w=1200&q=80',
}

const WHATSAPP_URL = 'https://wa.me/971585324519?text=Hi%2C%20I%27d%20like%20to%20book%20a%20yacht%20charter%20with%20Azur%20Yachts'

/* ─── Data ─── */
const fleet = [
  {
    name: 'Azur 55',
    length: '55 ft',
    capacity: '15 guests',
    price: 'From AED 1,200/hour',
    image: IMAGES.yacht1,
    desc: 'Perfect for intimate gatherings and sunset cruises along the Dubai coastline.',
  },
  {
    name: 'Azur 72',
    length: '72 ft',
    capacity: '25 guests',
    price: 'From AED 2,500/hour',
    image: IMAGES.yacht2,
    desc: 'Our most popular charter — spacious decks, premium bar, and a jacuzzi on the flybridge.',
  },
  {
    name: 'Azur 95',
    length: '95 ft',
    capacity: '40 guests',
    price: 'From AED 5,000/hour',
    image: IMAGES.yacht3,
    desc: 'The flagship experience. Four decks, a private chef, and the Dubai skyline as your backdrop.',
  },
]

const experiences = [
  {
    title: 'Sunset Cruise',
    desc: 'Watch the Dubai skyline turn gold as you sail past Palm Jumeirah and the Burj Al Arab.',
    image: IMAGES.sunset,
    icon: '🌅',
  },
  {
    title: 'Private Party',
    desc: 'Birthday celebrations, proposals, and milestone events with a dedicated crew and DJ setup.',
    image: IMAGES.party,
    icon: '🥂',
  },
  {
    title: 'Corporate Charter',
    desc: 'Impress clients and reward teams with an unforgettable waterfront experience.',
    image: IMAGES.corporate,
    icon: '💼',
  },
  {
    title: 'Overnight Stay',
    desc: 'Fall asleep to the sound of the Arabian Gulf and wake up to sunrise over the marina.',
    image: IMAGES.overnight,
    icon: '🌙',
  },
]

const stats = [
  { number: '10+', label: 'Years Experience' },
  { number: '50+', label: 'Premium Yachts' },
  { number: '5,000+', label: 'Happy Guests' },
  { number: '5.0', label: 'Star Rating' },
]

const steps = [
  { step: '01', title: 'Choose Your Yacht', desc: 'Browse our fleet and select the perfect vessel for your occasion, size, and style.' },
  { step: '02', title: 'Confirm & Pay', desc: 'Lock in your date with a simple booking process. Flexible payment options available.' },
  { step: '03', title: 'Set Sail', desc: 'Arrive at Dubai Marina, board your yacht, and let our captain handle the rest.' },
]

const testimonials = [
  {
    name: 'Sarah Al Maktoum',
    role: 'Dubai Resident',
    text: 'We booked the Azur 72 for my husband\'s birthday. The crew was impeccable, the yacht was spotless, and the sunset views were beyond anything we imagined. Already planning our next charter.',
    rating: 5,
  },
  {
    name: 'James Hartley',
    role: 'Expat, DIFC',
    text: 'Used Azur Yachts for a client entertainment event. The professionalism from booking to disembarkation was first-class. Our clients were thoroughly impressed — deal closed the next week.',
    rating: 5,
  },
  {
    name: 'Fatima Rashid',
    role: 'Dubai Marina Resident',
    text: 'I\'ve tried several yacht companies in Dubai and Azur is on another level. The attention to detail — from the welcome drinks to the personalized playlist — makes all the difference.',
    rating: 5,
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function HomePage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus('sending')
    const form = e.currentTarget
    try {
      const res = await fetch('https://formspree.io/f/xjkvpzge', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setFormStatus('sent')
        form.reset()
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <>
      {/* ═══════════ HEADER ═══════════ */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-navy-900/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 border border-gold/50 flex items-center justify-center">
              <span className="text-gold font-serif text-lg font-bold">A</span>
            </div>
            <span className="font-display font-bold text-white text-lg tracking-wider uppercase">Azur<span className="text-gold">.</span></span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#fleet" className="text-white/60 hover:text-gold transition-colors text-sm font-body uppercase tracking-wider">Fleet</a>
            <a href="#experiences" className="text-white/60 hover:text-gold transition-colors text-sm font-body uppercase tracking-wider">Experiences</a>
            <a href="#about" className="text-white/60 hover:text-gold transition-colors text-sm font-body uppercase tracking-wider">About</a>
            <a href="#contact" className="text-white/60 hover:text-gold transition-colors text-sm font-body uppercase tracking-wider">Contact</a>
          </nav>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !py-3 !px-6 !text-xs"
          >
            Book Now
          </a>
        </div>
      </header>

      <main>
        {/* ═══════════ HERO ═══════════ */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0">
            <Image
              src={IMAGES.hero}
              alt="Luxury yacht sailing in Dubai waters at sunset"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/50 to-navy-950/90" />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="section-label mb-6">Dubai Marina — Private Yacht Charter</p>
              <h1 className="font-display font-black text-5xl md:text-7xl lg:text-9xl text-white uppercase leading-[0.9] mb-4">
                Dubai<br />
                <span className="font-serif italic text-gold normal-case font-normal">by Sea</span>
              </h1>
              <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-body leading-relaxed">
                Luxury private yacht charters departing daily from Dubai Marina. Sunset cruises, celebrations, corporate events — curated to perfection.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#fleet" className="btn-primary">
                  View Our Fleet
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline !border-white/20 !text-white hover:!border-gold hover:!text-gold"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  WhatsApp Us
                </a>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-px h-16 bg-gradient-to-b from-gold/0 to-gold/50" />
          </motion.div>
        </section>

        {/* ═══════════ FLEET ═══════════ */}
        <section id="fleet" className="py-24 md:py-32 px-6 md:px-12 bg-navy-950">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeUp} className="mb-16">
              <div className="gold-line mb-6" />
              <p className="section-label mb-4">Our Fleet</p>
              <h2 className="font-display font-black text-4xl md:text-6xl text-white uppercase leading-tight">
                Three classes of<br />
                <span className="font-serif italic text-gold normal-case font-normal">unforgettable.</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {fleet.map((yacht, i) => (
                <motion.div
                  key={yacht.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="group bg-navy-800/50 border border-white/5 overflow-hidden hover:border-gold/20 transition-all duration-500"
                >
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={yacht.image}
                      alt={`${yacht.name} luxury yacht charter Dubai`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-gold text-xs uppercase tracking-widest font-body font-semibold">{yacht.price}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-black text-2xl text-white uppercase mb-2">{yacht.name}</h3>
                    <div className="flex gap-4 mb-4">
                      <span className="text-white/40 text-sm font-body">{yacht.length}</span>
                      <span className="text-white/40 text-sm font-body">•</span>
                      <span className="text-white/40 text-sm font-body">{yacht.capacity}</span>
                    </div>
                    <p className="text-white/50 text-sm font-body leading-relaxed mb-6">{yacht.desc}</p>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold text-sm font-body font-semibold uppercase tracking-wider hover:text-gold-light transition-colors inline-flex items-center gap-2"
                    >
                      Enquire Now <span className="text-lg">→</span>
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ EXPERIENCES ═══════════ */}
        <section id="experiences" className="py-24 md:py-32 px-6 md:px-12 bg-navy-900 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeUp} className="mb-16">
              <div className="gold-line mb-6" />
              <p className="section-label mb-4">Experiences</p>
              <h2 className="font-display font-black text-4xl md:text-6xl text-white uppercase leading-tight">
                Every voyage,<br />
                <span className="font-serif italic text-gold normal-case font-normal">tailor-made.</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative h-80 overflow-hidden cursor-pointer"
                >
                  <Image
                    src={exp.image}
                    alt={`${exp.title} yacht experience Dubai`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-navy-950/20 group-hover:from-navy-950/95 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className="text-3xl mb-3 block">{exp.icon}</span>
                    <h3 className="font-display font-black text-2xl text-white uppercase mb-2">{exp.title}</h3>
                    <p className="text-white/50 text-sm font-body leading-relaxed max-w-md">{exp.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ WHY US / STATS ═══════════ */}
        <section id="about" className="py-24 md:py-32 px-6 md:px-12 bg-navy-950 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-20">
              <div className="gold-line mb-6 mx-auto" />
              <p className="section-label mb-4">Why Azur</p>
              <h2 className="font-display font-black text-4xl md:text-6xl text-white uppercase leading-tight">
                Dubai&apos;s most trusted<br />
                <span className="font-serif italic text-gold normal-case font-normal">yacht charter.</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="text-center p-8 border border-white/5 hover:border-gold/20 transition-colors duration-300"
                >
                  <span className="font-display font-black text-4xl md:text-5xl text-gold block mb-2">{stat.number}</span>
                  <span className="text-white/40 text-sm font-body uppercase tracking-wider">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ HOW IT WORKS ═══════════ */}
        <section className="py-24 md:py-32 px-6 md:px-12 bg-navy-900 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-20">
              <div className="gold-line mb-6 mx-auto" />
              <p className="section-label mb-4">How It Works</p>
              <h2 className="font-display font-black text-4xl md:text-6xl text-white uppercase leading-tight">
                Three steps to<br />
                <span className="font-serif italic text-gold normal-case font-normal">paradise.</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {steps.map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="text-center"
                >
                  <span className="font-display font-black text-7xl text-gold/15 block mb-4">{item.step}</span>
                  <h3 className="font-display font-black text-xl text-white uppercase mb-3">{item.title}</h3>
                  <p className="text-white/40 text-sm font-body leading-relaxed max-w-xs mx-auto">{item.desc}</p>
                  {i < steps.length - 1 && (
                    <div className="hidden md:block mt-8">
                      <span className="text-gold/30 text-2xl">→</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ TESTIMONIALS ═══════════ */}
        <section className="py-24 md:py-32 px-6 md:px-12 bg-navy-950 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-20">
              <div className="gold-line mb-6 mx-auto" />
              <p className="section-label mb-4">Testimonials</p>
              <h2 className="font-display font-black text-4xl md:text-6xl text-white uppercase leading-tight">
                What our guests<br />
                <span className="font-serif italic text-gold normal-case font-normal">are saying.</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-navy-800/30 border border-white/5 p-8 hover:border-gold/10 transition-colors duration-300"
                >
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-white/60 text-sm font-body leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <p className="text-white font-display font-bold text-sm uppercase">{t.name}</p>
                    <p className="text-white/30 text-xs font-body">{t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ CONTACT / BOOK ═══════════ */}
        <section id="contact" className="py-24 md:py-32 px-6 md:px-12 bg-navy-900 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-20">
              <div className="gold-line mb-6 mx-auto" />
              <p className="section-label mb-4">Book Your Charter</p>
              <h2 className="font-display font-black text-4xl md:text-6xl text-white uppercase leading-tight">
                Ready to<br />
                <span className="font-serif italic text-gold normal-case font-normal">set sail?</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-white/40 text-xs font-body uppercase tracking-wider block mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="w-full bg-navy-800/50 border border-white/10 px-4 py-3 text-white font-body text-sm focus:border-gold/50 focus:outline-none transition-colors"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="text-white/40 text-xs font-body uppercase tracking-wider block mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full bg-navy-800/50 border border-white/10 px-4 py-3 text-white font-body text-sm focus:border-gold/50 focus:outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-white/40 text-xs font-body uppercase tracking-wider block mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        className="w-full bg-navy-800/50 border border-white/10 px-4 py-3 text-white font-body text-sm focus:border-gold/50 focus:outline-none transition-colors"
                        placeholder="+971 5X XXX XXXX"
                      />
                    </div>
                    <div>
                      <label className="text-white/40 text-xs font-body uppercase tracking-wider block mb-2">Guests</label>
                      <input
                        type="number"
                        name="guests"
                        min="1"
                        max="100"
                        className="w-full bg-navy-800/50 border border-white/10 px-4 py-3 text-white font-body text-sm focus:border-gold/50 focus:outline-none transition-colors"
                        placeholder="Number of guests"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-white/40 text-xs font-body uppercase tracking-wider block mb-2">Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      className="w-full bg-navy-800/50 border border-white/10 px-4 py-3 text-white font-body text-sm focus:border-gold/50 focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your event, preferred date, and yacht preference..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="btn-primary w-full disabled:opacity-50"
                  >
                    {formStatus === 'sending' ? 'Sending...' : formStatus === 'sent' ? 'Message Sent ✓' : 'Send Enquiry'}
                  </button>
                  {formStatus === 'error' && (
                    <p className="text-red-400 text-sm font-body">Something went wrong. Please try WhatsApp instead.</p>
                  )}
                </form>
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div className="w-full h-80 border border-white/5 overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14441.148434!2d55.131283!3d25.080000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b5402c126e3%3A0xb9511e6655c46d7c!2sDubai%20Marina!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.3) brightness(0.6)' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Azur Yachts - Dubai Marina Location"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-navy-800/30 border border-white/5 p-6">
                    <p className="text-white/40 text-xs font-body uppercase tracking-wider mb-2">Location</p>
                    <p className="text-white font-body text-sm">Dubai Marina, Dubai, UAE</p>
                  </div>
                  <div className="bg-navy-800/30 border border-white/5 p-6">
                    <p className="text-white/40 text-xs font-body uppercase tracking-wider mb-2">Hours</p>
                    <p className="text-white font-body text-sm">Daily: 8:00 AM – 10:00 PM</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══════════ FOOTER ═══════════ */}
        <footer className="py-16 px-6 md:px-12 bg-navy-950 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              {/* Brand */}
              <div className="md:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 border border-gold/50 flex items-center justify-center">
                    <span className="text-gold font-serif text-lg font-bold">A</span>
                  </div>
                  <span className="font-display font-bold text-white text-lg tracking-wider uppercase">Azur<span className="text-gold">.</span></span>
                </div>
                <p className="text-white/40 font-body text-sm leading-relaxed max-w-sm mb-6">
                  Dubai&apos;s premier luxury yacht charter service. Departing daily from Dubai Marina for unforgettable private cruises, celebrations, and corporate events.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold text-sm font-body font-semibold uppercase tracking-wider hover:text-gold-light transition-colors inline-flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  +971 58 532 4519
                </a>
              </div>

              {/* Quick Links */}
              <div>
                <p className="text-white/30 text-xs font-body uppercase tracking-widest mb-6">Quick Links</p>
                <div className="space-y-3">
                  <a href="#fleet" className="text-white/50 hover:text-gold text-sm font-body transition-colors block">Our Fleet</a>
                  <a href="#experiences" className="text-white/50 hover:text-gold text-sm font-body transition-colors block">Experiences</a>
                  <a href="#about" className="text-white/50 hover:text-gold text-sm font-body transition-colors block">About Us</a>
                  <a href="#contact" className="text-white/50 hover:text-gold text-sm font-body transition-colors block">Contact</a>
                </div>
              </div>

              {/* Contact */}
              <div>
                <p className="text-white/30 text-xs font-body uppercase tracking-widest mb-6">Contact</p>
                <div className="space-y-3">
                  <p className="text-white/50 text-sm font-body">Dubai Marina, Dubai, UAE</p>
                  <a href="mailto:hello@webvanguard.co" className="text-white/50 hover:text-gold text-sm font-body transition-colors block">hello@webvanguard.co</a>
                  <a href="https://webvanguard.co" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-gold text-sm font-body transition-colors block">webvanguard.co</a>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/20 text-xs font-body">© 2024 Azur Yachts. All rights reserved.</p>
              <p className="text-white/20 text-xs font-body">
                Website by{' '}
                <a href="https://webvanguard.co" target="_blank" rel="noopener noreferrer" className="text-gold/40 hover:text-gold transition-colors">
                  Web Vanguard
                </a>
              </p>
            </div>
          </div>
        </footer>
      </main>

      {/* ═══════════ FLOATING WHATSAPP ═══════════ */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:scale-110 transition-transform duration-300"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </>
  )
}
