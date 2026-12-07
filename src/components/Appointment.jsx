import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { TREATMENTS } from '../data'
const empty = { name: '', email: '', phone: '', treatment: '', date: '', message: '' }
function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (!/^[+\d][\d\s-]{8,}$/.test(v.phone.trim())) e.phone = 'Enter a phone number with at least 9 digits.'
  if (!v.treatment) e.treatment = 'Choose a treatment.'
  if (!v.date) e.date = 'Choose a preferred date.'
  else if (v.date < new Date().toISOString().slice(0, 10)) e.date = 'Choose a date from today onward.'
  return e
}
export default function Appointment() {
  const [v, setV] = useState(empty), [err, setErr] = useState({}), [done, setDone] = useState(false)
  const set = (k) => (ev) => setV({ ...v, [k]: ev.target.value })
  const submit = (ev) => {
    ev.preventDefault()
    const e = validate(v); setErr(e)
    if (!Object.keys(e).length) { setDone(true); setV(empty) } // demo only: nothing is sent anywhere
  }
  const F = ({ k, label, children }) => (
    <div className="field"><label htmlFor={k}>{label}</label>{children}
      {err[k] && <span className="err" id={`${k}-e`} role="alert">{err[k]}</span>}</div>
  )
  const p = (k) => ({ id: k, value: v[k], onChange: set(k), 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `${k}-e` : undefined })
  return (
    <section id="appointment" className="sec grey">
      <div className="wrap narrow">
        <div className="head"><h2>Request an Appointment</h2><p>Demo form only. Nothing is sent or booked.</p></div>
        {done ? (
          <div className="card ok" role="status"><CheckCircle2 size={40} />
            <h3>Request received (demo)</h3>
            <p>On a live site, the clinic would contact you to confirm a time. No appointment has been booked and no data was sent.</p>
            <button className="btn btn-navy" onClick={() => setDone(false)}>Make another request</button></div>
        ) : (
          <form className="card form" onSubmit={submit} noValidate>
            <F k="name" label="Patient name"><input {...p('name')} autoComplete="name" /></F>
            <F k="email" label="Email"><input {...p('email')} type="email" autoComplete="email" /></F>
            <F k="phone" label="Phone number"><input {...p('phone')} type="tel" autoComplete="tel" /></F>
            <F k="treatment" label="Treatment">
              <select {...p('treatment')}><option value="">Select a treatment</option>
                {TREATMENTS.map(([t]) => <option key={t}>{t}</option>)}</select></F>
            <F k="date" label="Preferred date"><input {...p('date')} type="date" /></F>
            <div className="field full"><label htmlFor="message">Message (optional)</label><textarea id="message" rows="3" value={v.message} onChange={set('message')} /></div>
            <button className="btn btn-teal full" type="submit">Submit appointment request</button>
          </form>
        )}
      </div>
    </section>
  )
}
