import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import CourseMap from '@/components/sections/CourseMap'
import Membership from '@/components/sections/Membership'
import Events from '@/components/sections/Events'
import Gallery from '@/components/sections/Gallery'
import Testimonials from '@/components/sections/Testimonials'
import Footer from '@/components/sections/Footer'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function Home() {
  return (
    <>
      <main id="main-content">
        <Hero />
        <About />
        <Gallery />
        <Testimonials />
        <CourseMap />
        <Membership />
        <Events />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  )
}
