import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../public/css/styles.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Search from "./components/Search";
import FamilyTree from "./components/FamilyTree";
import Timeline from "./components/Timeline";
import Stories from "./components/Stories";
import Magazines from "./components/Magazines";
import Gallery from "./components/Gallery";
import VideoGallery from "./components/VideoGallery";
import Memorial from "./components/Memorial";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import DarkModeToggle from "./components/DarkModeToggle";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Stats />
      <Search />
      <FamilyTree />
      <Timeline />
      <Stories />
      <Magazines />
      <Gallery />
      <VideoGallery />
      <Memorial />
      <Contact />
      <Footer />
      <DarkModeToggle />
    </>
  );
}

export default App;
