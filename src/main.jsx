import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './style.css'

const phone = '917848003296'
const email = 'roushansharma682@gmail.com'
const services = [
  ['✦', 'Business websites', 'A polished website that explains what you offer and builds trust.'],
  ['☷', 'Menus & catalogues', 'Showcase products, menus, prices and special offers clearly.'],
  ['↗', 'WhatsApp enquiries', 'Make it simple for customers to ask questions and place enquiries.'],
  ['▧', 'Landing pages', 'Focused pages for promotions, launches and special campaigns.'],
  ['◎', 'Responsive design', 'A smooth experience across mobiles, tablets and desktops.'],
  ['⌘', 'Website updates', 'Keep your business information, photos and offers up to date.']
]
const plans = [
  ['Starter', '₹7,999', 'A clean one-page website', ['Mobile-friendly design', 'About and services section', 'WhatsApp contact button']],
  ['Growth', '₹11,999', 'More room to showcase your business', ['Up to 5 sections/pages', 'Gallery or menu section', 'Enquiry form and WhatsApp']],
  ['Custom', '₹16,999+', 'A tailored website for your needs', ['Custom features', 'Expanded pages and content', 'Project-based quotation']]
]
const steps = [
  ['01', 'Share your idea', 'Tell us about your business, goals and the customers you want to reach.'],
  ['02', 'Plan the design', 'We plan the layout, content and features around your business.'],
  ['03', 'Build your website', 'We create a responsive website and keep you updated along the way.'],
  ['04', 'Launch online', 'After your approval, we help you get your website ready to share.']
]
const faqs = [
  ['How long does a website take?', 'A simple website may take a few days. The timeline depends on the pages, content and features required.'],
  ['Will my website work on mobile?', 'Yes. We design responsive layouts for mobile phones, tablets and desktop screens.'],
  ['Can customers contact me through WhatsApp?', 'Yes. We can add WhatsApp enquiry buttons so visitors can start a chat with your business.'],
  ['What do I need to provide?', 'Usually your business name, logo (if available), photos, services or menu, contact details and any text you want included.']
]
const reviews = [
  { quote: 'A clear website makes it easier for customers to understand what your business offers.', name: 'A better first impression', role: 'The PixelCraft approach' },
  { quote: 'Simple navigation, mobile-friendly pages and direct contact options help visitors take the next step.', name: 'Designed for real people', role: 'Our design principle' },
  { quote: 'Every project starts with understanding the business and agreeing on the work before development.', name: 'Clear from the start', role: 'Our process' }
]

