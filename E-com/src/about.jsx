import {Link} from "react-router-dom";
import React from "react";
import "./About.css";

function About() {
  return (
    
    <div className="about">
      <div className="about-container">
        <nav>
        <h1 className="about-title">My E-Commerce</h1>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/Products">Products</a></li>
          <li><a href="/About">About</a></li>
          <li><a href="/Contact">Contact</a></li> 
        </ul>
        </nav>
        <h2>About Us</h2>

        <p>
          Welcome to <strong>LaptopHub</strong>, your one-stop destination for
          premium laptops and accessories. We provide the latest laptops from
          top brands for students, professionals, gamers, and creators.
        </p>

        <p>
          Our mission is to make technology accessible to everyone by offering
          genuine products, affordable prices, and excellent customer service.
        </p>

        <h2>Why Choose Us?</h2>

        <div className="features">
          <div className="card">
            <h3>Top Brands</h3>
            <p>
              Shop laptops from Dell, HP, Lenovo, ASUS, Acer, and Apple.
            </p>
          </div>

          <div className="card">
            <h3>Affordable Prices</h3>
            <p>
              Get the best deals and discounts on the latest laptops.
            </p>
          </div>

          <div className="card">
            <h3>Fast Delivery</h3>
            <p>
              We ensure quick and secure delivery right to your doorstep.
            </p>
          </div>

          <div className="card">
            <h3>24/7 Support</h3>
            <p>
              Our support team is always ready to help you with your queries.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;