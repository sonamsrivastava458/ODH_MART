import React from "react";
import "./Categories.css";
import { useNavigate } from "react-router-dom";

import ethnic from "../assets/ethnic.jpg";
import western from "../assets/western.jpeg";
import menswear from "../assets/menswear.jpg";
import footwear from "../assets/footwear.jpg";
import homedecor from "../assets/homedecor.jpg";
import beauty from "../assets/beauty.jpg";
import accessories from "../assets/accessories.jpg";
import grocery from "../assets/grocery.jpg";

const Categories = () => {

  const navigate = useNavigate();

  const categories = [
    {
      image: ethnic,
      title: "Ethnic Wear",
      route: "/ethnic-wear",
    },
    {
      image: western,
      title: "Western Dresses",
      route: "/western-dresses",
    },
    {
      image: menswear,
      title: "Menswear",
      route: "/menswear",
    },
    {
      image: footwear,
      title: "Footwear",
      route: "/footwear",
    },
    {
      image: homedecor,
      title: "Home Decor",
      route: "/home-decor",
    },
    {
      image: beauty,
      title: "Beauty",
      route: "/beauty",
    },
    {
      image: accessories,
      title: "Accessories",
      route: "/accessories",
    },
    {
      image: grocery,
      title: "Grocery",
      route: "/grocery",
    },
  ];

  return (
    <section className="category-section">
      <div className="category-container">

        {categories.map((item, index) => (
          <div
            className="category-item"
            key={index}
            onClick={() => navigate(item.route)}
          >
            <div className="category-img">
              <img src={item.image} alt={item.title} />
            </div>

            <p>{item.title}</p>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Categories;