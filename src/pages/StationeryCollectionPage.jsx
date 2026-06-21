import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./FashionCollectionPage.css";

import unicorn from "../assets/unicorn.jpg";
import fourCandies from "../assets/fourcandies.jpg";
import pencil from "../assets/pencil.jpg";
import shutterstock from "../assets/shutterstock1.jpg";

const baseProducts = [
{
id:1,
brand:"ODH Stationery",
name:"Unicorn Stationery Kit",
price:499,
oldPrice:999,
rating:"4.7",
image:unicorn
},
{
id:2,
brand:"ODH Stationery",
name:"Four Candies Pen Set",
price:699,
oldPrice:1299,
rating:"4.8",
image:fourCandies
},
{
id:3,
brand:"ODH Stationery",
name:"Premium Pencil Box",
price:399,
oldPrice:799,
rating:"4.6",
image:pencil
},
{
id:4,
brand:"ODH Stationery",
name:"Study Essentials Kit",
price:599,
oldPrice:1199,
rating:"4.5",
image:shutterstock
}
];

const products = Array.from({ length: 60 }, (_, i) => ({
...baseProducts[i % 4],
id: i + 1
}));

function StationeryCollectionPage() {

return (
<>
<Navbar />

<div className="fashion-page">

<div className="fashion-header">

<h2>
Stationery Collections
<span> - 128540 Items</span>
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

<label><input type="checkbox" /> Pencil Box</label>
<label><input type="checkbox" /> Pen Set</label>
<label><input type="checkbox" /> Study Kit</label>
<label><input type="checkbox" /> School Supplies</label>

</div>

<div className="filter-group">

<h4>BRANDS</h4>

<label><input type="checkbox" /> ODH Stationery</label>
<label><input type="checkbox" /> Four Candies</label>
<label><input type="checkbox" /> Unicorn</label>
<label><input type="checkbox" /> Premium</label>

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

<label><input type="checkbox"/> Blue</label>
<label><input type="checkbox"/> Pink</label>
<label><input type="checkbox"/> Black</label>
<label><input type="checkbox"/> Green</label>
<label><input type="checkbox"/> Multi</label>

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

export default StationeryCollectionPage;