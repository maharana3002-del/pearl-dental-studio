import * as I from 'lucide-react'
import Photo from './Photo'
import { TREATMENTS, DOCTORS, WHY, REVIEWS } from '../data'
const Icon = ({ n, ...p }) => { const C = I[n] || I.Circle; return <C aria-hidden="true" {...p} /> }
const Head = ({ title, sub }) => <div className="head"><h2>{title}</h2>{sub && <p>{sub}</p>}</div>

export const Hero = () => (
  <section id="home" className="hero">
    <Photo name="hero" alt="Bright, modern dental treatment room" className="hero-img" priority />
    <div className="hero-shade" />
    <div className="wrap hero-in">
      <h1>Your Smile Deserves Exceptional Care</h1>
      <p>Modern dentistry, personalized attention and confident smiles.</p>
      <div className="row">
        <a className="btn btn-teal" href="#appointment">Book an Appointment</a>
        <a className="btn btn-ghost" href="#treatments">Explore Treatments</a>
      </div>
      <p className="trust">Gentle Care | Modern Technology | Patient First</p>
    </div>
  </section>
)

export const About = () => (
  <section id="about" className="sec">
    <div className="wrap split">
      <Photo name="about" alt="Welcoming reception area at Pearl Dental Studio" className="rounded tall" />
      <div>
        <h2>Where Your Smile Comes First</h2>
        <p className="lead">Pearl Dental Studio is a fictional clinic created for this demonstration. It imagines a practice where unhurried appointments, modern facilities and honest advice come together.</p>
        <div className="cards3">
          {[['Award', 'Experienced Care', 'Skilled dentists across every specialty.'],
            ['Cpu', 'Modern Technology', 'Digital imaging and precise tools.'],
            ['Armchair', 'Patient Comfort', 'A calm space and gentle approach.']].map(([i, t, d]) => (
            <div className="card sm-card" key={t}><Icon n={i} /><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export const Treatments = () => (
  <section id="treatments" className="sec grey">
    <div className="wrap">
      <Head title="Our Treatments" sub="Care for every stage of your dental health. Descriptions are demonstration content." />
      <div className="grid4">
        {TREATMENTS.map(([t, i, d, img]) => (
          <article className="card tcard" key={t}>
            <Photo name={`t-${img}`} alt={`${t} at the clinic`} className="timg" />
            <div className="tbody">
              <span className="chip"><Icon n={i} size={20} /></span>
              <h3>{t}</h3><p>{d}</p>
              <a className="more" href="#appointment" aria-label={`Learn more about ${t}`}>Learn More</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export const Doctors = () => (
  <section id="doctors" className="sec">
    <div className="wrap">
      <Head title="Meet Our Dentists" sub="Fictional profiles for demonstration purposes." />
      <div className="grid3">
        {DOCTORS.map(([n, r, q, b, img]) => (
          <article className="card doc" key={n}>
            <Photo name={img} alt={`Portrait of ${n}`} className="dimg" />
            <div className="tbody"><h3>{n}</h3><strong className="role">{r}</strong><small>{q}</small><p>{b}</p></div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export const Why = () => (
  <section className="sec navy">
    <div className="wrap">
      <Head title="Why Choose Us" />
      <div className="why">
        {WHY.map(([i, t, d]) => <div key={t}><Icon n={i} size={28} /><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </div>
  </section>
)

export const Reviews = () => (
  <section id="reviews" className="sec">
    <div className="wrap">
      <Head title="Patient Reviews" sub="Illustrative sample testimonials, not real patient reviews." />
      <div className="grid3">
        {REVIEWS.map(([n, t, q]) => (
          <figure className="card quote" key={n}>
            <div role="img" aria-label="5 out of 5 stars">{[...Array(5)].map((_, k) => <I.Star key={k} size={18} fill="#43A6A0" stroke="#43A6A0" />)}</div>
            <blockquote>{q}</blockquote>
            <figcaption>{n} · {t}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
)
