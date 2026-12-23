import ServiceIcon from './ServiceIcon'
function ServiceCard({ icon, kicker, title, description, tags, buttonLabel, service, onRequest }) {
  return <article className="service-card"><div className="service-card__top"><div className="service-card__icon"><ServiceIcon type={icon}/></div><span>{kicker}</span></div><h3>{title}</h3><p>{description}</p><ul aria-label={`${title} capabilities`}>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul><button type="button" className="card-action" onClick={() => onRequest(service)}>{buttonLabel}</button></article>
}
export default ServiceCard
