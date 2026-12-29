import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useParams, useLocation } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Anchor, Check, ChevronDown, Menu, X, Waves, ShieldCheck, Settings2, Globe2, PackageCheck, Send, MoveUpRight, Search, FileText, ArrowLeftRight } from 'lucide-react'
import { categories, products, getCategory } from './data'
import { Solutions, Resources } from './BuyerPages'

const photo = 'https://images.unsplash.com/photo-1569260179102-3c6e5a3b9f4f?auto=format&fit=crop&w=2200&q=90'


const SEO_BASE = 'https://navorix-mu.vercel.app'
const PAGE_SEO = {
  '/': { title: 'NAVORIX | Marine Hardware & Yacht Accessories Supplier', description: 'Source marine hardware and yacht accessories with NAVORIX. Explore 29 products across anchoring and mooring, hull and fluid systems, deck and cabin hardware, bimini fittings, and steering accessories.' },
  '/products': { title: 'Marine Hardware & Yacht Accessories | NAVORIX Products', description: 'Explore 29 NAVORIX marine hardware selections across anchoring and mooring, hull and fluid systems, deck and cabin hardware, bimini fittings, and steering accessories.' },
  '/solutions': { title: 'Marine Equipment Sourcing for Shipyards & Yacht Builders | NAVORIX', description: 'Marine equipment sourcing support for yacht builders, shipyards, refit teams, repair companies and marine distributors.' },
  '/resources': { title: 'Marine Equipment Buying Guides & Resources | NAVORIX', description: 'Practical marine equipment resources covering stainless steel grades, RFQ preparation, yacht replacement parts and multi-category sourcing.' },
  '/manufacturing': { title: 'Marine Equipment Manufacturing & Supply Capabilities | NAVORIX', description: 'Learn how NAVORIX coordinates marine product selection, China-based manufacturing partners, specification alignment and quality expectations.' },
  '/about': { title: 'About NAVORIX | Premium Marine Equipment Supply', description: 'Discover NAVORIX, a marine equipment brand connecting global B2B buyers with considered yacht hardware products and supply partners.' },
  '/contact': { title: 'Contact NAVORIX | Marine Equipment & Yacht Hardware Enquiries', description: 'Contact NAVORIX for marine hardware quotations, yacht accessory sourcing, replacement components and OEM or ODM discussions.' }
}
function RouteSEO() {
  const { pathname } = useLocation()
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  const product = normalizedPath.startsWith('/products/') ? products.find(item => item.slug === normalizedPath.split('/').filter(Boolean)[1]) : null
  const page = PAGE_SEO[normalizedPath] || (product ? {
    title: product.name + ' | ' + getCategory(product.category)?.name + ' | NAVORIX',
    description: product.name + ': ' + product.summary + ' Explore material and finish options, then contact NAVORIX for product specifications and a quotation.'
  } : { title: 'Page Not Found | NAVORIX', description: 'The requested NAVORIX page could not be found. Explore our marine equipment products or contact our team.' })
  const canonical = SEO_BASE + (normalizedPath === '/' ? '/' : normalizedPath)
  const breadcrumbItems = [{ name: 'Home', url: SEO_BASE + '/' }]
  if (normalizedPath.startsWith('/products')) breadcrumbItems.push({ name: 'Products', url: SEO_BASE + '/products' })
  if (product) breadcrumbItems.push({ name: product.name, url: canonical })
  else if (normalizedPath !== '/' && PAGE_SEO[normalizedPath]) breadcrumbItems.push({ name: normalizedPath.slice(1).replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()), url: canonical })
  const socialImage = product?.image || 'https://images.unsplash.com/photo-1569260179102-3c6e5a3b9f4f?auto=format&fit=crop&w=1200&q=85'
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'Organization', name: 'NAVORIX', url: SEO_BASE, description: PAGE_SEO['/'].description, brand: { '@type': 'Brand', name: 'NAVORIX' } },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'NAVORIX', url: SEO_BASE, inLanguage: 'en' },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: item.url })) }
  ]
  if (product) schemas.push({ '@context': 'https://schema.org', '@type': 'Product', name: product.name, description: product.summary, sku: product.code, image: product.image, category: getCategory(product.category)?.name, material: product.material, brand: { '@type': 'Brand', name: 'NAVORIX' }, url: canonical })
  useEffect(() => {
    document.title = page.title
    const setMeta = (selector, attribute, value, create) => {
      let element = document.head.querySelector(selector)
      if (!element && create) { element = document.createElement('meta'); Object.entries(create).forEach(([key, val]) => element.setAttribute(key, val)); document.head.appendChild(element) }
      if (element) element.setAttribute(attribute, value)
    }
    setMeta('meta[name="description"]', 'content', page.description, { name: 'description' })
    setMeta('meta[name="robots"]', 'content', 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1', { name: 'robots' })
    setMeta('meta[property="og:type"]', 'content', product ? 'product' : 'website', { property: 'og:type' })
    setMeta('meta[property="og:title"]', 'content', page.title, { property: 'og:title' })
    setMeta('meta[property="og:description"]', 'content', page.description, { property: 'og:description' })
    setMeta('meta[property="og:url"]', 'content', canonical, { property: 'og:url' })
    setMeta('meta[property="og:image"]', 'content', socialImage, { property: 'og:image' })
    setMeta('meta[name="twitter:image"]', 'content', socialImage, { name: 'twitter:image' })
    setMeta('meta[property="og:site_name"]', 'content', 'NAVORIX', { property: 'og:site_name' })
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image', { name: 'twitter:card' })
    setMeta('meta[name="twitter:title"]', 'content', page.title, { name: 'twitter:title' })
    setMeta('meta[name="twitter:description"]', 'content', page.description, { name: 'twitter:description' })
    let canonicalLink = document.head.querySelector('link[rel="canonical"]')
    if (!canonicalLink) { canonicalLink = document.createElement('link'); canonicalLink.rel = 'canonical'; document.head.appendChild(canonicalLink) }
    canonicalLink.href = canonical
    let jsonLd = document.getElementById('navorix-jsonld')
    if (!jsonLd) { jsonLd = document.createElement('script'); jsonLd.id = 'navorix-jsonld'; jsonLd.type = 'application/ld+json'; document.head.appendChild(jsonLd) }
    jsonLd.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': schemas })
  }, [normalizedPath, page.title, page.description, canonical, product, socialImage])
  return null
}

