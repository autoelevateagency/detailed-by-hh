import { About } from "@/components/sections/About/About";
import { Enquiry } from "@/components/sections/Enquiry/Enquiry";
import { Footer } from "@/components/sections/Footer/Footer";
import { Hero } from "@/components/sections/Hero/Hero";
import { Nav } from "@/components/sections/Nav/Nav";
import { Process } from "@/components/sections/Process/Process";
import { Services } from "@/components/sections/Services/Services";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";

export default function Home(): React.ReactElement {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Process />
        <Testimonials />
        <About />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
