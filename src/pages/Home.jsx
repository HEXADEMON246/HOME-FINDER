import Hero from "../components/home/Hero/Hero";
import Categories from "../components/home/Categories/Categories";
import Featured from "../components/home/Featured/Featured";
import HowItWorks from "../components/home/HowItWorks/HowItWorks";
import WhyChoose from "../components/home/WhyChoose/WhyChoose";
import CTA from "../components/home/CTA/CTA";

const Home = () => {
  return (
    <>
      <Hero />
      <Categories />
      <Featured />
      <HowItWorks />
      <WhyChoose />
      <CTA />
    </>
  );
};

export default Home;
