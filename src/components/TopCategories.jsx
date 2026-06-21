import React from "react";
import { useNavigate } from "react-router-dom";
import "./TopCategories.css";

import womensWear from "../assets/womens_wear.jpg";
import mensWear from "../assets/mens_wear.jpg";
import kidsWear from "../assets/kids_wear.jpg";
import accessories from "../assets/accessories1.jpg";

import mobile from "../assets/mobile.jpg";
import laptop from "../assets/laptop.jpg";
import watches from "../assets/watches.jpg";
import microwave from "../assets/microwave.jpg";

const TopCategories = () => {

  const navigate = useNavigate();

  const collections = [
    {
    
      link: "/fashion",
      items: [
        { image: womensWear, name: "Women's Wear" },
        { image: mensWear, name: "Men's Wear" },
        { image: kidsWear, name: "Kids Fashion" },
        { image: accessories, name: "Accessories" },
      ],
    },
    {
      
      link: "/electronics",
      items: [
        { image: mobile, name: "Mobile" },
        { image: laptop, name: "Laptop" },
        { image: watches, name: "Watches" },
        { image: microwave, name: "Microwave" },
      ],
    },
  ];

  return (
    <>
      <div className="category-heading">
        <h2>Top Categories</h2>
        <p>Explore Trending Collections</p>
      </div>

      <section className="collection-section">
        {collections.map((collection, index) => (
          <div className="collection-card" key={index}>
            <h3>{collection.title}</h3>

            <div className="collection-grid">
              {collection.items.map((item, idx) => (
                <div className="item" key={idx}>
                  <img src={item.image} alt={item.name} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>

            <button
              className="see-more-btn"
              onClick={() => navigate(collection.link)}
            >
              See More
            </button>

          </div>
        ))}
      </section>
    </>
  );
};

export default TopCategories;