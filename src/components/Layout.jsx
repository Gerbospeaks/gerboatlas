import { useEffect } from 'react'
import { Outlet, NavLink, Link, useLocation } from 'react-router-dom'
import { Sparkle } from './Art.jsx'
import logo from '../assets/gerbo-atlas-logo.png'
import { contact } from '../data.js'

export const navItems = [['/about', 'About us'], ['/products', 'Our products'], ['/portfolio', 'Portfolio'], ['/contact', 'Contact us']]

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  const home = pathname === '/'
  return (
    <>
      {!home && (
        <div className="bar">
          <Link className="logo-chip" to="/"><img src={logo} alt="Gerbo Atlas home" className="logo-full" /></Link>
          <nav className="links" aria-label="Main">
            {navItems.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>)}
          </nav>
        </div>
      )}
      <main><Outlet /></main>
      <footer>
        <span>© 2026 Gerbo Atlas (Private) Limited · Registration no. 144561A07102026</span>
        <span>
          {navItems.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </span>
      </footer>
    </>
  )
}