function Brand({ light = false }) {
  return <Link to="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="NAVORIX home">
    <span className="brand-mark"><span /><span /><span /></span>
    <span className="brand-word">NAVORIX<small>MARINE EQUIPMENT</small></span>
  </Link>
}

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header className="site-header">
    <div className="header-inner"><Brand />
      <nav className={open ? 'nav nav-open' : 'nav'}>
        <NavLink onClick={close} to="/products">Products</NavLink>
        <NavLink onClick={close} to="/solutions">Solutions</NavLink><NavLink onClick={close} to="/resources">Resources</NavLink><NavLink onClick={close} to="/manufacturing">Capabilities</NavLink>
        <NavLink onClick={close} to="/about">About</NavLink>
        <NavLink onClick={close} to="/contact" className="mobile-cta">Contact <ArrowUpRight size={15}/></NavLink>
      </nav>
      <Link className="header-cta" to="/contact">Start an enquiry <ArrowUpRight size={15}/></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}

function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div><Brand light/><p className="footer-copy">Marine equipment, thoughtfully sourced.<br/>Built around the demands of life at sea.</p></div>
      <div className="footer-links"><span className="eyebrow">EXPLORE</span><Link to="/products">Product range</Link><Link to="/solutions">Industry solutions</Link><Link to="/resources">Technical resources</Link><Link to="/manufacturing">Our capabilities</Link><Link to="/about">About NAVORIX</Link></div>
      <div className="footer-links"><span className="eyebrow">CONNECT</span><Link to="/contact">Request a quotation <ArrowUpRight size={14}/></Link><span>Global B2B enquiries</span><span>OEM / ODM discussions</span></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} NAVORIX. All rights reserved.</span><span>ENGINEERED FOR THE SEA.</span><a href="#top">BACK TO TOP ↑</a></div>
  </footer>
}

