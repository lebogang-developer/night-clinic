import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./components/sections/Hero";
import AboutDoctor from "./components/sections/AboutDoctor";
import Services from "./components/sections/Services";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import HowItWorks from "./components/sections/HowItWorks";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";

import BookAppointment from "./pages/BookAppointment";
import ScrollToTop from "./components/ScrollToTop";

// Existing landing page
function HomePage() {
  return (
    <main>
      <Hero />
      <AboutDoctor />
      <Services />
      <WhyChooseUs />
      <HowItWorks />
      <FAQ />
      <Contact />
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-white">
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/book-appointment" element={<BookAppointment />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
