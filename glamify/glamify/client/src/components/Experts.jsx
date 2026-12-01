import "./Experts.css";
import img1 from "../assets/images/expert/1.avif";
import img2 from "../assets/images/expert/2.avif";
import img3 from "../assets/images/expert/3.avif";
import img4 from "../assets/images/expert/4.avif";
import img5 from "../assets/images/expert/5.avif";
import img6 from "../assets/images/expert/6.avif";
const experts = [
  {
    name: "Inga Spencer",
    role: "Hair Stylist",
    image: "/images/expert2.avif",
  },
  {
    name: "Kim Jones",
    role: "Makeup Artist",
    image: "/images/expert2.jpg",
  },
  {
    name: "Marta Smith",
    role: "Hairdresser",
    image: "/images/expert3.jpg",
  },
  {
    name: "Christie Jones",
    role: "Makeup Artist",
    image: "/images/expert4.jpg",
  },
  {
    name: "Tamara Cianes",
    role: "Hair Colorist",
    image: "/images/expert5.jpg",
  },
  {
    name: "Andie Mane",
    role: "Nail Artist",
    image: "/images/expert6.jpg",
  },
];

function Experts() {
  return (
    <section className="experts">
      <h1>OUR EXPERTS</h1>

      <div className="experts-grid">
        {experts.map((expert, index) => (
          <div className="expert-card" key={index}>
            <img src={expert.image} alt={expert.name} />

            <div className="expert-info">
              <h3>{expert.name}</h3>
              <p>{expert.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experts;