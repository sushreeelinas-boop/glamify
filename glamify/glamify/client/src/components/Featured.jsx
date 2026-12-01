import React from "react";
import "./FeaturedIn.css";

const brands = [
  "VANITY FAIR",
  "ELLE",
  "ALLURE",
  "MARIE CLAIRE",
  "InStylr",
  "COSMOPOLITAN",
  "BAZAAR",
  "VOGUE",
  "HARPER'S BAZAAR",
];

export default function FeaturedIn() {
  return (
    <section className="featured">
      <h2>AS FEATURED IN</h2>

      <div className="logo-slider">
        <div className="logo-track">
          {[...brands, ...brands].map((brand, index) => (
            <span key={index} className="brand-name">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}