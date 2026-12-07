import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Compass, House, MapPin, MoveUpRight, ShieldCheck, Sparkles } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import LazyHouseScene from './components/LazyHouseScene'
import PropertyCard from './components/PropertyCard'
import { formatPrice, properties } from './data/properties'

const pageMotion = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, ease: 'easeOut' } }
function Page({ children, className = '' }) {
  return <motion.main className={className} {...pageMotion}>{children}</motion.main>
}
function SectionHeading({ eyebrow, title, copy, link, to = '/explore' }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div><div className="section-heading-right"><p>{copy}</p>{link && <Link className="text-link" to={to}>{link}<ArrowUpRight size={15} /></Link>}</div></div>
}

function HomePage({ favorites, onToggleFavorite }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  function search(event) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (type) params.set('type', type)
    navigate(`/explore?${params.toString()}`)
  }
  return (
    <Page className="home-page">
      <section className="hero-section">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> A more thoughtful way home</div><h1>Find a place<br />to <em>feel</em> at home.</h1><p>Beautifully considered homes for the way you want to live. A little less searching, a lot more finding.</p><div className="hero-buttons"><Link to="/explore" className="button button-dark">Explore homes <ArrowUpRight size={15} /></Link><a href="#featured" className="quiet-link">Discover our collection <ArrowDown size={14} /></a></div><div className="hero-proof"><div className="avatar-stack" aria-hidden="true"><span>J</span><span>M</span><span>A</span><span>+</span></div><p><strong>4.9 / 5</strong><br />from 280+ happy homeowners</p></div></div>
        <div className="hero-visual"><div className="hero-image"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90" alt="Sunlit modern home with warm natural finishes" fetchPriority="high" /><div className="image-wash" /></div><div className="hero-image-label"><span>01 / 06</span><span>Palm Springs, California</span></div><div className="floating-property"><span className="floating-kicker">A home to come back to</span><div><strong>Casa Sole</strong><span>$2,450,000</span></div><span className="floating-details">4 beds <i /> 3 baths <i /> 2,840 sq ft</span></div><span className="hero-vertical-note">SELECTED HOMES · CALIFORNIA</span></div>
      </section>
      <form className="search-panel" onSubmit={search}>
        <label className="search-field search-location"><span>Find your place</span><div><MapPin size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="City, neighborhood, or home name" /></div></label>
        <label className="search-field search-type"><span>Property type</span><div><House size={16} /><select value={type} onChange={(event) => setType(event.target.value)}><option value="">All homes</option><option>House</option><option>Villa</option><option>Estate</option><option>Cottage</option></select><ChevronDown size={14} /></div></label>
        <button className="button button-olive search-submit" type="submit">Find a home <ArrowRight size={15} /></button>
      </form>
      <section className="featured-section section-wrap" id="featured"><SectionHeading eyebrow="A few good places" title={<>Homes with a<br className="desktop-break" /> point of view.</>} copy="A small collection, carefully chosen. Each one has a story worth stepping into." link="View all homes" /><div className="property-grid">{properties.slice(0, 3).map((property, index) => <PropertyCard key={property.id} property={property} favorites={favorites} onToggleFavorite={onToggleFavorite} index={index} />)}</div></section>
      <section className="experience-section"><div className="experience-copy"><span className="eyebrow eyebrow-light">Make it yours, before you arrive</span><h2>Walk through.<br /><em>Look closer.</em></h2><p>See how the light moves. Get a feel for the space. Take your time exploring this original 3D home model — it’s all yours to discover.</p><div className="experience-note"><span className="experience-note-icon"><Compass size={17} /></span><span>Drag to rotate <i /> Scroll to zoom</span></div><Link className="button button-outline" to={`/property/${properties[0].id}`}>Explore this home <ArrowUpRight size={15} /></Link></div><div className="experience-canvas"><div className="canvas-kicker"><span>INTERACTIVE MODEL</span><span>01 — CASA SOLE</span></div><LazyHouseScene /><div className="canvas-caption"><span>A study in quiet simplicity</span><span>PALM SPRINGS, CA</span></div></div></section>
      <section className="categories-section section-wrap"><SectionHeading eyebrow="Find your kind of home" title={<>A place for your<br className="desktop-break" /> next chapter.</>} copy="Different ways to live, one thoughtful standard. Find a space that feels like you." /><div className="category-grid">{[{ name: 'Modern villas', count: '02 homes', type: 'Villa', image: 'photo-1600607687939-ce8a6c25118c' }, { name: 'Quiet retreats', count: '01 home', type: 'Cottage', image: 'photo-1600566753086-00f18fb6b3ea' }, { name: 'Family houses', count: '02 homes', type: 'House', image: 'photo-1600607687920-4e2a09cf159d' }].map((category, index) => <Link to={`/explore?type=${category.type}`} className={`category-card category-${index + 1}`} key={category.name}><img src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=1000&q=80`} alt="" loading="lazy" /><span className="category-count">{category.count}</span><span className="category-label"><span>{category.name}</span><MoveUpRight size={17} /></span></Link>)}</div></section>
      <section className="values-section"><div className="values-intro"><span className="eyebrow">Good homes, good people</span><h2>More than a<br /><em>key exchange.</em></h2><p>Finding home should feel personal. We bring care, local knowledge, and a little more intention to every step.</p><Link className="text-link" to="/about">Get to know us <ArrowUpRight size={15} /></Link></div><div className="value-list"><article><span className="value-icon"><Sparkles size={18} /></span><div><span>01 — Thoughtful by nature</span><h3>Fewer homes. Better considered.</h3><p>Every property is handpicked for its character, craft, and the life it makes possible.</p></div></article><article><span className="value-icon"><ShieldCheck size={18} /></span><div><span>02 — Here when it matters</span><h3>Real people, right beside you.</h3><p>From the first viewing to the final signature, you’ll always know who to call.</p></div></article><article><span className="value-icon"><Compass size={18} /></span><div><span>03 — Local, down to earth</span><h3>We know the place, not just the price.</h3><p>Neighborhood insight and honest guidance, rooted in the communities we serve.</p></div></article></div></section>
      <section className="quote-section section-wrap"><span className="eyebrow">Kind words, good people</span><div className="quote-mark">“</div><blockquote>They didn’t just help us find a house. They helped us find <em>our place</em> in the world.</blockquote><div className="quote-credit"><span className="quote-avatar">E</span><span><strong>Emma & James R.</strong><br />Found their home in Ojai</span></div><div className="quote-controls"><span className="quote-count">01 <i /> 03</span><span className="quote-stars">★★★★★</span></div></section>
      <section className="cta-section"><div className="cta-image"><img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85" alt="Warm contemporary home at golden hour" loading="lazy" /></div><div className="cta-content"><span className="eyebrow eyebrow-light">Your next chapter starts here</span><h2>Ready to find<br /><em>your somewhere?</em></h2><p>Tell us what home means to you. We’ll take it from there.</p><Link to="/contact" className="button button-cream">Let’s find your place <ArrowUpRight size={15} /></Link></div></section>
    </Page>
  )
}

function ExplorePage({ favorites, onToggleFavorite }) {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [type, setType] = useState(searchParams.get('type') || '')
  const [maxPrice, setMaxPrice] = useState('')
  const [sort, setSort] = useState('featured')
  const filtered = useMemo(() => {
    const result = properties.filter((property) => {
      const matchesQuery = `${property.name} ${property.location}`.toLowerCase().includes(query.toLowerCase())
      return matchesQuery && (!type || property.type === type) && (!maxPrice || property.price <= Number(maxPrice))
    })
    if (sort === 'price-low') result.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price)
    return result
  }, [query, type, maxPrice, sort])
  return <Page className="explore-page"><section className="page-intro"><div className="eyebrow"><span className="eyebrow-dot" /> A collection of good places</div><h1>Find your<br /><em>somewhere.</em></h1><p>Thoughtful homes, chosen for the way they make you feel. Take a look around.</p><span className="intro-index">CALIFORNIA · 2025</span></section><section className="explore-content"><div className="explore-toolbar"><div className="explore-search"><MapPin size={16} /><input aria-label="Search by city, neighborhood, or home name" placeholder="Search places or homes" value={query} onChange={(event) => setQuery(event.target.value)} /></div><label className="filter-control"><span>Type</span><select value={type} onChange={(event) => setType(event.target.value)}><option value="">All types</option><option>House</option><option>Villa</option><option>Estate</option><option>Cottage</option></select><ChevronDown size={14} /></label><label className="filter-control"><span>Max price</span><select value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)}><option value="">Any price</option><option value="2000000">Under $2M</option><option value="3000000">Under $3M</option><option value="4000000">Under $4M</option><option value="5000000">Under $5M</option></select><ChevronDown size={14} /></label><label className="filter-control sort-control"><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select><ChevronDown size={14} /></label></div><div className="results-heading"><span><strong>{filtered.length.toString().padStart(2, '0')}</strong> homes to explore</span><span>CURATED FOR YOU <span className="tiny-sun">✳</span></span></div>{filtered.length ? <div className="property-grid explore-grid">{filtered.map((property, index) => <PropertyCard key={property.id} property={property} favorites={favorites} onToggleFavorite={onToggleFavorite} index={index} />)}</div> : <div className="empty-state"><House size={25} /><h2>No homes found just yet.</h2><p>Try another search or clear a filter to see more places.</p><button className="button button-dark" onClick={() => { setQuery(''); setType(''); setMaxPrice('') }}>Clear filters</button></div>}</section></Page>
}

function SavedPage({ favorites, onToggleFavorite }) {
  const savedProperties = properties.filter((property) => favorites.includes(property.id))
  return <Page className="saved-page"><section className="page-intro"><div className="eyebrow"><span className="eyebrow-dot" /> Your considered collection</div><h1>Places to<br /><em>come back to.</em></h1><p>Your saved homes, all in one place. Take your time finding the one.</p></section><section className="explore-content">{savedProperties.length ? <><div className="results-heading"><span><strong>{savedProperties.length.toString().padStart(2, '0')}</strong> saved homes</span><span>KEPT CLOSE <span className="tiny-sun">✳</span></span></div><div className="property-grid explore-grid">{savedProperties.map((property, index) => <PropertyCard key={property.id} property={property} favorites={favorites} onToggleFavorite={onToggleFavorite} index={index} />)}</div></> : <div className="empty-state"><House size={25} /><h2>Your list is a blank canvas.</h2><p>Save a home that catches your eye and it’ll be waiting here.</p><Link className="button button-dark" to="/explore">Explore homes <ArrowUpRight size={15} /></Link></div>}</section></Page>
}

function PropertyPage({ favorites, onToggleFavorite }) {
  const { id } = useParams()
  const property = properties.find((item) => item.id === id)
  if (!property) return <NotFoundPage />
  const saved = favorites.includes(property.id)
  const related = properties.filter((item) => item.id !== property.id).slice(0, 3)
  return <Page className="detail-page"><div className="detail-back"><Link to="/explore">← Back to homes</Link><span>HOMES / {property.name.toUpperCase()}</span></div><section className="detail-gallery"><img className="detail-main-image" src={property.image} alt={`${property.name} exterior and living spaces`} /><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85" alt="Living room with natural finishes" loading="lazy" /><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85" alt="A quiet corner of the property" loading="lazy" /><span className="gallery-counter">01 / 03 <span>PHOTOGRAPHY · HEARTH & HAVEN</span></span></section><section className="detail-layout"><div className="detail-main"><div className="eyebrow"><span className="eyebrow-dot" /> {property.tag}</div><h1>{property.name}</h1><p className="detail-location"><MapPin size={15} />{property.location}</p><div className="detail-specs"><span><strong>{property.beds}</strong> bedrooms</span><i /><span><strong>{property.baths}</strong> bathrooms</span><i /><span><strong>{property.area.toLocaleString()}</strong> sq ft</span></div><div className="detail-description"><span className="eyebrow">A little about this place</span><p>{property.description}</p></div><div className="amenities"><span className="eyebrow">The thoughtful details</span><div>{property.amenities.map((amenity) => <span key={amenity}><Check size={14} />{amenity}</span>)}</div></div><div className="detail-model"><div><span className="eyebrow">Interactive architectural study</span><p>Drag to rotate and scroll to zoom. This original model is illustrative, not an exact representation of this listing.</p></div><div className="detail-model-scene"><LazyHouseScene /></div></div></div><aside className="inquiry-card"><span className="eyebrow">A home that could be yours</span><strong className="detail-price">{formatPrice(property.price)}</strong><span className="price-note">Thoughtfully priced. Never rushed.</span><Link to="/contact" className="button button-dark inquiry-button">Ask about this home <ArrowUpRight size={15} /></Link><button className={`detail-save ${saved ? 'is-saved' : ''}`} onClick={() => onToggleFavorite(property.id)} aria-pressed={saved}><span><span className="heart-symbol">{saved ? '♥' : '♡'}</span> {saved ? 'Saved to your favorites' : 'Save this home'}</span><span>{saved ? 'SAVED' : 'SAVE'}</span></button><div className="agent-note"><span className="agent-avatar">H</span><span><strong>Here when you need us.</strong><br />A real person will get back to you.</span></div></aside></section><section className="related-section section-wrap"><SectionHeading eyebrow="A few more to love" title={<>Places with a<br /> similar feeling.</>} copy="The right home has a way of finding you." link="See all homes" /><div className="property-grid">{related.map((item, index) => <PropertyCard key={item.id} property={item} favorites={favorites} onToggleFavorite={onToggleFavorite} index={index} />)}</div></section></Page>
}

function AboutPage() {
  return <Page className="about-page"><section className="about-hero"><div><span className="eyebrow"><span className="eyebrow-dot" /> A little about us</span><h1>Home is more<br />than <em>an address.</em></h1><p>It’s the feeling you get when you walk through the door. We’re here to help you find it.</p><Link to="/explore" className="button button-dark">Meet the collection <ArrowUpRight size={15} /></Link></div><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1300&q=85" alt="Calm, welcoming contemporary home" /></section><section className="about-manifesto"><span className="eyebrow">Our point of view</span><h2>We believe the best homes aren’t just seen.<br />They’re <em>felt.</em></h2><p>Hearth & Haven began with a simple idea: finding a home deserves the same care as making one. So we built a small, human-first real estate practice around the things that matter — thoughtful spaces, honest conversations, and the kind of local knowledge you can’t get from a listing page.</p></section><section className="mission-grid"><article><span>01 / OUR MISSION</span><h3>Make finding home feel like coming home.</h3><p>We bring a softer touch to a big life decision: clear advice, personal care, and homes we’d love to live in ourselves.</p></article><article><span>02 / OUR VISION</span><h3>Better places make better lives.</h3><p>We imagine a real estate experience that puts people first — more rooted in community, more considered by design.</p></article></section><section className="about-image-band"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85" alt="A beautiful home nestled among trees" loading="lazy" /><span>THE GOOD LIFE, FOUND HERE · OJAI, CALIFORNIA</span></section><section className="about-closing"><div><span className="eyebrow">The way we work</span><h2>Human first.<br /><em>Always.</em></h2></div><div><p>We’re not here to show you everything. We’re here to listen, get to know what matters, and find the place that makes sense for the life you’re building.</p><Link to="/contact" className="text-link">Tell us what you’re looking for <ArrowUpRight size={15} /></Link></div></section></Page>
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const message = String(formData.get('message') || '').trim()
    if (!name || !email || !message) { setError('Please fill in each field before sending.'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email address.'); return }
    const subject = encodeURIComponent(`A note from ${name} — Hearth & Haven`)
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`)
    window.location.href = `mailto:hello@hearthandhaven.com?subject=${subject}&body=${body}`
    setError('')
    setSubmitted(true)
    event.currentTarget.reset()
  }
  return <Page className="contact-page"><section className="contact-intro"><span className="eyebrow"><span className="eyebrow-dot" /> Start with a hello</span><h1>Let’s find your<br /><em>somewhere.</em></h1><p>Tell us a little about what you’re looking for. We’re good listeners.</p></section><section className="contact-layout"><div className="contact-details"><span className="eyebrow">A real person, just around the corner</span><a href="mailto:hello@hearthandhaven.com">hello@hearthandhaven.com <ArrowUpRight size={15} /></a><a href="tel:+13235550148">+1 (323) 555-0148 <ArrowUpRight size={15} /></a><div className="contact-address"><span>Come by for a coffee</span><p>1826 Sunset Boulevard<br />Los Angeles, CA 90026</p></div><div className="contact-hours"><span>Our door is open</span><p>Monday — Friday, 9am–6pm<br />Saturday, by appointment</p></div><div className="contact-portrait"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80" alt="Welcoming interiors at the Hearth & Haven studio" loading="lazy" /><span>OUR LITTLE CORNER OF LOS ANGELES</span></div></div><form className="contact-form" onSubmit={handleSubmit} noValidate><span className="eyebrow">Tell us what’s on your mind</span><label>Your name<input name="name" autoComplete="name" placeholder="How should we call you?" required /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label><label>A little more about it<textarea name="message" rows="4" placeholder="The place you have in mind, a question, or just a hello…" required /></label>{error && <p className="form-message form-error" role="alert">{error}</p>}{submitted && <p className="form-message form-success" role="status">Your email draft is ready in your mail app. We can’t wait to hear from you.</p>}<button className="button button-dark contact-submit" type="submit">Prepare your note <ArrowUpRight size={15} /></button><p className="privacy-note">This opens your email app with a ready-to-send note. Your details stay yours.</p></form></section></Page>
}

