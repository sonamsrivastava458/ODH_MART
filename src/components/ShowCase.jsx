import React from "react";
import { useNavigate } from "react-router-dom";
import "./Showcase.css";

import kettle from "../assets/kettle.jpg";
import blender from "../assets/blender.jpg";
import riceCooker from "../assets/rice_cooker.jpg";
import coffeeMug from "../assets/coffee_mug.jpg";

import unicorn from "../assets/unicorn.jpg";
import fourCandies from "../assets/fourcandies.jpg";
import pencil from "../assets/pencil.jpg";
import shutterstock from "../assets/shutterstock1.jpg";

import furniture from "../assets/furniture.jpg";
import lighting from "../assets/lighting.jpg";
import decor from "../assets/decor.jpg";
import storage from "../assets/storage.jpg";

import skincare from "../assets/skincare.jpg";
import makeup from "../assets/makeup.jpg";
import perfume from "../assets/perfume.jpg";
import haircare from "../assets/haircare.jpg";
const Showcase = () => {
  const navigate = useNavigate();
  const showcaseData = [
    {
      title: "Cookware & Dining",
      route: "/cookware-dining",
      products: [
        { image: kettle, name: "Kettle" },
        { image: blender, name: "Blender" },
        { image: riceCooker, name: "Rice Cooker" },
        { image: coffeeMug, name: "Coffee Mug" },
      ],
    },
    {
      title: "Stationery",
       route: "/stationery",
      products: [
        { image: unicorn, name: "Unicorn" },
        { image: fourCandies, name: "Four Candies" },
        { image: pencil, name: "Pencil" },
        { image: shutterstock, name: "Shutter Stock" },
      ],
    },
    {
      title: "Home Essentials",
       route: "/home-essentials",
      products: [
        { image: furniture, name: "Furniture" },
        { image: lighting, name: "Lighting" },
        { image: decor, name: "Decor" },
        { image: storage, name: "Storage" },
      ],
    },
    {
      title: "Beauty & Care",
        route: "/beauty-care",
      products: [
        { image: skincare, name: "Skin Care" },
        { image: makeup, name: "Makeup" },
        { image: perfume, name: "Perfumes" },
        { image: haircare, name: "Hair Care" },
      ],
    },
  ];

  return (
    <section className="odh-showcase">
     {showcaseData.map((card, index) => (
<div
  className="showcase-card"
  key={index}
  onClick={() => {
    console.log("Clicked:", card.title, card.route);
    navigate(card.route);
  }}
>
          <h3>{card.title}</h3>

          <div className="product-grid">
            {card.products.map((product, idx) => (
              <div className="product" key={idx}>
                <img src={product.image} alt={product.name} />
                <p>{product.name}</p>
              </div>
            ))}
          </div>

          <p className="explore-link">Explore More</p>
        </div>
      ))}
    </section>



  );
};

export default Showcase;