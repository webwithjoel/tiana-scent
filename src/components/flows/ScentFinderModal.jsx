import { useState } from 'react'
import { X } from 'lucide-react'
import { scentFamilies, scentStatements, scentTypes, scentRecipients, scentOccasions } from '../../data/scentOptions'
import { deliveryZones } from '../../data/deliveryZones'
import { saveStored } from '../../utils/storage'
import { whatsappLink } from '../../utils/whatsapp'
import ThankYouRedirect from './ThankYouRedirect'

export default function ScentFinderModal({ open, onClose }) {
  const [form, setForm] = useState({ budget:'', families:[], says:'', type:'', who:'', occasion:'', city:'', name:'', phone:'', note:'' })
  const [errors, setErrors] = useState('')
  const [thanks, setThanks] = useState(null)
  if (!open) return null
  const set = (key, value) => setForm((old) => ({ ...old, [key]:value }))
  const toggleFamily = (family) => set('families', form.families.includes(family) ? form.families.filter((item) => item !== family) : [...form.families, family])

  const submit = (event) => {
    event.preventDefault()
    if (Number(form.budget) < 2000 || !form.families.length || !form.says || !form.name.trim() || !form.phone.trim()) {
      setErrors('Please enter your budget, scent family, scent statement, name and WhatsApp number.')
      return
    }
    const message = `Hello Tiana Scent 👋\nI would like help finding my scent.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Budget:* ₦${Number(form.budget).toLocaleString('en-NG')}\n*Scent family:* ${form.families.join(', ')}\n*My scent should say:* ${form.says}\n*Looking for:* ${form.type || 'Not sure'}\n*For:* ${form.who || 'Me'}\n*Occasion:* ${form.occasion || 'Not specified'}\n*City:* ${form.city || 'Not specified'}\n\nNotes: ${form.note || 'None'}\n\nPlease recommend options within my budget. Thank you!`
    saveStored('tiana-scent-finder', form)
    setThanks({ message:whatsappLink(message), title:`Thank you, ${form.name}! Tiana will pick scents just for you. Taking you to WhatsApp now…` })
  }

  return (
    <>
      <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Find Your Scent">
        <div className="flow-modal">
          <div className="flow-header"><h2>Find Your Scent</h2><button onClick={onClose} aria-label="Close"><X /></button></div>
          <form onSubmit={submit}>
            {errors && <p className="form-error" role="alert">{errors}</p>}
            <label>Budget (₦)<input type="number" min="2000" value={form.budget} onChange={(event) => set('budget', event.target.value)} placeholder="2000" /></label>
            <div className="budget-chips">{[5000,10000,20000,50000].map((amount) => <button type="button" key={amount} onClick={() => set('budget', amount)}>₦{amount.toLocaleString('en-NG')}</button>)}</div>
            <fieldset><legend>What kind of scent?</legend><div className="chip-list">{scentFamilies.map((item) => <button type="button" className={form.families.includes(item) ? 'active' : ''} key={item} onClick={() => toggleFamily(item)}>{item}</button>)}</div></fieldset>
            <label>What should your scent say?<select value={form.says} onChange={(event) => set('says', event.target.value)}><option value="">Choose one</option>{scentStatements.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label>What are you looking for?<select value={form.type} onChange={(event) => set('type', event.target.value)}><option value="">Not sure</option>{scentTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label>Who is it for?<select value={form.who} onChange={(event) => set('who', event.target.value)}><option value="">Choose one</option>{scentRecipients.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label>Occasion<select value={form.occasion} onChange={(event) => set('occasion', event.target.value)}><option value="">Optional</option>{scentOccasions.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label>Your city<select value={form.city} onChange={(event) => set('city', event.target.value)}><option value="">Choose city</option>{deliveryZones.map((zone) => <option key={zone.city}>{zone.city}</option>)}</select></label>
            <div className="field-row"><label>Your name<input value={form.name} onChange={(event) => set('name', event.target.value)} /></label><label>WhatsApp number<input value={form.phone} onChange={(event) => set('phone', event.target.value)} /></label></div>
            <label>Anything else?<textarea value={form.note} onChange={(event) => set('note', event.target.value)} /></label>
            <button className="button button-ink flow-submit" type="submit">Send My Scent Request</button>
          </form>
        </div>
      </div>
      {thanks && <ThankYouRedirect open={true} message={thanks.message} title={thanks.title} onClose={onClose} />}
    </>
  )
}
