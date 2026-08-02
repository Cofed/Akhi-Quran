import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Reminders } from "@/components/reminders";
import { Features } from "@/components/features";
import { Schedule } from "@/components/schedule";
import { Pricing } from "@/components/pricing";
import { Payment } from "@/components/payment";
import { ZoomSection } from "@/components/zoom-section";
import { Register } from "@/components/register";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { BackToTop } from "@/components/back-to-top";
import { FloatingActions } from "@/components/floating-actions";
import { Loader } from "@/components/loader";
import { ParticlesInit } from "@/components/particles-init";

export default function HomePage() {
  return (
    <>
      <Loader />
      <ParticlesInit />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="relative">
        <Hero />
        <About />
        <Reminders />
        <Features />
        <Schedule />
        <Pricing />
        <Payment />
        <ZoomSection />
        <Register />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <FloatingActions />
    </>
  );
}
