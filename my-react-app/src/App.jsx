import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import RequestForm from './components/RequestForm'
import Experience from './components/Experience'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [selectedService, setSelectedService] = useState('General requirements')
  const openRequest = (service) => {
    setSelectedService(service)
    window.setTimeout(() => document.querySelector('#request')?.scrollIntoView({ behavior: 'smooth' }), 0)
  }
  return <div className="site-shell">
    <Header onContact={() => openRequest('General requirements')} />
    <main><Hero onContact={() => openRequest('General requirements')} /><Services onRequest={openRequest} /><RequestForm selectedService={selectedService} onServiceChange={setSelectedService} /><Experience /></main>
    <Footer />
  </div>
}
export default App
