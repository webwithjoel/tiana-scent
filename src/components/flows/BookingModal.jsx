import { useState } from 'react'
import { X } from 'lucide-react'
import { bookingServices, makeupLooks, nailStyles } from '../../data/bookingOptions'
import { saveStored } from '../../utils/storage'
import { whatsappLink } from '../../utils/whatsapp'
import ThankYouRedirect from './ThankYouRedirect'

export default function BookingModal({ open, onClose, initialLook }) {
  const [form, setForm] = useState({ services:[], look:initialLook || '', nails:'', date:'', time:'', where:'', address:'', people:1, note:'', name:'', phone:'' })
  const [errors, setErrors] = useState('')
  const [thanks, setThanks] = useState(null)
  if (!open) return null
  const set = (key, value) => setForm((old) => ({ ...old, [key]:value }))
  const toggleService = (service) => set('services', form.services.includes(service) ? form.services.filter((item) => item !== service) : [...form.services, service])

  const submit = (event) => {
    event.preventDefault()
    if (!form.services.length || !form.date || !form.time || !form.where || !form.name.trim() || !form.phone.trim() || (form.where === 'Come to me' && !form.address.trim())) {
      setErrors('Please complete the required booking fields.')
      return
    }
    if (form.services.includes('Makeup') && !form.look) { setErrors('Please choose a makeup look.') ; return }
    if (form.services.includes('Nails') && !form.nails) { setErrors('Please choose a nail style.') ; return }
    const message = `Hello Tiana Scent 👋\nI would like to book makeup / nails.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Service:* ${form.services.join(' & ')}\n*Look:* ${form.look || 'Not applicable'}\n*Nail style:* ${form.nails || 'Not applicable'}\n*Date:* ${form.date} (${form.time})\n*Where:* ${form.where} ${form.address}\n*People:* ${form.people}\n\nNotes: ${form.note || 'None'}\n\nPlease confirm availability and the price. Thank you!`
    saveStored('tiana-scent-booking', form)
    setThanks({ message:whatsappLink(message), title:`Thank you, ${form.name}! We have your booking request. Tiana will confirm your date on WhatsApp. Taking you there now…` })
  }

  return (
    <>
      <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Makeup and Nails booking">
        <div className="flow-modal">
          <div className="flow-header"><h2>Book Makeup &amp; Nails</h2><button onClick={onClose} aria-label="Close"><X /></button></div>
          <form onSubmit={submit}>
            {errors && <p className="form-error" role="alert">{errors}</p>}
            <fieldset><legend>Service</legend><div className="chip-list">{bookingServices.map((item) => <button type="button" className={form.services.includes(item) ? 'active' : ''} key={item} onClick={() => toggleService(item)}>{item}</button>)}</div></fieldset>
            {form.services.includes('Makeup') && <label>Look<select value={form.look} onChange={(event) => set('look', event.target.value)}><option value="">Choose a look</option>{makeupLooks.map((item) => <option key={item}>{item}</option>)}</select></label>}
            {form.services.includes('Nails') && <label>Nail style<select value={form.nails} onChange={(event) => set('nails', event.target.value)}><option value="">Choose a style</option>{nailStyles.map((item) => <option key={item}>{item}</option>)}</select></label>}
            <div className="field-row"><label>Date<input type="date" value={form.date} onChange={(event) => set('date', event.target.value)} /></label><label>Preferred time<select value={form.time} onChange={(event) => set('time', event.target.value)}><option value="">Choose time</option>{['Morning','Afternoon','Evening'].map((item) => <option key={item}>{item}</option>)}</select></label></div>
            <fieldset><legend>Where?</legend><div className="chip-list">{['At the studio','Come to me'].map((item) => <button type="button" className={form.where === item ? 'active' : ''} key={item} onClick={() => set('where', item)}>{item}</button>)}</div></fieldset>
            {form.where === 'Come to me' && <label>Address / city<input value={form.address} onChange={(event) => set('address', event.target.value)} /></label>}
            <label>Number of people<input type="number" min="1" value={form.people} onChange={(event) => set('people', event.target.value)} /></label>
            <label>Notes<textarea value={form.note} onChange={(event) => set('note', event.target.value)} placeholder="Inspiration, skin tone, outfit colour" /></label>
            <div className="field-row"><label>Your name<input value={form.name} onChange={(event) => set('name', event.target.value)} /></label><label>WhatsApp number<input value={form.phone} onChange={(event) => set('phone', event.target.value)} /></label></div>
            <button className="button button-ink flow-submit" type="submit">Request My Booking</button>
          </form>
        </div>
      </div>
      {thanks && <ThankYouRedirect open={true} message={thanks.message} title={thanks.title} onClose={onClose} />}
    </>
  )
}
