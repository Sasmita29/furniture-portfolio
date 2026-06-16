import Navbar from "./components/Navbar";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Collections from "./components/Collections.jsx";
import Projects from "./components/Projects.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";

function App() {
  return (
      <>
        <Navbar />
        <Hero/>
        <About/>
          <Collections/>
          <Projects/>
          <WhyChooseUs/>
          <Testimonials/>
          <Contact/>
          <Footer/>
          <WhatsAppButton/>
      </>
  );
}

export default App;