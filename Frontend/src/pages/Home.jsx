import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import CreatorShowcase from "../components/CreatorShowcase.jsx";
import Community from "../components/Community.jsx";
import Cta from "../components/Cta.jsx";
import Footer from "../components/Footer.jsx";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <CreatorShowcase />
      <Community />
      <Cta />
      <Footer />
    </>
  );
};

export default Home;
