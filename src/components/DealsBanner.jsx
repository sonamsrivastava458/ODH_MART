import "./DealsBanner.css";
import { useNavigate } from "react-router-dom";

import mobile from "../assets/mobile.jpg";
import laptop from "../assets/laptop.jpg";
import watches from "../assets/watches.jpg";
import microwave from "../assets/microwave.jpg";
import accessories from "../assets/accessories1.jpg";
import kidsWear from "../assets/kids_wear.jpg";
import mensWear from "../assets/mens_wear.jpg";
import womensWear from "../assets/womens_wear.jpg";

function DealsBanner() {
  const navigate = useNavigate();

  const fashionProducts = [
    {
      image: womensWear,
      title: "Women's Wear",
      route: "/womens-fashion",
    },
    {
      image: mensWear,
      title: "Men's Wear",
      route: "/menswear",
    },
    {
      image: kidsWear,
      title: "Kids Fashion",
      route: "/kids-fashion",
    },
    {
      image: accessories,
      title: "Accessories",
      route: "/fashion-accessories",
    },
  ];

  const electronicsProducts = [
    {
      image: mobile,
      title: "Mobile",
      route: "/electronics-deals",
    },
    {
      image: laptop,
      title: "Laptop",
      route: "/electronics-deals",
    },
    {
      image: watches,
      title: "Watches",
      route: "/watches",
    },
    {
      image: microwave,
      title: "Microwave",
      route: "/electronics-deals",
    },
  ];

  return (
    <section className="collections-wrapper">

      {/* Fashion Card */}
      <div className="collection-card">

        <div className="collection-grid">
          {fashionProducts.map((item, index) => (
            <div
              key={index}
              className="collection-item"
              onClick={() => navigate(item.route)}
            >
              <img src={item.image} alt={item.title} />
              <p>{item.title}</p>
            </div>
          ))}
        </div>

        <button className="see-more-btn">
          See More
        </button>

      </div>

      {/* Electronics Card */}
      <div className="collection-card">

        <div className="collection-grid">
          {electronicsProducts.map((item, index) => (
            <div
              key={index}
              className="collection-item"
              onClick={() => navigate(item.route)}
            >
              <img src={item.image} alt={item.title} />
              <p>{item.title}</p>
            </div>
          ))}
        </div>

        <button className="see-more-btn">
          See More
        </button>

      </div>

    </section>
  );
}

export default DealsBanner;