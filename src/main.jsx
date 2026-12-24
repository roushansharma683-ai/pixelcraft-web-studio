import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
const phone = '917848003296'
const services = [
  ['✦', 'Business websites', 'A polished website that explains what you offer and builds trust.'],
  ['☷', 'Menus & catalogues', 'Showcase products, menus, prices and special offers clearly.'],
  ['↗', 'WhatsApp enquiries', 'Make it simple for customers to ask questions and place enquiries.']
]
const plans = [
  ['Starter', '₹2,999', 'A clean one-page website', ['Mobile-friendly design', 'About and services section', 'WhatsApp contact button']],
  ['Growth', '₹5,999', 'More room to showcase your business', ['Up to 5 sections/pages', 'Gallery or menu section', 'Enquiry form and WhatsApp']],
  ['Custom', '₹9,999+', 'A tailored website for your needs', ['Custom features', 'Expanded pages and content', 'Project-based quotation']]
]

function App() {
  const message = encodeURIComponent('Hi PixelCraft Web Studio! I would like to discuss a website for my business.')
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">P</span> PixelCraft<span className="muted">.studio</span></a>
        <div className="nav-links"><a href="#services">Services</a><a href="#work">Our approach</a><a href="#pricing">Pricing</a></div>
        <a className="nav-cta" href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noreferrer">Let's talk ↗</a>
      </nav>

      <section className="hero wrap">
        <div className="eyebrow"><span className="dot"></span> WEB DESIGN FOR AMBITIOUS LOCAL BUSINESSES</div>
        <h1>Your business deserves<br /><span className="gradient">a better website.</span></h1>
        <p className="hero-copy">We create modern, mobile-friendly websites that help cafés, bakeries and growing businesses look professional and get more enquiries.</p>
        <div className="hero-actions">
          <a className="button primary" href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noreferrer">Start a project <span>↗</span></a>
          <a className="text-link" href="#services">Explore services ↓</a>
        </div>
        <div className="hero-note"><span>✳</span> Thoughtful design. Clear communication. Built around your business.</div>
        <div className="hero-orb orb-one"></div><div className="hero-orb orb-two"></div>
      </section>

      <section className="trust wrap">
        <div><strong>01</strong><span>Personalised design</span></div><div><strong>02</strong><span>Mobile-first layouts</span></div><div><strong>03</strong><span>Simple customer contact</span></div>
      </section>

      <section className="section wrap" id="services">
        <div className="section-head"><div><div className="eyebrow">WHAT WE DO</div><h2>Everything you need<br />to show up online.</h2></div><p>Practical digital experiences designed to make your business easier to discover, understand and contact.</p></div>
        <div className="service-grid">{services.map(([icon, title, desc]) => <article className="service-card" key={title}><div className="service-icon">{icon}</div><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>

      <section className="showcase" id="work"><div className="wrap showcase-inner"><div><div className="eyebrow">OUR APPROACH</div><h2>Small business.<br /><span className="gradient">Big first impression.</span></h2><p>From a neighbourhood café to a growing service brand, your website should feel like you: clear, welcoming and easy to use.</p><a className="button light" href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noreferrer">Discuss your idea ↗</a></div><div className="browser-card"><div className="browser-top"><i></i><i></i><i></i><span>yourbusiness.in</span></div><div className="mock-content"><div className="mock-tag">MADE FRESH, MADE WITH LOVE</div><div className="mock-title">A little taste<br />of something special.</div><div className="mock-line"></div><div className="mock-pill">VIEW OUR MENU</div><div className="mock-food">🍰</div></div><small>Illustrative concept preview</small></div></div></section>

      <section className="section wrap" id="pricing"><div className="section-head"><div><div className="eyebrow">SIMPLE PACKAGES</div><h2>Clear starting points.<br />No surprises.</h2></div><p>Final pricing depends on the pages, content and features you need. We confirm the scope before starting.</p></div>
        <div className="price-grid">{plans.map(([name, price, desc, items], i) => <article className={`price-card ${i === 1 ? 'featured' : ''}`} key={name}>{i === 1 && <div className="popular">POPULAR CHOICE</div>}<h3>{name}</h3><div className="price">{price}</div><p>{desc}</p><ul>{items.map(item => <li key={item}>✓ <span>{item}</span></li>)}</ul><a className={i === 1 ? 'button primary full' : 'button outline full'} href={`https://wa.me/${phone}?text=${encodeURIComponent('Hi, I am interested in the ' + name + ' package.')}`} target="_blank" rel="noreferrer">Enquire now ↗</a></article>)}</div>
      </section>

      <section className="closing"><div className="wrap closing-inner"><div className="eyebrow">READY WHEN YOU ARE</div><h2>Let's build something<br /><span className="gradient">worth clicking.</span></h2><p>Tell us a little about your business. We'll help you figure out the right next step.</p><a className="button primary" href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a></div></section>
      <section className="founder-section" id="about">
        <div className="founder-image">
          <img src="/founder.webp.jpg" alt="Roushan Kumar" />
        </div>

        <div className="founder-content">
          <p>MEET THE FOUNDER</p>
          <h2>Roushan Kumar</h2>
          <h3>Founder & Developer</h3>
          <p>
            I'm Roushan, founder of PixelCraft Web Studio.
            I create modern, responsive websites that help
            businesses grow their online presence.
          </p>
        </div>
      </section>
      <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">P</span> PixelCraft<span className="muted">.studio</span></a><span>© {new Date().getFullYear()} PixelCraft Web Studio</span><a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">WhatsApp ↗</a></footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)