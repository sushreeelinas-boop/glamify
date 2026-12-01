import React from "react";
import "./BrandUse.css";

const brands = [
  "L'OREAL",
  "WELLA",
  "REVLON",
  "O.P.I",
  "BALMAIN PARIS",
  "FHIFEIDO",
  "REDKEN",
  "OLAPLEX",

];

export default function BrandUse() {
  return (
    <section className="brands">
        <h2 className="brands-title">
      <span> BRANDS WE USE</span>
      </h2>

      <div className="logo-slider">
        <div className="logo-track">
          {[...brands, ...brands].map((brand, index) => (
            <span key={index} className="brand">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}