function NotFoundPage() {
  return <Page className="not-found"><span className="eyebrow">A little off the map</span><h1>Nothing here<br /><em>but possibility.</em></h1><p>We couldn’t find that page, but the right home is still out there.</p><Link to="/" className="button button-dark">Back to home <ArrowUpRight size={15} /></Link></Page>
}

export default function App() {
  const location = useLocation()
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('hearth-haven-favorites') || '[]')
      return Array.isArray(stored) ? stored.filter((id) => properties.some((property) => property.id === id)) : []
    } catch (error) {
      console.error('Unable to read saved homes from local storage.', error)
      return []
    }
  })
  useEffect(() => {
    try { localStorage.setItem('hearth-haven-favorites', JSON.stringify(favorites)) }
    catch (error) { console.error('Unable to save homes to local storage.', error) }
  }, [favorites])
  useEffect(() => {
    const path = location.pathname
    const property = path.startsWith('/property/') ? properties.find((item) => item.id === path.split('/').pop()) : null
    const pageTitle = property ? `${property.name} — Hearth & Haven` : ({
      '/': 'Hearth & Haven — Thoughtful homes, considered living',
      '/explore': 'Explore homes — Hearth & Haven',
      '/saved': 'Saved homes — Hearth & Haven',
      '/about': 'Our story — Hearth & Haven',
      '/contact': 'Get in touch — Hearth & Haven',
    }[path] || 'Page not found — Hearth & Haven')
    document.title = pageTitle
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', property ? `${property.name} in ${property.location}. Explore details, amenities, and an interactive 3D home model with Hearth & Haven.` : 'Thoughtfully chosen homes for the way you want to live. Explore the Hearth & Haven collection across California.')
  }, [location.pathname])
  function toggleFavorite(id) { setFavorites((current) => current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id]) }
  return <><a className="skip-link" href="#main-content">Skip to content</a><div id="top" /><Header favoriteCount={favorites.length} /><div id="main-content" tabIndex="-1"><Routes><Route path="/" element={<HomePage favorites={favorites} onToggleFavorite={toggleFavorite} />} /><Route path="/explore" element={<ExplorePage key={location.search} favorites={favorites} onToggleFavorite={toggleFavorite} />} /><Route path="/saved" element={<SavedPage favorites={favorites} onToggleFavorite={toggleFavorite} />} /><Route path="/property/:id" element={<PropertyPage favorites={favorites} onToggleFavorite={toggleFavorite} />} /><Route path="/about" element={<AboutPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="*" element={<NotFoundPage />} /></Routes></div><Footer /></>
}