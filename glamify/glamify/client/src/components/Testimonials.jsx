import "./Testimonials.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import maria from "../assets/images/maria.avif";
import kayla from "../assets/images/kayla.avif";
import eva from "../assets/images/eva.avif";
import gemma from "../assets/images/gemma.avif";
 

import "swiper/css";
import "swiper/css/navigation";

const reviews = [
 
  {
    name: "Maria Johnson",
    username: "@mjohnson",
    image: maria,
    text: "I recently had a makeover service at a beauty salon, and I must say, I couldn't be happier with the results. So amazing to transform my appearance and feel like a million bucks."
},
  {
    name: "Kayla Ray",
    username: "@kayray",
    image: kayla,
    text: "I am thrilled with the gel nails results! The technician was skilled and attentive, ensuring that my nails looked and felt great. I would definitely recommend this salon for my friends!"
  },
  {
    name: "Eva Elle",
    username: "@evaelle",
    image: eva,
    text: "I recently had a makeup service at a beauty salon, and I must say, it was an experience to remember. The makeup artist was incredibly talented, and she created a stunning look for me."
  },
  {
    name: "Gemma Mccoy",
    username: "@mccoy",
    image: gemma,
    text: "I had an amazing experience getting a great haircut. The stylist was professional, friendly, and talented, making me feel comfortable and well-cared for. Great for anyone looking for a fantastic haircut or any other beauty services."
  }
];

export default function Testimonials() {
  return (
    <section className="testimonial-section">
      <div className="container">
        <p>TESTIMONIALS</p>
        <h1>WHAT PEOPLE SAY ABOUT US</h1>
       
        <Swiper
          modules={[Navigation]}
          navigation={true}
          loop={false}
          slidesPerView={3}
          spaceBetween={30}
        >
          {reviews.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="card">
                 <img src={item.image} 
                      alt={item.name}
                      className="profile-image"
                       />

                <h3>{item.name}</h3>
                <span>{item.username}</span>
                <div className="stars">★★★★★</div>
                <p>{item.text}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
   
  );
}