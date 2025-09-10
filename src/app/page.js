import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Footer from "./components/Footer";
import ImageCarousel from "./components/ImageCarousel";
import AboutUs from "./components/AboutUs";
import Review from "./components/Review";
import ContactSection from "./components/ContactSection";
import BA from "./components/BA";




export default function Home() {
  return (
    <div className="font-sans">
      <Navbar />
      <ImageCarousel />
      <AboutUs />
      <Services />
      <BA />
      <Review />
      <ContactSection />
      <Footer />
    </div>
  );
}
