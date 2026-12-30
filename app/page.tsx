import Nav from '@/components/sections/Nav';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Facilities from '@/components/sections/Facilities';
import Training from '@/components/sections/Training';
import Membership from '@/components/sections/Membership';
import Timings from '@/components/sections/Timings';
import WhyChoose from '@/components/sections/WhyChoose';
import Testimonials from '@/components/sections/Testimonials';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';
import { gymConfig } from '@/config/gym';

export default function Page() {
  return (
    <>
      <Nav config={gymConfig} />
      <main>
        <Hero config={gymConfig} />
        <About config={gymConfig} />
        <Facilities config={gymConfig} />
        <Training config={gymConfig} />
        <Membership config={gymConfig} />
        <Timings config={gymConfig} />
        <WhyChoose />
        <Testimonials config={gymConfig} />
        <Faq config={gymConfig} />
        <Contact config={gymConfig} />
      </main>
      <Footer config={gymConfig} />
      <Motion />
    </>
  );
}
