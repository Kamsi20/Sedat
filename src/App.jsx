import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Process from "./components/Process.jsx";
import { Partnerships, Testimonials } from "./components/Partnerships.jsx";
import { Contact, Footer } from "./components/Contact.jsx";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-ink">
      <Hero />
      <main>
        <About />
        <Services />
        <Process />
        <Partnerships />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
