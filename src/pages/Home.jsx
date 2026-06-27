import React from "react";

import Navbar from "../components/navbar/Navbar";
import Hero from "../components/hero/Hero";
import Footer from "../components/footer/Footer";
import Work from "./Work";

function Home() {

  return (

    <div
      style={{
        backgroundColor: "#040404",
        minHeight: "100vh",
        color: "#ffffff"
      }}
    >

      <Navbar />

      <Hero />
      <Work />

      {/* <TrustedSection />

      <Stats />

      <Process />

      <ServicesSection />

      <IndustriesSection />

      <MaterialsSection />

      <PricingSection />

      <TestimonialsSection />

      <FaqSection />

      <ContactSection /> */}

      <Footer />

    </div>

  );
}

export default Home;