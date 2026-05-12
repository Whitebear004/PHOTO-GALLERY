import type { CSSProperties } from 'react'
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useParams,
} from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import './App.css'

type Variant = {
  id: string
  label: string
  mark: string
  eyebrow: string
  title: string
  description: string
  mode: string
  accent: string
  images: string[]
  stats: string[]
  services: string[]
  location: string
  date: string
}

const variants: Variant[] = [
  {
    id: 'classic',
    label: 'Atelier Classic',
    mark: 'maison lune',
    eyebrow: 'European elopements and intimate weddings',
    title:
      'Wedding photography for the fearless, the open-minded and the adventurous.',
    description:
      'A refined classical direction with ivory space, delicate serif type, mountain romance, and a quiet editorial rhythm for couples who want the day to feel like a private film.',
    mode: 'classical',
    accent: '#f8f0c8',
    images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1494955870715-979ca4f13bf0?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1200&q=85',
    ],
    stats: ['2026 and 2027 books open', 'Dolomites, Como, Provence', 'Film inspired edits'],
    services: ['Elopements + micro weddings', 'Destination weddings', 'Adventure sessions'],
    location: '46°48’N - 9°15’E',
    date: 'Laax, Switzerland / April 2026',
  },
  {
    id: 'nocturne',
    label: 'Nocturne Studio',
    mark: 'black tide',
    eyebrow: 'Fashion weddings, music nights, cinematic vows',
    title: 'After-dark romance with a flash of danger.',
    description:
      'A dark, glossy campaign-style portfolio with cyan light, oversized type, video cards, and moody motion for photographers who work in clubs, streets, and stormy coastlines.',
    mode: 'cinematic',
    accent: '#55e9ff',
    images: [
      'https://images.unsplash.com/photo-1506634572416-48cdfe530110?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1516575150278-77136aed6920?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85',
    ],
    stats: ['12 cover stories', 'Low-light specialist', 'Editorial direction'],
    services: ['Flash portraits', 'Midnight receptions', 'Motion stills'],
    location: '59°56’N - 30°18’E',
    date: 'Northern nights / Winter 2026',
  },
  {
    id: 'field',
    label: 'Field Notes',
    mark: 'north ledger',
    eyebrow: 'Travel, documentary weddings, place studies',
    title: 'Stories gathered like coordinates in a weathered field journal.',
    description:
      'An earthy, documentary direction with location notes, soft greens, layered images, and tactile editorial pages for photographers who build trust through observation.',
    mode: 'documentary',
    accent: '#d7b36a',
    images: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1200&q=85',
    ],
    stats: ['41 locations', 'Long-form essays', 'Editorial licensing'],
    services: ['Travel weddings', 'Family archives', 'Destination guides'],
    location: '64°08’N - 21°56’W',
    date: 'Iceland route / July 2026',
  },
  {
    id: 'minimal',
    label: 'White Room',
    mark: 'still house',
    eyebrow: 'Quiet weddings, architecture, refined campaigns',
    title: 'A measured portfolio where every image gets its own silence.',
    description:
      'A restrained off-white editorial system with architectural spacing, thin rules, and slow reveals for photographers whose work is clean, spare, and intentional.',
    mode: 'minimal',
    accent: '#4c5b4d',
    images: [
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',
    ],
    stats: ['Fine art delivery', 'Architecture-led layouts', 'Calm client portal'],
    services: ['Civil ceremonies', 'Design hotels', 'Object studies'],
    location: '45°26’N - 12°20’E',
    date: 'Venice / October 2026',
  },
  {
    id: 'pop',
    label: 'Color Flash',
    mark: 'flash atlas',
    eyebrow: 'Adventure, festivals, social-first stories',
    title: 'Time to travel, chase the charge, and make the gallery move.',
    description:
      'A saturated travel campaign with bright cyan accents, stacked tour cards, video tiles, and punchy micro-interactions for high-energy photographers.',
    mode: 'travel',
    accent: '#4de8ff',
    images: [
      'https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=85',
    ],
    stats: ['Live galleries', 'Social edits', 'Adventure campaigns'],
    services: ['Festival coverage', 'Travel couples', 'Launch content'],
    location: '51°10’N - 115°34’W',
    date: 'Rocky route / September 2026',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/classic" replace />} />
      <Route path="/:variantId" element={<PortfolioPreview />} />
      <Route path="*" element={<Navigate to="/classic" replace />} />
    </Routes>
  )
}

