import "./BrandValues.css";
import { Leaf, Bug, Droplets } from "lucide-react";

export default function BrandValues() {
  return (
    <section className="brand-values">
      <div className="values-container">

        <div className="value-card">
          <div className="icon-circle">
            <Leaf size={35} />
          </div>

          <h2>SUSTAINABILITY</h2>

          <p>
            Committed to a greener future, Glamify embraces sustainability.
            We strive to minimize waste by incorporating reusable products,
            sustainable materials, and eco-friendly practices.
          </p>
        </div>

        <div className="value-card">
          <div className="icon-circle">
            <Bug size={35} />
          </div>

          <h2>ETHICAL SOURCING</h2>

          <p>
            Glamify promotes cruelty-free practices and ethical sourcing.
            We prioritize responsibly sourced ingredients, advocating clean
            beauty aligned with environmental and ethical values.
          </p>
        </div>

        <div className="value-card">
          <div className="icon-circle">
            <Droplets size={35} />
          </div>

          <h2>SANS ALLERGENS</h2>

          <p>
            Committed to skin and hair health, our salon prioritizes
            alcohol-free products to prevent dryness. We avoid allergens,
            ensuring a safe and comfortable experience.
          </p>
        </div>

      </div>
    </section>
  );
}