function ButtonLink({ to, children, secondary = false }) {
  return <Link className={secondary ? 'button button-outline' : 'button'} to={to}>{children}<ArrowUpRight size={16}/></Link>
}

function SectionIntro({ index, kicker, title, text, link, linkText }) {
  return <div className="section-intro"><div><span className="eyebrow"><i>{index}</i> / {kicker}</span><h2>{title}</h2></div><div className="section-intro-side"><p>{text}</p>{link && <Link className="text-link" to={link}>{linkText || 'Explore more'} <ArrowUpRight size={15}/></Link>}</div></div>
}

function Home() {
  return <>
    <section className="hero" id="top" style={{ '--hero-image': `url("${photo}")` }}>
      <div className="hero-overlay"/>
      <div className="hero-content">
        <span className="eyebrow hero-kicker"><span className="status-dot"/> PREMIUM MARINE EQUIPMENT</span>
        <h1>Engineered<br/><em>for the sea.</em></h1>
        <p>Purposeful marine hardware and yacht accessories.<br className="desktop-only"/> Selected with precision. Made for life on the water.</p>
        <div className="hero-actions"><ButtonLink to="/products">Discover our range</ButtonLink><Link className="hero-secondary" to="/about">The NAVORIX story <ArrowUpRight size={15}/></Link></div>
      </div>
      <div className="hero-meta"><span>01 — 05 / PRODUCT UNIVERSE</span><span>DESIGNED AROUND THE ELEMENTS</span><a href="#intro">SCROLL TO EXPLORE <ArrowDownRight size={14}/></a></div>
      <div className="hero-vertical">NAVORIX · MARINE EQUIPMENT</div>
    </section>

    <section className="intro-section section-pad" id="intro">
      <div className="intro-image"><img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85" alt="Modern yacht deck on open water"/><span className="image-index">NAV / 001</span></div>
      <div className="intro-copy"><span className="eyebrow"><i>01</i> / OUR APPROACH</span><h2>Every detail<br/>has a <em>purpose.</em></h2><p className="lead">The sea leaves little room for compromise. The equipment you choose should reflect that.</p><p>NAVORIX brings together a considered range of marine hardware and yacht accessories, connecting global B2B buyers with capable manufacturing and supply partners.</p><ButtonLink to="/about" secondary>Discover NAVORIX</ButtonLink></div>
    </section>

    <section className="range-section section-pad">
      <SectionIntro index="02" kicker="THE COLLECTION" title={<>A complete range.<br/><em>One clear standard.</em></>} text="Explore five product families and 29 product selections for professional marine applications." link="/products" linkText="View all products"/>
      <div className="category-grid">{categories.map((c, i) => <Link to="/products" className={`category-card category-${i}`} key={c.id}><img src={c.image} alt={c.name}/><div className="category-shade"/><div className="category-top"><span>0{i+1} / 05</span><span>{String(c.count).padStart(2,'0')} ITEMS</span></div><div className="category-bottom"><div><h3>{c.name}</h3><p>{c.description}</p></div><span className="round-arrow"><ArrowUpRight size={19}/></span></div></Link>)}</div>
    </section>

    <section className="manifesto">
      <div className="manifesto-image"><img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=85" alt="Deep blue ocean"/></div>
      <div className="manifesto-content"><span className="eyebrow">OUR PROMISE / 03</span><h2>Beyond the<br/>surface.</h2><p>Good marine equipment is defined by what you don't have to think about: the fit, the finish, the function — all working together.</p><Link className="text-link light-link" to="/manufacturing">How we work <ArrowUpRight size={15}/></Link></div>
      <div className="manifesto-stamp"><Waves size={34}/><span>BUILT AROUND<br/>THE ELEMENTS</span></div>
    </section>

    <section className="capability-strip section-pad">
      <SectionIntro index="04" kicker="WHY NAVORIX" title={<>A more considered<br/><em>supply partner.</em></>} text="From product selection to supplier coordination, we focus on the details that help professional buyers source with confidence."/>
      <div className="capability-grid">
        {[{icon:Settings2,n:'Product-led selection',d:'A focused portfolio shaped around real marine applications.'},{icon:ShieldCheck,n:'Quality-minded process',d:'Specification alignment and quality checks coordinated around project needs.'},{icon:PackageCheck,n:'Manufacturing network',d:'Access to China-based manufacturing and supply-chain capabilities.'},{icon:Globe2,n:'Global B2B focus',d:'Clear communication for international buyers and long-term partnerships.'}].map((x,i)=><div className="capability" key={x.n}><span className="cap-number">0{i+1}</span><x.icon size={23} strokeWidth={1.4}/><h3>{x.n}</h3><p>{x.d}</p></div>)}
      </div>
    </section>

    <section className="buyer-path section-pad"><SectionIntro index="05" kicker="BUILT FOR PROFESSIONAL BUYERS" title={<>From product search<br/><em>to supply solution.</em></>} text="Whether you are sourcing a single replacement component or coordinating a multi-line purchase, NAVORIX helps bring product requirements and supply options together." link="/solutions" linkText="Explore buyer solutions"/><div className="buyer-path-grid"><Link to="/products" className="buyer-path-card"><span>01 / DISCOVER</span><Search size={24}/><h3>Find the right product</h3><p>Explore product families and share the specifications that matter to your application.</p><b>Browse products ↗</b></Link><Link to="/solutions" className="buyer-path-card"><span>02 / SOURCE</span><ArrowLeftRight size={24}/><h3>Source across categories</h3><p>Coordinate multi-category requirements, OEM discussions and replacement sourcing.</p><b>See sourcing solutions ↗</b></Link><Link to="/resources" className="buyer-path-card"><span>03 / SPECIFY</span><FileText size={24}/><h3>Clarify the details</h3><p>Prepare dimensions, materials, drawings and inspection expectations for quotation.</p><b>View buyer resources ↗</b></Link></div></section>
    <section className="cta-band"><div><span className="eyebrow">LET'S MOVE FORWARD</span><h2>Have a project<br/>on the <em>horizon?</em></h2></div><div className="cta-side"><p>Tell us what you are sourcing. Our team will help you explore the right product and supply options.</p><ButtonLink to="/contact">Start a conversation</ButtonLink></div></section>
  </>
}

