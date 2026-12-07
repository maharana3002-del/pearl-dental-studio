import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../data'
export const Logo = ({ light }) => (
  <a href="#home" className={`logo ${light ? 'light' : ''}`}><span className="logo-mark" aria-hidden="true" />Pearl Dental Studio</a>
)
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Logo />
        <nav className={`links ${open ? 'open' : ''}`} aria-label="Main">
          {NAV.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
          <a className="btn btn-teal sm" href="#appointment" onClick={() => setOpen(false)}>Book Appointment</a>
        </nav>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