function PortfolioPreview() {
  const { variantId } = useParams()
  const active =
    variants.find((variant) => variant.id === variantId) ?? variants[0]
  const accentStyle = { '--accent': active.accent } as CSSProperties
  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, 120])
  const heroScale = useTransform(scrollYProgress, [0, 0.35], [1, 1.08])

  return (
    <main className={`portfolio portfolio-${active.id}`} style={accentStyle}>
      <header className="site-header">
        <a className="booking-pill" href="mailto:studio@example.com">
          Now taking bookings for 2026 and 2027
        </a>
        <NavLink className="brand" to={`/${active.id}`} aria-label={active.mark}>
          {active.mark}
        </NavLink>
        <nav className="variant-nav" aria-label="Portfolio design variants">
          {variants.map((variant) => (
            <NavLink
              key={variant.id}
              className={({ isActive }) => (isActive ? 'active' : '')}
              to={`/${variant.id}`}
            >
              {variant.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <section className="hero-section">
        <motion.img
          className="hero-image"
          src={active.images[0]}
          alt=""
          style={{ y: heroY, scale: heroScale }}
        />
        <div className="hero-shade" />
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p>{active.eyebrow}</p>
          <h1>{active.title}</h1>
        </motion.div>
        <a className="scroll-cue" href="#services">Scroll</a>
      </section>

      <section className="services-section" id="services">
        <motion.figure
          className="feature-image"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-120px' }}
          variants={reveal}
          transition={{ duration: 0.75 }}
        >
          <img src={active.images[1]} alt="" />
        </motion.figure>
        <div className="service-list">
          {active.services.map((service, index) => (
            <motion.article
              key={service}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={reveal}
              transition={{ duration: 0.65, delay: index * 0.08 }}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h2>{service}</h2>
              <p>
                {index === 0
                  ? 'For couples planning an intimate, intentional celebration away from expectation.'
                  : index === 1
                    ? 'Local and destination coverage shaped around landscape, timing, and light.'
                    : 'For sessions that feel more like a memory in motion than a pose list.'}
              </p>
              <a href="mailto:studio@example.com">Explore more</a>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <motion.div
          className="portrait-stack"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={reveal}
          transition={{ duration: 0.75 }}
        >
          <img src={active.images[2]} alt="" />
          <img src={active.images[3]} alt="" />
        </motion.div>
        <motion.div
          className="about-copy"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={reveal}
          transition={{ duration: 0.75, delay: 0.12 }}
        >
          <h2>Hi there!</h2>
          <p>{active.description}</p>
          <p>
            The site direction is built for a photographer who wants atmosphere
            first: generous image scale, quiet navigation, and a voice that
            feels personal without losing editorial polish.
          </p>
          <a href="mailto:studio@example.com">More about me</a>
        </motion.div>
      </section>

      <section className="travel-section">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
          transition={{ duration: 0.75 }}
        >
          Upcoming travels
        </motion.h2>
        <div className="travel-grid">
          <motion.img
            src={active.images[4]}
            alt=""
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.8 }}
          />
          <motion.div
            className="coordinates"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p>{active.location}</p>
            <h3>{active.date}</h3>
            <span>Limited bookings available</span>
          </motion.div>
        </div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="section-heading">
          <p>{active.mode} gallery</p>
          <h2>Selected frames</h2>
        </div>
        <div className="masonry-gallery">
          {active.images.concat(active.images.slice(1, 4)).map((image, index) => (
            <motion.figure
              key={`${image}-${index}`}
              className={index % 3 === 0 ? 'tall' : ''}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: (index % 4) * 0.06 }}
            >
              <img src={image} alt="" />
              <figcaption>{String(index + 1).padStart(2, '0')}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className="video-section">
        <div>
          <p>Watch the film</p>
          <h2>Discover the world in a new way.</h2>
          <span>
            Hover the cards, follow the route, and imagine each preview as a
            fully scrollable photographer home page.
          </span>
        </div>
        <div className="video-grid">
          {active.images.slice(1).map((image, index) => (
            <motion.button
              key={image}
              type="button"
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label={`Play film ${index + 1}`}
            >
              <img src={image} alt="" />
              <span>Play</span>
            </motion.button>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <p>{active.mark}</p>
        <div>
          {active.stats.map((stat) => (
            <span key={stat}>{stat}</span>
          ))}
        </div>
      </footer>
    </main>
  )
}

export default App
