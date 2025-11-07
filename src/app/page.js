import AboutSection from "@/components/custom/About";
import Books from "@/components/custom/Books";
import Contact from "@/components/custom/Contact";
import Footer from "@/components/custom/Footer";
import HeroSection from "@/components/custom/Hero";
import Navbar from "@/components/custom/Navbar";
import ReadyToTalk from "@/components/custom/ReadyToTalk";
import Shop from "@/components/custom/Shop";

export default function Home() {
  return (
    <div className="">
      <HeroSection />
      <Navbar />
      <div className="max-w-7xl mx-auto ">
        <AboutSection />
      </div>
      <div className="w-full bg-purple-50 py-8 ">
        <div className="max-w-7xl mx-auto ">
          <Shop />
          <ReadyToTalk />
          <Books />
        </div>
      </div>
      <Contact />
      <Footer />

    </div>
  );
}
