import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { salonConfig } from "./config/salonConfig";
import { About } from "./components/About";
import { Booking } from "./components/Booking";
import { Contact } from "./components/Contact";
import { FloatingActions } from "./components/FloatingActions";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { PriceMenu } from "./components/PriceMenu";
import { Reviews } from "./components/Reviews";
import { Services } from "./components/Services";
import { Team } from "./components/Team";

export default function App() {
  const { sections, seoTitle } = salonConfig;
  const [service, setService] = useState("");

  useEffect(() => {
    document.title = seoTitle;
  }, [seoTitle]);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onSelectService={setService} />
        <PriceMenu />
        {sections.showGallery && <Gallery />}
        {sections.showTeam && <Team />}
        {sections.showReviews && <Reviews />}
        <Booking service={service} onServiceChange={setService} />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </MotionConfig>
  );
}
