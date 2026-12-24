import { useState } from 'react'
import { FaWhatsapp, FaInstagram, FaFacebookF, FaTiktok } from 'react-icons/fa6'
import { WHATSAPP, FACEBOOK, INSTAGRAM, TIKTOK } from '../data.js'
import './navbar.css'

export default function NavBar() {
  const [open, setOpen] = useState(false) // is the menu showing?
  const links = [
    { href: '#hero', label: 'Home' },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav>
      <div className="nav-box">
        <a href="#hero" className="nav-logo"><img src="/logo.png" alt="Creed" /></a>
        <button className={`nav-toggle ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span />
          <span />
        </button>
      </div>

      <div className={`nav-overlay ${open ? 'is-open' : ''}`}>
        <ul>
          {links.map((link, i) => (
            // --d delays each link's animation a little more than the last
            <li key={link.href} style={{ '--d': i }}>
              <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-socials">
          <a href={FACEBOOK} aria-label="Facebook"><FaFacebookF /></a>
          <a href={WHATSAPP} aria-label="WhatsApp"><FaWhatsapp /></a>
          <a href={INSTAGRAM} aria-label="Instagram"><FaInstagram /></a>
          <a href={TIKTOK} aria-label="TikTok"><FaTiktok /></a>
        </div>
      </div>
    </nav>
  )
}
