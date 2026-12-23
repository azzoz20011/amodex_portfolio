import Logo from './Logo'
function Header({ onContact }) {
  return <header className="header" id="top"><div className="container header__inner"><Logo /><nav className="nav" aria-label="Main navigation"><a href="#services">Services</a><a href="#experience">Experience</a><button className="nav__contact" type="button" onClick={onContact}>Contact us</button></nav></div></header>
}
export default Header
