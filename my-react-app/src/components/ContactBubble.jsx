import { useState } from 'react'

function ContactBubble({ language }) {
  const [open, setOpen] = useState(false)
  const ar = language === 'ar'
  const contacts = [
    { label: ar ? 'واتساب' : 'WhatsApp', href: 'https://wa.me/966579820656', type: 'whatsapp', icon: <path d="M16 3a12 12 0 0 0-10.2 18.3L4 28l6.9-1.8A12 12 0 1 0 16 3Zm6.8 17.2c-.3.9-1.8 1.7-2.5 1.8-.7.1-1.6.2-2.6-.1-4.6-1.5-7.3-5.8-7.5-6.2-.2-.3-1.7-2.3-1.7-4.4s1.1-3.1 1.5-3.5c.4-.4 1.6-.7 2.1.5l1.4 3.3c.1.4 0 .8-.4 1.2l-.8 1c-.3.4-.2.7 0 1.1 1.2 2.1 2.9 3.8 5.2 4.7.4.2.7.2.9-.1l1.4-1.7c.3-.4.6-.3 1-.2l3.1 1.5c.7.3 1 .5.9 1.8Z"/> },
    { label: ar ? 'البريد الإلكتروني' : 'Email', href: 'mailto:mohammed@amodex.com.sa', type: 'email', icon: <path d="M4 7h24v18H4V7Zm2.2 2 9.8 7.3L25.8 9H6.2ZM26 23V12.1l-10 7.4-10-7.4V23h20Z"/> },
    { label: ar ? 'اتصل بنا' : 'Call', href: 'tel:+966579820656', type: 'phone', icon: <path d="M9 4h4l2 6-2.7 2c1.2 2.7 3.1 4.6 5.8 5.8l2-2.7 6 2v4c0 2.7-2.2 4.8-4.9 4.6-7.7-.7-14.2-7.2-14.9-14.9C5.1 8.2 7.2 6 9.9 6H9V4Z"/> },
  ]
  const closeOnBlur = event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }
  return <div className={`contact-bubble ${open ? 'is-open' : ''}`} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={closeOnBlur}>
    <div className="contact-bubble__items">{contacts.map(item => <a key={item.href} className={`contact-bubble__item contact-bubble__item--${item.type}`} href={item.href} target={item.href.startsWith('https') ? '_blank' : undefined} rel="noreferrer" aria-label={item.label}><span>{item.label}</span><svg viewBox="0 0 32 32" aria-hidden="true">{item.icon}</svg></a>)}</div>
    <button type="button" className="contact-bubble__trigger" aria-expanded={open} aria-label={ar ? 'خيارات التواصل' : 'Contact options'} onClick={() => setOpen(value => !value)}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 5h20v16H15l-6 5v-5H6V5Zm5 7h10M11 16h7"/></svg></button>
  </div>
}
export default ContactBubble
