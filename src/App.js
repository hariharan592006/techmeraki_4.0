import About from "./components/About";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import FloatingLines from "./components/FloatingLines";
import "./App.css";
import EventHighlights from "./components/EventHighlights";
import OurEvents from "./components/OurEvents";
import Guidelines from "./components/Guidelines";
import OurGallery from "./components/OurGallery";
import Footer from "./components/Footer";
import AchievementCarousel from "./components/AchievementCarousel";

function App(){
  return (

    <div className="app-container">

      {/* Background Waves */}
      <FloatingLines
        enabledWaves={["top","middle","bottom"]}
        lineCount={5}
        lineDistance={5}
        bendRadius={5}
        bendStrength={-0.5}
        interactive={true}
        parallax={true}
      />

      {/* Website Content */}
      <div className="content">
        <Navbar/>
        <HeroSection/>
        <About/>
        <EventHighlights/>
        <AchievementCarousel />
        <OurEvents/>
        <Guidelines/>
        <OurGallery/>
        <Footer/>
      </div>

    </div>

  )
}

export default App;