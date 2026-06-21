import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./DealsPage.css";

import deal1 from "../assets/coffee_mug.jpg";
import deal2 from "../assets/coffee_mug.jpg";
import deal3 from "../assets/coffee_mug.jpg";
import deal4 from "../assets/coffee_mug.jpg";

function DealsPage() {
  return (
    <>
      <Navbar />

      <div className="deals-page">

        {/* HERO BANNER */}

        <div className="deals-hero">
          <div className="hero-overlay">
            <h1>MEGA DEALS</h1>
            <p>
              Up To 70% OFF On Fashion, Electronics,
              Home Essentials & Beauty Products.
            </p>
          </div>
        </div>

        {/* CATEGORY SECTIONS */}

        <div className="deal-grid">

          <div className="deal-section">
            <h2>Fashion Deals</h2>

            <div className="deal-products">
              <img src={deal1} alt="" />
              <img src={deal2} alt="" />
              <img src={deal3} alt="" />
              <img src={deal4} alt="" />
            </div>

            <span>Up To 60% OFF</span>
          </div>

          <div className="deal-section">
            <h2>Electronics Offers</h2>

            <div className="deal-products">
              <img src={deal1} alt="" />
              <img src={deal2} alt="" />
              <img src={deal3} alt="" />
              <img src={deal4} alt="" />
            </div>

            <span>Best Prices Today</span>
          </div>

          <div className="deal-section">
            <h2>Beauty Picks</h2>

            <div className="deal-products">
              <img src={deal1} alt="" />
              <img src={deal2} alt="" />
              <img src={deal3} alt="" />
              <img src={deal4} alt="" />
            </div>

            <span>Buy More Save More</span>
          </div>

          <div className="deal-section">
            <h2>Home Essentials</h2>

            <div className="deal-products">
              <img src={deal1} alt="" />
              <img src={deal2} alt="" />
              <img src={deal3} alt="" />
              <img src={deal4} alt="" />
            </div>

            <span>Today's Hot Deals</span>
          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default DealsPage;