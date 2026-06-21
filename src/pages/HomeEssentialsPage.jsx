import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./FashionCollectionPage.css";

import furniture from "../assets/furniture.jpg";
import lighting from "../assets/lighting.jpg";
import decor from "../assets/decor.jpg";
import storage from "../assets/storage.jpg";

const baseProducts = [
{
id:1,
brand:"ODH Home",
name:"Modern Furniture",
price:4999,
oldPrice:8999,
rating:"4.7",
image:furniture
},
{
id:2,
brand:"ODH Home",
name:"Designer Lighting",
price:1499,
oldPrice:2999,
rating:"4.8",
image:lighting
},
{
id:3,
brand:"ODH Home",
name:"Home Decor",
price:999,
oldPrice:1999,
rating:"4.6",
image:decor
},
{
id:4,
brand:"ODH Home",
name:"Storage Organizer",
price:1299,
oldPrice:2499,
rating:"4.5",
image:storage
}
];

const products = Array.from({ length: 60 }, (_, i) => ({
...baseProducts[i % 4],
id: i + 1
}));

function HomeEssentialsPage() {

return (
<>
<Navbar />

<div className="fashion-page">

<div className="fashion-header">

<h2>
Home Essentials
<span> - 156420 Items</span>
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

<label><input type="checkbox" /> Furniture</label>
<label><input type="checkbox" /> Lighting</label>
<label><input type="checkbox" /> Decor</label>
<label><input type="checkbox" /> Storage</label>
</div>

<div className="filter-group">
<h4>BRANDS</h4>

<label><input type="checkbox" /> ODH Home</label>
<label><input type="checkbox" /> Premium Living</label>
<label><input type="checkbox" /> Home Style</label>
<label><input type="checkbox" /> Decor World</label>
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
<label><input type="checkbox" /> Black</label>
<label><input type="checkbox" /> Gold</label>
<label><input type="checkbox" /> Multi</label>

<p className="more-filter">+ 25 more</p>

</div>

<div className="filter-group">

<h4>DISCOUNT RANGE</h4>

<label><input type="radio" name="discount"/>10% and above</label>
<label><input type="radio" name="discount"/>20% and above</label>
<label><input type="radio" name="discount"/>30% and above</label>
<label><input type="radio" name="discount"/>40% and above</label>
<label><input type="radio" name="discount"/>50% and above</label>
<label><input type="radio" name="discount"/>60% and above</label>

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

export default HomeEssentialsPage;