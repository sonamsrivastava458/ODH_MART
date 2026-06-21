
import React from "react";
import "./ServiceBar.css";

import {
  FaTruck,
  FaArrowsRotate,
  FaTags,
  FaLock,
} from "react-icons/fa6";

const ServiceBar = () => {
  return (
    <div className="service-bar">

      <div className="service-item">
        <FaTruck />
        <div>
          <h4>Free Shipping</h4>
          <p>On all orders over ₹499</p>
        </div>
      </div>

      <div className="service-item">
        <FaArrowsRotate />
        <div>
          <h4>7 Days Return</h4>
          <p>Easy returns & exchanges</p>
        </div>
      </div>

      <div className="service-item">
        <FaTags />
        <div>
          <h4>Best Prices</h4>
          <p>Guaranteed best prices</p>
        </div>
      </div>

      <div className="service-item">
        <FaLock />
        <div>
          <h4>Secure Payment</h4>
          <p>100% secure checkout</p>
        </div>
      </div>

    </div>
  );
};

export default ServiceBar;
