import Logo from './Logo'
function Footer() {
  return <footer className="footer"><div className="container footer__main"><div><Logo compact/><p>Supply solutions, logistics services, and industrial consulting for manufacturers and businesses.</p></div><div className="footer__links"><strong>Navigate</strong><a href="#services">Services</a><a href="#request">Request form</a><a href="#experience">Experience</a></div><div className="footer__links"><strong>Contact</strong><a href="mailto:info@amodex.com">info@amodex.com</a><a href="https://wa.me/">WhatsApp</a><span>Saudi Arabia</span></div></div><div className="container footer__bottom"><span>© {new Date().getFullYear()} Amodex. All rights reserved.</span><span>Logistics &amp; Plastic Materials</span></div></footer>
}
export default Footer
