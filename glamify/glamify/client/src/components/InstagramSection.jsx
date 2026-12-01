import "./InstagramSection.css";

import img1 from "../assets/images/instagram/1.avif";
import img2 from "../assets/images/instagram/2.avif";
import img3 from "../assets/images/instagram/3.avif";
import img4 from "../assets/images/instagram/4.avif";
import img5 from "../assets/images/instagram/5.avif";
import img6 from "../assets/images/instagram/6.avif";
import img7 from "../assets/images/instagram/7.avif";
import img8 from "../assets/images/instagram/8.avif";
import img9 from "../assets/images/instagram/9.avif";
import img10 from "../assets/images/instagram/10.avif";

const images = [
 img1, img2, img3, img4, img5,
img6, img7, img8, img9, img10
];

export default function InstagramSection() {
  return (
    <section className="instagram">

      <p className="recent">RECENT POSTS</p>

      <h1 className="instagram-title">
        OUR INSTAGRAM
        <span></span>
      </h1>

      <div className="gallery">
        {images.map((img, index) => (
          <img key={index} src={img} alt="" />
        ))}
      </div>

      <button className="follow-btn">
        FOLLOW US
      </button>

    </section>
  );
}