import React from "react";
import Header from "../../components/component/Header";
import Navbar from "../../components/component/Navbar";
import WeOffers from "../../components/home-page/WeOffers";
import Footer from "../../components/component/FooterSection";
import HeroSection from "../../components/home-page/HeroSection";

const HomePage = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <HeroSection />
      <div className="px-[8%]">
        <WeOffers />
      </div>
      <Footer />
    </div>
  );
};

export default HomePage;
