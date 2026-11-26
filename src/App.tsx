/*
 * The landing page: Tailark Dusk sections in order. Remove, reorder or add sections here.
 * Each section's text, images and links live in its own file in src/sections.
 * Menu and buttons link to section ids: #features, #about, #pricing, #testimonials, #faq, #contact.
 */
import HeroSection from '@/sections/hero'
import LogoCloud from '@/sections/logo-cloud'
import PhotoFeatures from '@/sections/photo-features'
import Content from '@/sections/content'
import Stats from '@/sections/stats'
import Pricing from '@/sections/pricing'
import Testimonials from '@/sections/testimonials'
import FAQs from '@/sections/faqs'
import CallToAction from '@/sections/call-to-action'
import Contact from '@/sections/contact'
import Footer from '@/sections/footer'

export default function App() {
    return (
        <>
            <HeroSection />
            <LogoCloud />
            <PhotoFeatures />
            <Content />
            <Stats />
            <Pricing />
            <Testimonials />
            <FAQs />
            <CallToAction />
            <Contact />
            <Footer />
        </>
    )
}
