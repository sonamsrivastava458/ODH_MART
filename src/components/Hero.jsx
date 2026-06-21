import React, { useEffect, useState } from "react";
import "./Hero.css";

import banner1 from "../assets/banner.png";
import banner2 from "../assets/banner1.png";
import banner3 from "../assets/banner2.png";

import {
  FaTruck,
  FaCalendarCheck,
  FaArrowsRotate,
  FaArrowRight,
} from "react-icons/fa6";

import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  // last me first image dubara add
  const banners = [banner1, banner2, banner3, banner1];

  const [currentBanner, setCurrentBanner] = useState(0);
  const [transition, setTransition] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentBanner === banners.length - 1) {
      setTimeout(() => {
        setTransition(false);
        setCurrentBanner(0);

        setTimeout(() => {
          setTransition(true);
        }, 50);
      }, 800);
    }
  }, [currentBanner, banners.length]);

  return (
    <section className="hero-wrapper">
      <div className="hero-card">

        {/* LEFT CONTENT */}

        <div className="hero-content">

          <h1>
            Smart Shopping
            <br />
            For <span>Everyone</span>
          </h1>

          <p>
            Discover Fashion, Electronics, Home Essentials,
            Beauty & Grocery Products At Unbeatable Prices.
          </p>

          <div className="hero-btns">

            <button
              className="shop-btn"
              onClick={() => navigate("/shop")}
            >
              Shop Now <FaArrowRight />
            </button>

            <button
              className="deal-btn"
              onClick={() => navigate("/deals")}
            >
              Explore Deals <FaArrowRight />
            </button>

          </div>

          <div className="hero-features">

            <span>
              <FaTruck />
              Free Delivery
            </span>

            <span>
              <FaCalendarCheck />
              Secure Payment
            </span>

            <span>
              <FaArrowsRotate />
              Easy Returns
            </span>

          </div>

        </div>

        {/* RIGHT IMAGE SLIDER */}

        <div className="hero-image-slider">

          <div
            className="slider-track"
            style={{
              transform: `translateX(-${currentBanner * 100}%)`,
              transition: transition
                ? "transform 0.8s ease-in-out"
                : "none",
            }}
          >

            {banners.map((banner, index) => (
              <div className="slide" key={index}>
                <img src={banner} alt="banner" />
              </div>
            ))}

          </div>

        </div>

      </div>

      <div className="slider-dots">

        {[banner1, banner2, banner3].map((_, index) => (
          <span
            key={index}
            className={
              currentBanner % 3 === index
                ? "dot active-dot"
                : "dot"
            }
          />
        ))}

      </div>

    </section>
  );
};

export default Hero;