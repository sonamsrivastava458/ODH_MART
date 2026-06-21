import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./FashionCollectionPage.css";

import kettle from "../assets/kettle.jpg";
import blender from "../assets/blender.jpg";
import riceCooker from "../assets/rice_cooker.jpg";
import coffeeMug from "../assets/coffee_mug.jpg";


const baseProducts = [
{
id:1,
brand:"ODH Kitchen",
name:"Electric Kettle",
price:899,
oldPrice:1499,
rating:"4.7",
image:kettle
},
{
id:2,
brand:"ODH Kitchen",
name:"Blender",
price:1299,
oldPrice:2299,
rating:"4.8",
image:blender
},
{
id:3,
brand:"ODH Kitchen",
name:"Rice Cooker",
price:1699,
oldPrice:2999,
rating:"4.6",
image:riceCooker
},
{
id:4,
brand:"ODH Dining",
name:"Coffee Mug",
price:299,
oldPrice:599,
rating:"4.5",
image:coffeeMug
}
];

const products = Array.from({ length: 60 }, (_, i) => ({
...baseProducts[i % 4],
id: i + 1
}));

function CookwareDiningPage() {
return (
<>
<Navbar />

<div className="fashion-page">

<div className="fashion-header">

<h2>
Cookware & Dining
<span> - 98540 Items</span>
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

<h4>PRODUCT TYPE</h4>

<label><input type="checkbox" /> Kettle</label>
<label><input type="checkbox" /> Blender</label>
<label><input type="checkbox" /> Rice Cooker</label>
<label><input type="checkbox" /> Coffee Mug</label>

</div>

<div className="filter-group">

<h4>BRANDS</h4>

<label><input type="checkbox" /> Prestige</label>
<label><input type="checkbox" /> Pigeon</label>
<label><input type="checkbox" /> Milton</label>
<label><input type="checkbox" /> ODH Kitchen</label>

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

<label className="color-item">
<span className="color-dot black"></span>
Black <span className="count">(1200)</span>
</label>

<label className="color-item">
<span className="color-dot white"></span>
White <span className="count">(980)</span>
</label>

<label className="color-item">
<span className="color-dot blue"></span>
Blue <span className="count">(640)</span>
</label>

<label className="color-item">
<span className="color-dot green"></span>
Green <span className="count">(420)</span>
</label>

<p className="more-filter">+ 20 more</p>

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

export default CookwareDiningPage;