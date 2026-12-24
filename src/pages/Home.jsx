// The page is just the sections stacked top to bottom
import NavBar from '../components/NavBar.jsx'
import Hero from '../components/Hero.jsx'
import Service from '../components/Service.jsx'
import Why from '../components/Why.jsx'
import Contact from '../components/Contact.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <>
      <NavBar />
      <Hero />
      <Service />
      <Why />
      <Contact />
      <Footer />
    </>
  )
}
