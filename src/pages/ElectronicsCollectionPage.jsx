import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./FashionCollectionPage.css";

import mobile from "../assets/mobile.jpg";
import laptop from "../assets/laptop.jpg";
import microwave from "../assets/microwave.jpg";
import watches from "../assets/watches.jpg";

const baseProducts = [
{
id:1,
brand:"ODH Electronics",
name:"Smart Mobile",
price:14999,
oldPrice:24999,
rating:"4.8",
image:mobile
},
{
id:2,
brand:"ODH Electronics",
name:"Gaming Laptop",
price:54999,
oldPrice:69999,
rating:"4.9",
image:laptop
},
{
id:3,
brand:"ODH Electronics",
name:"Microwave Oven",
price:6999,
oldPrice:11999,
rating:"4.6",
image:microwave
},
{
id:4,
brand:"ODH Electronics",
name:"Smart Watch",
price:2999,
oldPrice:5999,
rating:"4.7",
image:watches
}
];

const products = Array.from({ length: 60 }, (_, i) => ({
  ...baseProducts[i % 4],
  id: i + 1
}));

function ElectronicsCollectionPage() {

  return (
    <>
      <Navbar />

      <div className="fashion-page">

        <div className="fashion-header">

          <h2>
            Electronics Collection
            <span> - 245640 Items</span>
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

              <label><input type="checkbox" /> Mobiles</label>
              <label><input type="checkbox" /> Laptops</label>
              <label><input type="checkbox" /> Microwave</label>
              <label><input type="checkbox" /> Smart Watches</label>
            </div>

            <div className="filter-group">
              <h4>BRANDS</h4>

              <label><input type="checkbox" /> Apple</label>
              <label><input type="checkbox" /> Samsung</label>
              <label><input type="checkbox" /> HP</label>
              <label><input type="checkbox" /> ODH Electronics</label>
            </div>

            <div className="filter-group">
              <h4>PRICE</h4>

              <input type="range" min="0" max="100000" />
            </div>

            <div className="filter-group">
              <h4>COLOR</h4>

              <label><input type="checkbox" /> Black</label>
              <label><input type="checkbox" /> Silver</label>
              <label><input type="checkbox" /> White</label>
              <label><input type="checkbox" /> Blue</label>

              <p className="more-filter">+ 25 more</p>
            </div>

            <div className="filter-group">
              <h4>DISCOUNT RANGE</h4>

              <label><input type="radio" name="discount"/>10% and above</label>
              <label><input type="radio" name="discount"/>20% and above</label>
              <label><input type="radio" name="discount"/>30% and above</label>
              <label><input type="radio" name="discount"/>40% and above</label>
              <label><input type="radio" name="discount"/>50% and above</label>
            </div>

          </aside>

          <div className="products-grid">

            {products.map((item) => (

              <div key={item.id} className="product-card">

                <img src={item.image} alt={item.name} />

                <div className="product-info">

                  <div className="rating">
                    ⭐ {item.rating}
                  </div>

                  <h4>{item.brand}</h4>

                  <p>{item.name}</p>

                  <div className="price-row">

                    <span className="price">₹{item.price}</span>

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

export default ElectronicsCollectionPage;