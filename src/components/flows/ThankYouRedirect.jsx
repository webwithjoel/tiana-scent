import { useEffect } from 'react'
import { X } from 'lucide-react'

export default function ThankYouRedirect({ open, message, title, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const timer = window.setTimeout(() => {
      window.location.href = message
    }, 2500)
    return () => window.clearTimeout(timer)
  }, [open, message])

  if (!open) return null
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="thank-you">
        <button className="modal-close" onClick={onClose} aria-label="Close"><X /></button>
        <div className="thank-mark">✓</div>
        <h2>{title}</h2>
        <p>Taking you to WhatsApp now…</p>
        <a className="button wa-button" href={message}>Open WhatsApp now</a>
      </div>
    </div>
  )
}
