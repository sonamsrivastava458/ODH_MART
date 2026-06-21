import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./FashionCollectionPage.css";

import ethnicWear from "../assets/womens_wear.jpg";

const products = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  brand: "ODH Ethnic",
  name: "Designer Ethnic Wear",
  price: 1999,
  oldPrice: 3999,
  rating: "4.8",
  image: ethnicWear
}));

function EthnicWearPage() {
  return (
    <>
      <Navbar />

      <div className="fashion-page">
        <div className="fashion-header">
          <h2>
            Ethnic Wear
            <span> - 86420 Items</span>
          </h2>

          <select>
            <option>Recommended</option>
            <option>Price Low to High</option>
            <option>Price High to Low</option>
          </select>
        </div>

        <div className="fashion-layout">

          <aside className="sidebar">
            <h3>FILTERS</h3>

            <div className="filter-group">
              <h4>CATEGORIES</h4>
              <label><input type="checkbox" /> Sarees</label>
              <label><input type="checkbox" /> Lehengas</label>
              <label><input type="checkbox" /> Kurtis</label>
              <label><input type="checkbox" /> Suits</label>
            </div>

            <div className="filter-group">
              <h4>BRANDS</h4>
              <label><input type="checkbox" /> ODH Ethnic</label>
              <label><input type="checkbox" /> Biba</label>
              <label><input type="checkbox" /> Libas</label>
              <label><input type="checkbox" /> W</label>
            </div>
          </aside>

          <div className="products-grid">
            {products.map((item) => (
              <div key={item.id} className="product-card">
                <img src={item.image} alt="" />
                <div className="product-info">
                  <div className="rating">⭐ {item.rating}</div>
                  <h4>{item.brand}</h4>
                  <p>{item.name}</p>

                  <div className="price-row">
                    <span className="price">₹{item.price}</span>
                    <span className="old-price">₹{item.oldPrice}</span>
                    <span className="discount">50% OFF</span>
                  </div>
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

export default EthnicWearPage;