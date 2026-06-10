import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AboutSection from "../components/sections/AboutSection";
import WhyChoose from "../components/sections/WhyChoose";
import CTA from "../components/sections/CTA";

const AboutUs = () => (
  <>
    <Header />
    <section className="bg-gradient-to-br from-blue-50/60 via-white to-indigo-50/40 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="text-xs font-bold tracking-[0.2em] text-blue-700 mb-3">ABOUT US</div>
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-900">Trusted Microsoft Software Partner</h1>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Genuine licenses, instant delivery, expert support — serving 50,000+ customers worldwide since 2020.</p>
      </div>
    </section>
    <AboutSection />
    <WhyChoose />
    <CTA />
    <Footer />
  </>
);

export default AboutUs;
