

import Hero from "../sections/HeroSection";
import Stats from "../sections/StatsSection";
import Brands from "../sections/Brands";
import CoursesSection from "../sections/CoursesSection";
import WhyChoose from "../sections/WhyChoose";
import LearningExperience from "../sections/LearningExperience";
import CareerSection from "../sections/CareerSection";
import Process from "../sections/Process";
import Testimonials from "../sections/Testimonials";
import Placement from "../sections/Placement";
import FAQ from "../sections/FAQ";
import CTA from "../sections/CTA";

const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <Brands />
      <CoursesSection />
      <WhyChoose />
      <LearningExperience />
      <CareerSection />
      <Process />
      <Testimonials />
      <Placement />
      <FAQ />
      <CTA />
    </>
  );
};

export default Home;