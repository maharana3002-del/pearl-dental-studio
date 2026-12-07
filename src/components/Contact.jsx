import { Phone, Mail, MapPin, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react'
import { CLINIC, NAV, TREATMENTS } from '../data'
import { Logo } from './Navbar'
export const Contact = () => (
  <section id="contact" className="sec">
    <div className="wrap split">
      <div>
        <h2>Visit the Clinic</h2>
        <p className="lead">All details below are fictional demo content.</p>
        <ul className="info">
          <li><MapPin aria-hidden="true" />{CLINIC.address}</li>
          <li><Phone aria-hidden="true" /><a href={`tel:${CLINIC.phone.replace(/\s/g, '')}`}>{CLINIC.phone}</a></li>
          <li><Mail aria-hidden="true" />{CLINIC.email}</li>
          <li><Clock aria-hidden="true" />Mon–Sat 9:00 am – 8:00 pm · Sun closed</li>
        </ul>
        <a className="btn btn-teal" href={CLINIC.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp</a>
      </div>
      <div className="map" role="img" aria-label="Map placeholder"><MapPin size={32} aria-hidden="true" /><span>Map placeholder</span></div>
    </div>
  </section>
)
export const Footer = () => (
  <footer className="foot"><div className="wrap fgrid">
    <div><Logo light /><p>Demonstration website for a fictional clinic.</p>
      <div className="social"><a href="#home" aria-label="Instagram (demo)"><Instagram /></a><a href="#home" aria-label="Facebook (demo)"><Facebook /></a></div></div>
    <div><h4>Quick links</h4>{NAV.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</div>
    <div><h4>Treatments</h4>{TREATMENTS.slice(0, 5).map(([t]) => <a key={t} href="#treatments">{t}</a>)}</div>
    <div><h4>Contact</h4><span>{CLINIC.address}</span><span>{CLINIC.phone}</span><span>{CLINIC.email}</span></div>
  </div><p className="copy">© {new Date().getFullYear()} Pearl Dental Studio. Fictional demo, not a real clinic.</p></footer>
)
