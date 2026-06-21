import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./FashionCollectionPage.css";

import homeDecor from "../assets/homedecor.jpg";

const products = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  brand: "ODH Home",
  name: "Luxury Home Decor",
  price: 1499,
  oldPrice: 2999,
  rating: "4.8",
  image: homeDecor
}));

function HomeDecorPage() {
  return (
    <>
      <Navbar />

      <div className="fashion-page">

        <div className="fashion-header">
          <h2>
            Home Decor Collection
            <span> - 95420 Items</span>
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

              <label><input type="checkbox" /> Wall Art</label>
              <label><input type="checkbox" /> Decorative Lamps</label>
              <label><input type="checkbox" /> Vases</label>
              <label><input type="checkbox" /> Interior Decor</label>
            </div>

            <div className="filter-group">
              <h4>BRANDS</h4>

              <label><input type="checkbox" /> ODH Home</label>
              <label><input type="checkbox" /> Home Centre</label>
              <label><input type="checkbox" /> IKEA</label>
              <label><input type="checkbox" /> Pepperfry</label>
            </div>

            <div className="filter-group">
              <h4>PRICE</h4>

              <input
                type="range"
                min="0"
                max="10000"
              />
            </div>

            <div className="filter-group">
              <h4>COLOR</h4>

              <label><input type="checkbox" /> White</label>
              <label><input type="checkbox" /> Brown</label>
              <label><input type="checkbox" /> Beige</label>
              <label><input type="checkbox" /> Gold</label>

              <p className="more-filter">+ 20 more</p>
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

export default HomeDecorPage;