function PageHero({ eyebrow, title, text, image }) {
  return <section className="page-hero" style={{ '--page-image': `url("${image || photo}")` }}><div className="page-hero-content"><span className="eyebrow hero-kicker">{eyebrow}</span><h1>{title}</h1><p>{text}</p></div><span className="page-hero-mark">N / MARINE EQUIPMENT</span></section>
}

function Products() {
  const [filter, setFilter] = useState('all')
  const visible = useMemo(() => filter === 'all' ? products : products.filter(p => p.category === filter), [filter])
  return <>
    <PageHero eyebrow="PRODUCT UNIVERSE / 01" title={<>The right details<br/><em>make the difference.</em></>} text="A focused collection of marine hardware and yacht accessories, organised around the needs of professional buyers." image="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=2000&q=90"/>
    <section className="catalogue section-pad"><div className="catalogue-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>Explore our <em>range.</em></h2></div><p>Five product families · 29 product selections</p></div>
      <div className="filter-row"><button className={filter==='all'?'filter active':'filter'} onClick={()=>setFilter('all')}>All products <span>{products.length}</span></button>{categories.map(c=><button key={c.id} className={filter===c.id?'filter active':'filter'} onClick={()=>setFilter(c.id)}>{c.name}<span>{c.count}</span></button>)}</div>
      <div className="product-grid">{visible.map(p=><Link className="product-card" to={`/products/${p.slug}`} key={p.slug}><div className="product-image"><img src={p.image} alt={p.name}/><span className="product-code">{p.code}</span><span className="product-arrow"><ArrowUpRight size={18}/></span></div><div className="product-info"><div><span className="eyebrow">{getCategory(p.category)?.name}</span><h3>{p.name}</h3></div><ArrowUpRight size={17}/></div></Link>)}</div>
      <p className="catalogue-note">The products shown are current catalogue selections. Final materials, finishes, dimensions and specifications are confirmed against each enquiry.</p>
    </section>
  </>
}

