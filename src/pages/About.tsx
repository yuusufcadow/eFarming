
import AboutHero from '../components/about/AboutHero'
import MissionVision from '../components/about/MissionVision'
import LookingAhead from '../components/LookingAhead'
import Principles from '../components/about/Principles'
import Stats from '../components/about/Stats'
import WhoWeAre from '../components/about/WhoWeAre'
import Footer from '../components/Footer'
import ClientTestimonials from '../components/Testimonials'

function About() {
  return (
    <div>
        <AboutHero/>
        <WhoWeAre/>
        <MissionVision/>
        <LookingAhead/>
        <Principles/>
        <Stats/>
        <ClientTestimonials/>
        <Footer/>
    </div>
  )
}

export default About