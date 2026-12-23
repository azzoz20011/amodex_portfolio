import { useState } from 'react'
function RequestForm({ selectedService, onServiceChange, language }) {
  const [submitted, setSubmitted] = useState(false)
  const isMaterials = selectedService === 'Plastic raw materials'
  const ar = language === 'ar'
  const t = ar ? {
    start:'ابدأ المحادثة', heading:'أخبرنا بما تحتاجه عملياتك.', intro:'شاركنا التفاصيل الأساسية وسنحدد الخطوة المناسبة لمتطلباتك.', clear:'متطلبات واضحة', clearText:'ساعدنا على فهم النطاق والمواصفات.', follow:'متابعة مركّزة', followText:'ننسّق النقاش المناسب لطلبك.', interest:'الخدمة المطلوبة', general:'متطلبات عامة', logistics:'حلول لوجستية', materials:'مواد خام بلاستيكية', consulting:'استشارات المشتريات', name:'الاسم', namePh:'الاسم الكامل', company:'الشركة', companyPh:'اسم الشركة', email:'البريد الإلكتروني للعمل', phone:'رقم الهاتف', material:'نوع المادة', selectMaterial:'اختر المادة', grade:'الدرجة', gradePh:'مثال: درجة الحقن', quantity:'الكمية المطلوبة', quantityPh:'مثال: 25 طن متري', city:'المدينة', cityPh:'مدينة التسليم', details:'تفاصيل المتطلب', detailsPh:'المواصفات أو الجدول الزمني أو نقطة الانطلاق والوجهة أو أي تفاصيل أخرى', send:'إرسال الطلب', success:'شكراً لك. طلبك جاهز للمراجعة؛ اربط هذا النموذج ببريدك الإلكتروني أو نظام إدارة العملاء قبل الإطلاق.'
  } : {
    start:'Start a conversation', heading:'Tell us what your operation needs.', intro:'Share the essential details and we’ll identify the appropriate next step for your requirement.', clear:'Clear requirements', clearText:'Help us understand the scope and specifications.', follow:'Focused follow-up', followText:'We coordinate the right discussion for your request.', interest:'I’m interested in', general:'General requirements', logistics:'Logistics solutions', materials:'Plastic raw materials', consulting:'Procurement consulting', name:'Name', namePh:'Your full name', company:'Company', companyPh:'Company name', email:'Business email', phone:'Phone', material:'Material type', selectMaterial:'Select material', grade:'Grade', gradePh:'e.g. Injection grade', quantity:'Required quantity', quantityPh:'e.g. 25 MT', city:'City', cityPh:'Delivery city', details:'Requirement details', detailsPh:'Specifications, timeline, origin/destination, or other relevant details', send:'Send request', success:'Thank you. Your request is ready for review; connect this form to your preferred email or CRM endpoint before launch.'
  }
  const handleSubmit = (event) => { event.preventDefault(); setSubmitted(true) }
  return <section className="section request-section" id="request"><div className="container request-grid">
    <div className="request-copy"><p className="eyebrow eyebrow--light"><span/> {t.start}</p><h2>{t.heading}</h2><p>{t.intro}</p><div className="request-note"><span>01</span><p><strong>{t.clear}</strong>{t.clearText}</p></div><div className="request-note"><span>02</span><p><strong>{t.follow}</strong>{t.followText}</p></div></div>
    <form className="request-form" onSubmit={handleSubmit}>
      <div className="field field--full"><label htmlFor="service">{t.interest}</label><select id="service" value={selectedService} onChange={e => { onServiceChange(e.target.value); setSubmitted(false) }}><option value="General requirements">{t.general}</option><option value="Logistics solutions">{t.logistics}</option><option value="Plastic raw materials">{t.materials}</option><option value="Procurement consulting">{t.consulting}</option></select></div>
      <div className="field"><label htmlFor="name">{t.name}</label><input id="name" name="name" placeholder={t.namePh} required/></div>
      <div className="field"><label htmlFor="company">{t.company}</label><input id="company" name="company" placeholder={t.companyPh} required/></div>
      <div className="field"><label htmlFor="email">{t.email}</label><input id="email" name="email" type="email" placeholder="name@company.com" required/></div>
      <div className="field"><label htmlFor="phone">{t.phone}</label><input id="phone" name="phone" type="tel" placeholder="+966"/></div>
      {isMaterials && <><div className="field"><label htmlFor="material">{t.material}</label><select id="material" required defaultValue=""><option value="" disabled>{t.selectMaterial}</option><option>PET</option><option>HDPE</option><option>LDPE</option><option>PP</option><option>PS</option><option>{ar ? 'أخرى' : 'Other'}</option></select></div><div className="field"><label htmlFor="grade">{t.grade}</label><input id="grade" placeholder={t.gradePh} required/></div><div className="field"><label htmlFor="quantity">{t.quantity}</label><input id="quantity" placeholder={t.quantityPh} required/></div><div className="field"><label htmlFor="city">{t.city}</label><input id="city" placeholder={t.cityPh} required/></div></>}
      <div className="field field--full"><label htmlFor="details">{t.details}</label><textarea id="details" rows="4" placeholder={t.detailsPh} required/></div>
      <button className="button button--primary button--full" type="submit">{t.send}</button>
      {submitted && <p className="form-success" role="status">{t.success}</p>}
    </form>
  </div></section>
}
export default RequestForm