function ProductDetail() {
  const { slug } = useParams()
  const p = products.find(x=>x.slug===slug)
  if (!p) return <main className="not-found"><h1>Product not found.</h1><ButtonLink to="/products">Back to products</ButtonLink></main>
  const c = getCategory(p.category)
  return <><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/products">Products</Link><span>/</span>{p.name}</div><section className="detail-layout"><div className="detail-image"><img src={p.image} alt={p.name}/><span>{p.code}</span></div><div className="detail-copy"><span className="eyebrow">{c.name} / NAVORIX COLLECTION</span><h1>{p.name}<em>.</em></h1><p className="lead">{p.summary}</p><p>Product configuration is tailored to the intended application. Share your drawings, target specifications or sourcing requirements and we can discuss suitable options.</p><div className="spec-list"><div><span>Category</span><b>{c.name}</b></div><div><span>Material</span><b>{p.material}</b></div><div><span>Finish</span><b>{p.finish}</b></div><div><span>Reference</span><b>{p.code}</b></div></div><ButtonLink to="/contact">Enquire about this product</ButtonLink><p className="detail-footnote">Specifications are subject to confirmation during quotation.</p></div></section><section className="related section-pad"><span className="eyebrow">CONTINUE EXPLORING</span><h2>More from <em>the collection.</em></h2><div className="product-grid">{products.filter(x=>x.category===p.category&&x.slug!==p.slug).slice(0,3).map(x=><Link to={`/products/${x.slug}`} className="product-card" key={x.slug}><div className="product-image"><img src={x.image} alt={x.name}/><span className="product-arrow"><ArrowUpRight size={18}/></span></div><div className="product-info"><h3>{x.name}</h3><ArrowUpRight size={17}/></div></Link>)}</div></section></>
}

function Manufacturing() {
  return <><PageHero eyebrow="CAPABILITIES / 02" title={<>Precision in every<br/><em>connection.</em></>} text="A supply approach built around product understanding, manufacturing coordination and quality-minded execution." image="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=2000&q=90"/>
    <section className="section-pad manufacturing-intro"><span className="eyebrow">FROM BRIEF TO DELIVERY / 01</span><h2>Capability is more<br/>than <em>capacity.</em></h2><p className="lead">We work across a network of manufacturing and supply partners in China, helping international buyers connect product requirements with practical sourcing solutions.</p></section>
    <section className="process-section section-pad"><div className="process-head"><span className="eyebrow">OUR WORKING PRINCIPLES</span><h2>A clear process.<br/><em>Considered outcomes.</em></h2></div><div className="process-list">{[{n:'01',t:'Understand the application',d:'We begin with use case, drawings, target market and technical requirements.'},{n:'02',t:'Align product and supplier',d:'We review suitable product options and coordinate with relevant manufacturing partners.'},{n:'03',t:'Confirm quality expectations',d:'Materials, dimensions, finish and inspection requirements are aligned before production.'},{n:'04',t:'Coordinate supply',d:'We keep communication focused through quotation, order coordination and delivery planning.'}].map(s=><div className="process-item" key={s.n}><span>{s.n}</span><h3>{s.t}</h3><p>{s.d}</p><ArrowUpRight size={18}/></div>)}</div></section>
    <section className="manufacturing-image"><img src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=2000&q=85" alt="Precision industrial manufacturing"/></section>
    <section className="cta-band"><div><span className="eyebrow">YOUR REQUIREMENTS, OUR STARTING POINT</span><h2>Let's discuss<br/>your <em>specification.</em></h2></div><div className="cta-side"><p>Whether you need a catalogue item or a tailored sourcing discussion, share the details with our team.</p><ButtonLink to="/contact">Discuss a project</ButtonLink></div></section>
  </>
}

