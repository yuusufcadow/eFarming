
import AboutEFarming from '../components/AboutEFarming'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import LookingAhead from '../components/LookingAhead'
import Partnership from '../components/Partnership'
import Principles from '../components/Principles'
import Stats from '../components/Stats'
import Testimonials from '../components/Testimonials'
import WhyChooseUs from '../components/WhyChooseUs'

function Home() {
  return (
    <div>
        <Hero />
        <Partnership />
        <AboutEFarming/>
        <WhyChooseUs />
        <Stats/>
        <LookingAhead/>
        <Principles/>
        <Testimonials/>
        <Footer/>
    </div>
  )
}

export default Home