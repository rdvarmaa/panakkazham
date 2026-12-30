import React, { useState, useEffect } from 'react';
import './Hero.css';

// Get base URL for assets
const baseUrl = import.meta.env.BASE_URL;

// Sample images from different albums
const collageImages = [
  `${baseUrl}images/albums/Wintage/achanammavalliamma.jpg`,
  `${baseUrl}images/albums/Wintage/faamily.jpg`,
  `${baseUrl}images/albums/Wintage/DSC02517.JPG`,
  `${baseUrl}images/albums/Wintage/DSCN1060.JPG`,
  `${baseUrl}images/albums/Indore/51543367_2023256994409546_1157427337617211392_n.jpg`,
  `${baseUrl}images/albums/Indore/51666619_2023261921075720_448113325474054144_n.jpg`,
  `${baseUrl}images/albums/Indore/51720753_2023258447742734_6934640456521220096_n.jpg`,
  `${baseUrl}images/albums/Indore/51858196_2023256667742912_7122835765834285056_n.jpg`,
  `${baseUrl}images/albums/Krishnadeepam%202015/P_20150808_153444.jpg`,
  `${baseUrl}images/albums/Krishnadeepam%202015/P_20150808_193355.jpg`,
  `${baseUrl}images/albums/Krishnadeepam%202015/P_20150809_102527.jpg`,
  `${baseUrl}images/albums/Krishnadeepam%202015/P_20150809_104139.jpg`,
  `${baseUrl}images/albums/Krishnadeepam%202017/464756310_8472976552770859_661591656986774457_n.jpg`,
  `${baseUrl}images/albums/Krishnadeepam%202017/464833727_8472975219437659_7757307232969665447_n.jpg`,
  `${baseUrl}images/albums/Krishnadeepam%202017/464855068_8472976546104193_5548471476503082016_n.jpg`,
  `${baseUrl}images/albums/Krishnadeepam%202017/464907221_8472975999437581_8073854662703496195_n.jpg`,
  `${baseUrl}images/albums/Families/467612040_10233560665495185_2825568408929698837_n.jpg`,
  `${baseUrl}images/albums/Wintage/1-2.jpg`,
  `${baseUrl}images/albums/Wintage/3-1.jpg`,
  `${baseUrl}images/albums/Wintage/10-1.jpg`,
];

function Hero() {
  const [gridImages, setGridImages] = useState([]);
  const [fadeIndex, setFadeIndex] = useState(-1);

  // Initialize grid with random images
  useEffect(() => {
    const shuffled = [...collageImages].sort(() => Math.random() - 0.5);
    setGridImages(shuffled.slice(0, 12));
  }, []);

  // Randomly swap images with fade effect
  useEffect(() => {
    const interval = setInterval(() => {
      const randomGridIndex = Math.floor(Math.random() * 12);
      const randomImageIndex = Math.floor(Math.random() * collageImages.length);

      setFadeIndex(randomGridIndex);

      setTimeout(() => {
        setGridImages(prev => {
          const newImages = [...prev];
          newImages[randomGridIndex] = collageImages[randomImageIndex];
          return newImages;
        });
        setFadeIndex(-1);
      }, 500);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero">
      {/* Animated Collage Background */}
      <div className="collage-grid">
        {gridImages.map((img, index) => (
          <div
            key={index}
            className={`collage-cell ${fadeIndex === index ? 'fading' : ''}`}
          >
            <img src={img} alt="" />
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Content */}
      <div className="hero-content">
        <div className="container text-center">
          <h1 className="hero-title">Welcome to Panakkazhathidam</h1>
          <p className="hero-tagline">"Connecting Generations, Celebrating Legacy"</p>
          <a href="#family-tree" className="hero-btn">
            Explore Family Tree
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
