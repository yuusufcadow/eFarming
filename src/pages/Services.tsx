
import ServicesHero from '../components/services/ServicesHero'
import ServicesIntro from '../components/services/ServicesIntro'
import ServicesGrid from '../components/services/ServicesGrid'
import ServicesCTA from '../components/services/ServicesCTA'
import ServiceApproach from '../components/services/ServiceApproach'
import Footer from '../components/Footer'

function Services() {
  return (
    <div>
        <ServicesHero/>
        <ServicesIntro/>
        <ServicesGrid/>
        <ServiceApproach/>
        <ServicesCTA/>
        <Footer/>
    </div>
  )
}

export default Services