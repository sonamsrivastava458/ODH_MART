import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./ShopPage.css";

import womensWear from "../assets/womens_wear.jpg";
import mensWear from "../assets/mens_wear.jpg";
import kidsWear from "../assets/kids_wear.jpg";
import accessories from "../assets/accessories1.jpg";

function ShopPage() {

  const products = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    image:
      i % 4 === 0
        ? womensWear
        : i % 4 === 1
        ? mensWear
        : i % 4 === 2
        ? kidsWear
        : accessories,

    title:
      i % 4 === 0
        ? "Women's Fashion Collection"
        : i % 4 === 1
        ? "Men's Premium Wear"
        : i % 4 === 2
        ? "Kids Fashion"
        : "Fashion Accessories",

    price: 399 + i * 5,
    oldPrice: 799 + i * 10,
    rating: (4 + Math.random()).toFixed(1),
  }));

  return (
    <>
      <Navbar />

      <div className="shop-container">

        <div className="filter-sidebar">

          <h2>FILTERS</h2>

          <div className="filter-box">
            <h4>Category</h4>

            <label><input type="checkbox" /> Women</label>
            <label><input type="checkbox" /> Men</label>
            <label><input type="checkbox" /> Kids</label>
            <label><input type="checkbox" /> Accessories</label>
          </div>

          <div className="filter-box">
            <h4>Price</h4>
            <input type="range" min="0" max="10000" />
          </div>

          <div className="filter-box">
            <h4>Discount</h4>

            <label><input type="radio" name="d" />10% +</label>
            <label><input type="radio" name="d" />20% +</label>
            <label><input type="radio" name="d" />30% +</label>
            <label><input type="radio" name="d" />50% +</label>
          </div>

          <div className="filter-box">
            <h4>Ratings</h4>

            <label><input type="checkbox" />4★ & Above</label>
            <label><input type="checkbox" />3★ & Above</label>
          </div>

        </div>

        <div className="products-section">

          <div className="products-header">

        

            <select>
              <option>Recommended</option>
              <option>Price Low To High</option>
              <option>Price High To Low</option>
              <option>Newest First</option>
            </select>

          </div>

          <div className="products-grid">

            {products.map((item) => (

              <div
                key={item.id}
                className="product-card"
              >

                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="product-info">

                  <div className="rating">
                    ⭐ {item.rating}
                  </div>

                  <h4>{item.title}</h4>

                  <div className="price-row">

                    <span className="price">
                      ₹{item.price}
                    </span>

                    <span className="old-price">
                      ₹{item.oldPrice}
                    </span>

                  </div>

                  <p className="discount">
                    50% OFF
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default ShopPage;