function About() {
  return <><PageHero eyebrow="ABOUT NAVORIX / 03" title={<>A sharper perspective<br/><em>on marine supply.</em></>} text="NAVORIX is a premium marine equipment brand focused on the details, products and partnerships that support life on the water." image="https://images.unsplash.com/photo-1569260179102-3c6e5a3b9f4f?auto=format&fit=crop&w=2000&q=90"/>
    <section className="about-story section-pad"><div><span className="eyebrow">OUR POINT OF VIEW</span><h2>Built on the belief<br/>that details <em>matter.</em></h2></div><div><p className="lead">Marine equipment should do its job quietly, confidently and consistently.</p><p>Our focus is to build a considered portfolio across essential marine hardware and yacht accessories, while making product sourcing more straightforward for professional buyers around the world.</p><p>By connecting product selection, supplier coordination and quality expectations, NAVORIX aims to be a dependable partner for the marine industry.</p></div></section>
    <section className="values-section"><div className="values-image"><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85" alt="Open sea"/></div><div className="values-content"><span className="eyebrow">WHAT GUIDES US</span><h2>Clarity.<br/>Craft.<br/><em>Commitment.</em></h2><p>Three principles shape how we select products, work with partners and communicate with customers.</p><div className="value-line"><b>01 / CLARITY</b><span>Make product and sourcing decisions easier to understand.</span></div><div className="value-line"><b>02 / CRAFT</b><span>Respect the material, function and finish behind every detail.</span></div><div className="value-line"><b>03 / COMMITMENT</b><span>Build relationships through consistency and clear communication.</span></div></div></section>
    <section className="cta-band"><div><span className="eyebrow">MEET YOUR SUPPLY PARTNER</span><h2>Let's make the<br/><em>connection.</em></h2></div><div className="cta-side"><p>Tell us about your business and what you are looking to source.</p><ButtonLink to="/contact">Get in touch</ButtonLink></div></section>
  </>
}

function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({name:'',company:'',email:'',interest:'Marine Hardware',message:''})
  const update = e => setForm({...form,[e.target.name]:e.target.value})
  const submit = e => { e.preventDefault(); setSent(true) }
  return <><PageHero eyebrow="CONTACT / 04" title={<>Let's talk<br/><em>about what's next.</em></>} text="Product enquiry, sourcing brief or partnership discussion. Start with a few details and we'll take it from there." image="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2000&q=90"/>
    <section className="contact-layout section-pad"><div className="contact-aside"><span className="eyebrow">START A CONVERSATION</span><h2>Good things<br/>start with a<br/><em>connection.</em></h2><p>Share your requirements and our team can follow up with the next steps.</p><div className="contact-note"><span className="eyebrow">FOR PROFESSIONAL BUYERS</span><b>Product sourcing</b><b>OEM / ODM discussions</b><b>Distribution & partnership</b></div></div>
    <form className="contact-form" onSubmit={submit}><div className="form-top"><span className="eyebrow">ENQUIRY FORM / 01</span><span>ALL FIELDS MARKED * ARE REQUIRED</span></div><label>Your name *<input required name="name" value={form.name} onChange={update} placeholder="Full name"/></label><label>Company<input name="company" value={form.company} onChange={update} placeholder="Company name"/></label><label>Business email *<input required type="email" name="email" value={form.email} onChange={update} placeholder="name@company.com"/></label><label>Area of interest<select name="interest" value={form.interest} onChange={update}>{categories.map(c=><option key={c.id}>{c.name}</option>)}<option>OEM / ODM</option><option>Distribution partnership</option><option>Other</option></select></label><label>Tell us about your requirements *<textarea required rows="5" name="message" value={form.message} onChange={update} placeholder="Product, quantity, specifications, target market or project details..."/></label><button className="button form-submit" type="submit">Send enquiry <Send size={16}/></button><p className="form-disclaimer">Enquiry delivery is not connected yet. This form is a front-end preview; configure a verified business inbox or form endpoint before publishing.</p>{sent&&<p className="form-success"><Check size={15}/> Thank you. The form is working in preview mode; connect the enquiry endpoint to receive submissions.</p>}</form></section>
  </>
}

function NotFound(){return <main className="not-found"><span className="eyebrow">404 / NOT FOUND</span><h1>This page is<br/><em>off the chart.</em></h1><ButtonLink to="/">Return home</ButtonLink></main>}

export default function App() {
  return <><Header/><RouteSEO/><main><Routes><Route path="/" element={<Home/>}/><Route path="/products" element={<Products/>}/><Route path="/products/:slug" element={<ProductDetail/>}/><Route path="/manufacturing" element={<Manufacturing/>}/><Route path="/solutions" element={<Solutions/>}/><Route path="/resources" element={<Resources/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/></>
}
