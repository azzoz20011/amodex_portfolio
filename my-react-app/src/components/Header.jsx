import Logo from './Logo'
function Header({ onContact, language, onLanguageChange }) {
  const ar = language === 'ar'
  return <header className="header" id="top"><div className="container header__inner"><Logo /><nav className="nav" aria-label={ar ? 'التنقل الرئيسي' : 'Main navigation'}><a href="#services">{ar ? 'الخدمات' : 'Services'}</a><a href="#experience">{ar ? 'الخبرة' : 'Experience'}</a><button className="language-toggle" type="button" onClick={() => onLanguageChange(ar ? 'en' : 'ar')} aria-label={ar ? 'Switch to English' : 'التبديل إلى العربية'}>{ar ? 'EN' : 'العربية'}</button><button className="nav__contact" type="button" onClick={onContact}>{ar ? 'تواصل معنا' : 'Contact us'}</button></nav></div></header>
}
export default Header
