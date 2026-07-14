import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Hero from "../components/Hero";
import Services from "../components/Services";
import OurWork from "../components/OurWork";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import BookConsultation from "../components/BookConsultation";
import Instagram from "../components/Instagram";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import ScrollTop from "../components/ScrollTop";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);

      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100);
      }

      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <>
      <Hero />

      <Services />

      <OurWork />

      <WhyChooseUs />

      <Testimonials />

      <BookConsultation />

      <Instagram />

      <Footer />

      <WhatsAppButton />

      <ScrollTop />
    </>
  );
};

export default Home;