import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Sparkle, Arrow } from './Art.jsx'
import { navItems } from './Layout.jsx'
import { contact } from '../data.js'
import logo from '../assets/gerbo-atlas-logo.png'
import logoIcon from '../assets/gerbo-atlas-icon.png'
import cardImage from '../assets/portfolio-card.png'
import cardImage1 from '../assets/portfolio-1.png'
const base = import.meta.env.BASE_URL

export default function Hero() {
  const video = useRef(null)
  useEffect(() => {
    const v = video.current
    if (!v) return
    // Respect "reduce motion": show the still poster instead of playing.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.muted = true
    v.play().catch(() => {})
  }, [])

  return (
    <header className="hero">
      <div className="scene">
        {/* Replace public/videos/hero.mp4 and hero.webm with your own footage */}
        <video ref={video} className="bg-video" muted loop playsInline preload="auto" poster={`${base}videos/hero-poster.jpg`} aria-hidden="true">
          <source src={`${base}videos/hero.webm`} type="video/webm" />
          <source src={`${base}videos/hero-video.mp4`} type="video/mp4" />
        </video>
      </div>
      <div className="shade" />
      <Link className="logo-chip hero-logo" to="/" aria-label="Gerbo Atlas home">
        <img src={logo} alt="" className="logo-full" />
        <img src={logoIcon} alt="" className="logo-icon" />
      </Link>
      <nav aria-label="Main">
        <span />
        <div className="links">
          {navItems.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </div>
      </nav>
      <div className="side"><div className="sidewrap"><span>{contact.phone}</span><span>{contact.email}</span></div></div>
      <div className="copy">
        <h1><span className="a">Software that</span><span className="b">connects businesses</span><span className="c">Buyers & sellers</span></h1>
        <Arrow c="arrow" />
        <div className="cta">
          <p className="sub">Subscription softwares and digital marketplaces built for small merchants and regional users.</p>
          <Link className="btn" to="/contact">Get started <Arrow s={11} /></Link>
        </div>
      </div>
    <Link className="card" to="/portfolio">
  <div className="screen">
    
    <div className="screen-content">
      <div className="top">
        <img src={logoIcon} alt="" width="34" height="34" className="card-icon" />
        <Arrow s={18} />
      </div>
      <p>See the apps and sites we have built</p>
    </div>
  </div>
  <img src={cardImage} alt="" className="phone-frame" aria-hidden="true" />
</Link>
      <div className="wm" aria-hidden="true"><div className="in"><span>Gerbo </span><span>Atlas</span></div></div>
      <Sparkle s={28} c="star" />
    </header>
  )
}
