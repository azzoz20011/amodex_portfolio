import { useState } from 'react'
function RequestForm({ selectedService, onServiceChange }) {
  const [submitted, setSubmitted] = useState(false)
  const isMaterials = selectedService === 'Plastic raw materials'
  const handleSubmit = (event) => { event.preventDefault(); setSubmitted(true) }
  return <section className="section request-section" id="request"><div className="container request-grid">
    <div className="request-copy"><p className="eyebrow eyebrow--light"><span/> Start a conversation</p><h2>Tell us what your operation needs.</h2><p>Share the essential details and we’ll identify the appropriate next step for your requirement.</p><div className="request-note"><span>01</span><p><strong>Clear requirements</strong>Help us understand the scope and specifications.</p></div><div className="request-note"><span>02</span><p><strong>Focused follow-up</strong>We coordinate the right discussion for your request.</p></div></div>
    <form className="request-form" onSubmit={handleSubmit}>
      <div className="field field--full"><label htmlFor="service">I’m interested in</label><select id="service" value={selectedService} onChange={e => { onServiceChange(e.target.value); setSubmitted(false) }}><option>General requirements</option><option>Logistics solutions</option><option>Plastic raw materials</option><option>Procurement consulting</option></select></div>
      <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" placeholder="Your full name" required/></div>
      <div className="field"><label htmlFor="company">Company</label><input id="company" name="company" placeholder="Company name" required/></div>
      <div className="field"><label htmlFor="email">Business email</label><input id="email" name="email" type="email" placeholder="name@company.com" required/></div>
      <div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" placeholder="+966"/></div>
      {isMaterials && <><div className="field"><label htmlFor="material">Material type</label><select id="material" required defaultValue=""><option value="" disabled>Select material</option><option>PET</option><option>HDPE</option><option>LDPE</option><option>PP</option><option>PS</option><option>Other</option></select></div><div className="field"><label htmlFor="grade">Grade</label><input id="grade" placeholder="e.g. Injection grade" required/></div><div className="field"><label htmlFor="quantity">Required quantity</label><input id="quantity" placeholder="e.g. 25 MT" required/></div><div className="field"><label htmlFor="city">City</label><input id="city" placeholder="Delivery city" required/></div></>}
      <div className="field field--full"><label htmlFor="details">Requirement details</label><textarea id="details" rows="4" placeholder="Specifications, timeline, origin/destination, or other relevant details" required/></div>
      <button className="button button--primary button--full" type="submit">Send request</button>
      {submitted && <p className="form-success" role="status">Thank you. Your request is ready for review; connect this form to your preferred email or CRM endpoint before launch.</p>}
    </form>
  </div></section>
}
export default RequestForm
