
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./FashionCollectionPage.css";
import womensWear from "../assets/womens_wear.jpg";
import mensWear from "../assets/mens_wear.jpg";
import kidsWear from "../assets/kids_wear.jpg";
import accessories from "../assets/accessories1.jpg";


const baseProducts = [
{
id:1,
brand:"ODH Fashion",
name:"Women's Wear",
price:899,
oldPrice:1499,
rating:"4.7",
image:womensWear
},
{
id:2,
brand:"ODH Fashion",
name:"Men's Wear",
price:1299,
oldPrice:2499,
rating:"4.8",
image:mensWear
},
{
id:3,
brand:"ODH Kids",
name:"Kids Fashion",
price:699,
oldPrice:1299,
rating:"4.6",
image:kidsWear
},
{
id:4,
brand:"ODH Accessories",
name:"Accessories",
price:499,
oldPrice:999,
rating:"4.5",
image:accessories
}
];

const products = Array.from({ length: 60 }, (_, i) => ({
...baseProducts[i % 4],
id: i + 1
}));




function FashionCollectionPage() {

  return (
      <>
    <Navbar />
    <div className="fashion-page">

     

      <div className="fashion-header">

        <h2>
          Fashion Collection
          <span> - 344094 Items</span>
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

            <h4>Gender</h4>

            <label>
              <input type="checkbox" />
              Men
            </label>

            <label>
              <input type="checkbox" />
              Women
            </label>

            <label>
              <input type="checkbox" />
              Kids
            </label>

          </div>

          <div className="filter-group">

            <h4>Categories</h4>

            <label><input type="checkbox"/> Tshirts</label>
            <label><input type="checkbox"/> Dresses</label>
            <label><input type="checkbox"/> Shirts</label>
            <label><input type="checkbox"/> Accessories</label>

          </div>

          <div className="filter-group">

            <h4>Price</h4>

            <input
              type="range"
              min="0"
              max="10000"
            />

          </div>


<div className="filter-group">

  <h4>COLOR</h4>

  <label className="color-item">
    <span className="color-dot blue"></span>
    Blue <span className="count">(43934)</span>
  </label>

  <label className="color-item">
    <span className="color-dot pink"></span>
    Pink <span className="count">(37206)</span>
  </label>

  <label className="color-item">
    <span className="color-dot white"></span>
    White <span className="count">(37058)</span>
  </label>

  <label className="color-item">
    <span className="color-dot black"></span>
    Black <span className="count">(29805)</span>
  </label>

  <label className="color-item">
    <span className="color-dot green"></span>
    Green <span className="count">(23890)</span>
  </label>

  <label className="color-item">
    <span className="color-dot yellow"></span>
    Yellow <span className="count">(22934)</span>
  </label>

  <label className="color-item">
    <span className="color-dot multi"></span>
    Multi <span className="count">(21970)</span>
  </label>

  <p className="more-filter">+ 44 more</p>

</div>

<div className="filter-group">

  <h4>DISCOUNT RANGE</h4>

  <label><input type="radio" name="discount" /> 10% and above</label>
  <label><input type="radio" name="discount" /> 20% and above</label>
  <label><input type="radio" name="discount" /> 30% and above</label>
  <label><input type="radio" name="discount" /> 40% and above</label>
  <label><input type="radio" name="discount" /> 50% and above</label>
  <label><input type="radio" name="discount" /> 60% and above</label>
  <label><input type="radio" name="discount" /> 70% and above</label>
  <label><input type="radio" name="discount" /> 80% and above</label>
  <label><input type="radio" name="discount" /> 90% and above</label>

</div>

        </aside>

        <div className="products-grid">

          {products.map((item)=>(

            <div
              key={item.id}
              className="product-card"
            >

              <img
                src={item.image}
                alt=""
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

export default FashionCollectionPage;