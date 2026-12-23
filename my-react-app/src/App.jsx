import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import RequestForm from './components/RequestForm'
import Experience from './components/Experience'
import Footer from './components/Footer'
import ContactBubble from './components/ContactBubble'
import './App.css'

function App() {
  const [language, setLanguage] = useState('en')
  const [selectedService, setSelectedService] = useState('General requirements')
  const openRequest = (service) => {
    setSelectedService(service)
    window.setTimeout(() => document.querySelector('#request')?.scrollIntoView({ behavior: 'smooth' }), 0)
  }
  const isArabic = language === 'ar'
  return <div className="site-shell" dir={isArabic ? 'rtl' : 'ltr'} lang={language}>
    <Header language={language} onLanguageChange={setLanguage} onContact={() => openRequest('General requirements')} />
    <main><Hero language={language} onContact={() => openRequest('General requirements')} /><Services language={language} onRequest={openRequest} /><RequestForm language={language} selectedService={selectedService} onServiceChange={setSelectedService} /><Experience language={language} /></main>
    <Footer language={language} />
    <ContactBubble language={language} />
  </div>
}
export default App