function App() {
  const message = encodeURIComponent('Hi PixelCraft Web Studio! I would like to discuss a website for my business.')
  const [openFaq, setOpenFaq] = useState(0)
  const [review, setReview] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const whatsapp = `https://wa.me/${phone}?text=${message}`

  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">P</span> PixelCraft<span className="muted">.studio</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? '✕' : '☰'}</button>
        <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <a onClick={() => setMenuOpen(false)} href="#services">Services</a>
          <a onClick={() => setMenuOpen(false)} href="#process">Process</a>
          <a onClick={() => setMenuOpen(false)} href="#work">Work</a>
          <a onClick={() => setMenuOpen(false)} href="#pricing">Pricing</a>
          <a onClick={() => setMenuOpen(false)} href="#about">About</a>
        </div>
        <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Let's talk ↗</a>
      </nav>
      <section className="hero wrap">
        <div className="hero-copy-wrap">
          <div className="eyebrow"><span className="dot"></span> WEB DESIGN FOR AMBITIOUS LOCAL BUSINESSES</div>
          <h1>Your business deserves<br /><span className="gradient">a better website.</span></h1>
          <p className="hero-copy">We create modern, mobile-friendly websites that help cafés, bakeries and growing businesses look professional and get more enquiries.</p>
          <div className="hero-actions">
            <a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">Start a project <span>↗</span></a>
            <a className="text-link" href="#services">Explore services ↓</a>
          </div>
          <div className="hero-note"><span>✳</span> Thoughtful design. Clear communication. Built around your business.</div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="floating-chip chip-top">✦ Creative design</div>
          <div className="hero-orbit"><div className="orbit-core">P</div><span className="orbit-dot dot-a"></span><span className="orbit-dot dot-b"></span><span className="orbit-dot dot-c"></span></div>
          <div className="floating-chip chip-bottom">↗ Built to grow</div>
        </div>
      </section>

      <section className="trust wrap reveal">
        <div><strong>01</strong><span>Personalised design</span></div>
        <div><strong>02</strong><span>Mobile-first layouts</span></div>
        <div><strong>03</strong><span>Simple customer contact</span></div>
      </section>

      <section className="section wrap" id="services">
        <div className="section-head reveal"><div><div className="eyebrow">WHAT WE DO</div><h2>Everything you need<br />to show up online.</h2></div><p>Practical digital experiences designed to make your business easier to discover, understand and contact.</p></div>
        <div className="service-grid">{services.map(([icon, title, desc], i) => <article className="service-card reveal" style={{ '--delay': `${i * 80}ms` }} key={title}><div className="service-icon">{icon}</div><h3>{title}</h3><p>{desc}</p><span className="card-arrow">↗</span></article>)}</div>
      </section>

      <section className="showcase" id="work">
        <div className="wrap showcase-inner">
          <div className="reveal"><div className="eyebrow">OUR APPROACH</div><h2>Small business.<br /><span className="gradient">Big first impression.</span></h2><p>From a neighbourhood café to a growing service brand, your website should feel like you: clear, welcoming and easy to use.</p><a className="button light" href={whatsapp} target="_blank" rel="noreferrer">Discuss your idea ↗</a></div>
          <div className="browser-card reveal"><div className="browser-top"><i></i><i></i><i></i><span>yourbusiness.in</span></div><div className="mock-content"><div className="mock-tag">MADE FRESH, MADE WITH LOVE</div><div className="mock-title">A little taste<br />of something special.</div><div className="mock-line"></div><div className="mock-pill">VIEW OUR MENU</div><div className="mock-food">🍰</div></div><small>Illustrative concept preview</small></div>
        </div>
      </section>

      <section className="section wrap" id="process">
        <div className="section-head reveal"><div><div className="eyebrow">HOW WE WORK</div><h2>From first idea<br />to launch day.</h2></div><p>A simple, collaborative process. You stay informed at every stage.</p></div>
        <div className="process-grid">{steps.map(([num, title, desc], i) => <article className="process-card reveal" style={{ '--delay': `${i * 100}ms` }} key={num}><span className="step-number">{num}</span><div className="step-line"></div><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>

      <section className="stats-band">
        <div className="wrap stats-grid">
          <div><strong>01</strong><span>Personal attention</span></div>
          <div><strong>100%</strong><span>Responsive layouts</span></div>
          <div><strong>24/7</strong><span>Website availability</span></div>
          <div><strong>∞</strong><span>Room to grow</span></div>
        </div>
      </section>

      <section className="section wrap" id="pricing">
        <div className="section-head reveal"><div><div className="eyebrow">SIMPLE PACKAGES</div><h2>Clear starting points.<br />No surprises.</h2></div><p>Final pricing depends on the pages, content and features you need. We confirm the scope before starting.</p></div>
        <div className="price-grid">{plans.map(([name, price, desc, items], i) => <article className={`price-card reveal ${i === 1 ? 'featured' : ''}`} style={{ '--delay': `${i * 100}ms` }} key={name}>{i === 1 && <div className="popular">POPULAR CHOICE</div>}<h3>{name}</h3><div className="price">{price}</div><p>{desc}</p><ul>{items.map(item => <li key={item}>✓ <span>{item}</span></li>)}</ul><a className={i === 1 ? 'button primary full' : 'button outline full'} href={`https://wa.me/${phone}?text=${encodeURIComponent('Hi, I am interested in the ' + name + ' package.')}`} target="_blank" rel="noreferrer">Enquire now ↗</a></article>)}</div>
      </section>

      <section className="testimonial-section">
        <div className="wrap testimonial-inner reveal">
          <div><div className="eyebrow">THE PIXELCRAFT PROMISE</div><h2>Thoughtful work.<br /><span className="gradient">Clear communication.</span></h2></div>
          <div className="quote-card"><div className="quote-mark">“</div><p className="quote-text">{reviews[review].quote}</p><strong>{reviews[review].name}</strong><small>{reviews[review].role}</small><div className="quote-controls"><button onClick={() => setReview((review + reviews.length - 1) % reviews.length)} aria-label="Previous quote">←</button><span>{review + 1} / {reviews.length}</span><button onClick={() => setReview((review + 1) % reviews.length)} aria-label="Next quote">→</button></div><small className="disclaimer">Studio principles, not customer testimonials.</small></div>
        </div>
      </section>

      <section className="section wrap faq-section" id="faq">
        <div className="section-head reveal"><div><div className="eyebrow">GOT QUESTIONS?</div><h2>Good to know<br />before we begin.</h2></div><p>Here are a few quick answers. If you have another question, just send us a message.</p></div>
        <div className="faq-list reveal">{faqs.map(([question, answer], i) => <div className={`faq-item ${openFaq === i ? 'faq-active' : ''}`} key={question}><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}><span>{question}</span><b>{openFaq === i ? '−' : '+'}</b></button>{openFaq === i && <p>{answer}</p>}</div>)}</div>
      </section>

      <section className="closing"><div className="wrap closing-inner reveal"><div className="eyebrow">READY WHEN YOU ARE</div><h2>Let's build something<br /><span className="gradient">worth clicking.</span></h2><p>Tell us a little about your business. We'll help you figure out the right next step.</p><div className="closing-actions"><a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a><a className="button outline" href={`mailto:${email}`}>Send an email ↗</a></div></div></section>

      <section className="founder-section wrap reveal" id="about">
        <div className="founder-image"><img src="/founder.webp.jpg" alt="Roushan Kumar, founder of PixelCraft Web Studio" /></div>
        <div className="founder-content"><p className="eyebrow">MEET THE FOUNDER</p><h2>Roushan Kumar</h2><h3>Founder & Developer</h3><p>I'm Roushan, founder of PixelCraft Web Studio. I create modern, responsive websites that help businesses grow their online presence.</p><a className="text-link" href={`mailto:${email}`}>Get in touch ↗</a></div>
      </section>

      <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">P</span> PixelCraft<span className="muted">.studio</span></a><span>© {new Date().getFullYear()} PixelCraft Web Studio</span><div className="footer-links"><a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">WhatsApp ↗</a><a href={`mailto:${email}`}>{email}</a></div></footer>
      <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with PixelCraft on WhatsApp">☏</a>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /><Analytics /></React.StrictMode>)
