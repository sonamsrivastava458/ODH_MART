import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./FashionCollectionPage.css";

import kidsFashion from "../assets/kids_wear.jpg";

const products = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  brand: "ODH Kids",
  name: "Kids Fashion Collection",
  price: 799,
  oldPrice: 1599,
  rating: "4.7",
  image: kidsFashion
}));

function KidsFashionPage() {
  return (
    <>
      <Navbar />

      <div className="fashion-page">

        <div className="fashion-header">

          <h2>
            Kids Fashion
            <span> - 76450 Items</span>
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

              <label><input type="checkbox" /> T-Shirts</label>
              <label><input type="checkbox" /> Jeans</label>
              <label><input type="checkbox" /> Dresses</label>
              <label><input type="checkbox" /> Ethnic Wear</label>
            </div>

            <div className="filter-group">
              <h4>BRANDS</h4>

              <label><input type="checkbox" /> ODH Kids</label>
              <label><input type="checkbox" /> Babyhug</label>
              <label><input type="checkbox" /> Hopscotch</label>
              <label><input type="checkbox" /> FirstCry</label>
            </div>

            <div className="filter-group">
              <h4>PRICE</h4>

              <input
                type="range"
                min="0"
                max="5000"
              />
            </div>

            <div className="filter-group">
              <h4>COLOR</h4>

              <label><input type="checkbox" /> Blue</label>
              <label><input type="checkbox" /> Pink</label>
              <label><input type="checkbox" /> Yellow</label>
              <label><input type="checkbox" /> Green</label>
              <label><input type="checkbox" /> Multi</label>

              <p className="more-filter">+ 15 more</p>
            </div>

            <div className="filter-group">
              <h4>DISCOUNT RANGE</h4>

              <label><input type="radio" name="discount" />10% and above</label>
              <label><input type="radio" name="discount" />20% and above</label>
              <label><input type="radio" name="discount" />30% and above</label>
              <label><input type="radio" name="discount" />40% and above</label>
              <label><input type="radio" name="discount" />50% and above</label>
              <label><input type="radio" name="discount" />60% and above</label>
            </div>

          </aside>

          <div className="products-grid">

            {products.map((item) => (

              <div
                key={item.id}
                className="product-card"
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="product-info">

                  <div className="rating">
                    ⭐ {item.rating}
                  </div>

                  <h4>{item.brand}</h4>

                  <p>{item.name}</p>

                  <div className="price-row">

                    <span className="price">
                      ₹{item.price}
                    </span>

                    <span className="old-price">
                      ₹{item.oldPrice}
                    </span>

                    <span className="discount">
                      50% OFF
                    </span>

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

export default KidsFashionPage;