import React from 'react';
import Navbar from "../../components/common/Navbar";
import hero from "../../assets/images/main.image.avif";
import HairImg from "../../assets/images/hair.png";
import nailImg from "../../assets/images/image.png";
import brushImg from "../../assets/images/color-brush.avif";
import Featured from "../../components/Featured";
import Testimonials from "../../components/Testimonials";
import HeroSection from "../../components/HeroSection";
import BrandUse from "../../components/BrandUse";
import ContactSection from "../../components/ContactSection";
import InstagramSection from "../../components/InstagramSection";
import Footer from "../../components/Footer";
const Home = () => {
    return (
        <>
       
         <section
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url(${hero})`,
        }}
      >
    
        <div className="absolute inset-0 bg-black/50"></div>

    
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-[12px]">
            GLAMIFY
          </h1>

          <p className="text-white text-lg md:text-2xl mt-5 tracking-[6px]">
            BEAUTY THAT IS TAILORED TO YOU
          </p>

          
        </div>
      </section>
      <section
        style={{ background: "#f8f0f0", padding: "100px 20px", textAlign: "center", }}
      ><p
        style={{ letterSpacing: "5px", color: "#777", fontSize: "22px", marginBottom: "20px", }} >
          INTRODUCING US
        </p>
        <h2
          style={{
            letterSpacing: "0px", fontSize: "40px", fontWeight: "bold", color: "#111", marginBottom: "30px",
            display: "inline-block",  background:"linear-gradient(180deg, transparent 60%, #f98bd4 60%)"
          }}>
          WELCOME TO GLAMIFY
        </h2>

        <p
          style={{
            maxWidth: "700px", margin: "0 auto", color: "#1b1a1a", fontSize: "22px", lineHeight: "35px",
          }}>
          At our salon we prioritise your unique experience. We take the
          time to know you and your needs. We're not satisfied with a quick
          fix, but rather strive for a lasting transformation. Our goal is
          to create a sustainable, luxurious experience that makes you feel
          great.
        </p>
        
          <button className="w-44 py-4 border-5 border-black bg-white text-black font-bold hover:bg-black 
        hover:text-white transition duration-400">
            ABOUT US
          </button>

      </section>
      <div className="overflow-hidden bg-black py-4">
        <div className="marquee whitespace-nowrap">
          <span className="mx-6 text-4xl font-bold text-white">
            HAIR / HAIR / HAIR / HAIR / HAIR / HAIR / HAIR / HAIR / HAIR / HAIR /
          </span>

          <span className="mx-6 text-4xl font-bold text-white">
            HAIR / HAIR / HAIR / HAIR / HAIR / HAIR / HAIR / HAIR / HAIR / HAIR /
          </span>
        </div>
      </div>
      <section className="flex flex-col md:flex-row w-full h-[600px] ">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-pink-400 to-pink-300 
        flex flex-col justify-center px-8 md:px-20 py-16">

          <h2 className="text-3xl font-bold text-gray-900 mb-5">
            NURTURE YOUR LOCKS
          </h2>

          <p className="text-gray-900 text-lg leading-10 mb-10">
            Experience the ultimate in hair care with our beauty salon's wide
            range of hair services, including cuts, color, styling, and
            extensions. Our experienced stylists use only the highest quality
            products to ensure your hair looks and feels its best. Visit us today
            and discover the perfect style for you.
          </p>

          <h3 className="text-2xl font-bold mb-6">
            CHECK THE TREATMENTS
          </h3>

          <button className="w-44 py-4 border-4 border-black bg-white text-black font-bold hover:bg-black 
        hover:text-white transition duration-400">
            BOOK NOW
          </button>

        </div>
        
        {/* Right Side */}
        <div className="w-full md:w-1/2 overflow-hidden">
          <img
            src={HairImg}
            alt="Hair Model"
            className="w-full h-full object-cover hover:scale-105 transition duration-70"
          />
        </div>
        </section>
        <div className="overflow-hidden bg-black py-4">
        <div className="marquee whitespace-nowrap">
          <span className="mx-6 text-4xl font-bold text-white">
         NAIL / NAIL / NAIL / NAIL NAIL / NAIL / NAIL / NAIL / NAIL / NAIL / NAIL / NAIL NAIL / NAIL / NAIL / NAIL /
          </span>

          <span className="mx-6 text-4xl font-bold text-white">
           NAIL / NAIL / NAIL / NAIL NAIL / NAIL / NAIL / NAIL / NAIL / NAIL / NAIL / NAIL NAIL / NAIL / NAIL / NAIL /
          </span>
        </div>
      </div>
      <section className="flex flex-col md:flex-row w-full w-full h-[600px]">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-pink-600 to-pink-500 flex flex-col justify-center px-5md:px-0 py-0">

          <img
            src={nailImg}
            alt="Glossify Your Nails"
            className="w-full h-full object-cover hover:scale-105 transition duration-70"
          />
        </div>

        {/* Right Side - Text */}
        <div className="w-full md:w-1/2  bg-gradient-to-br from-pink-400 to-pink-300 p-20">
          <h2 className="text-4xl font-bold mb-10 ">
            GLOSSIFY YOUR NAIL
        </h2>

        <p className="text-gray-900 text-lg leading-9 mb-5  ">
            Indulge in the ultimate nail care at our beauty salon with our variety of nail services,
            including manicures, pedicures, gel nails, and nail art. Our skilled nail technicians use
            only the highest quality products to ensure your nails look and feel their best.
            Visit us today and pamper yourself with our nail services.
          </p>

          <h3 className="text-2xl font-bold mb-6">
            CHECK THE TREATMENTS
          </h3>
          <button className="w-44 py-4 border-4 border-black bg-white text-black font-bold hover:bg-black 
        hover:text-white transition duration-400">
            BOOK NOW
          </button>
        </div>
      </section>
      <div className="overflow-hidden bg-black py-4">
        <div className="marquee whitespace-nowrap">
          <span className="mx-6 text-4xl font-bold text-white">
           MAKEUP / MAKEUP / MAKEUP / MAKEUP /  MAKEUP / MAKEUP / MAKEUP / MAKEUP / MAKEUP / MAKEUP / MAKEUP / MAKEUP / 
          </span>

          <span className="mx-6 text-4xl font-bold text-white">
           MAKEUP / MAKEUP / MAKEUP / MAKEUP /  MAKEUP / MAKEUP / MAKEUP / MAKEUP / MAKEUP / MAKEUP /  MAKEUP / MAKEUP / 
          </span>
        </div>
      </div>
      <section className="flex flex-col md:flex-row w-full w-full h-[600px]">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-pink-400 to-pink-200 flex flex-col 
      justify-center px-8 md:px-20 py-16">

          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            BOOST YOUR COLORS
          </h2>

          <p className="text-gray-700 text-lg leading-8 mb-8">
            Feel confident and beautiful with our beauty salon's wide range of makeup services.
            Our skilled makeup artists use only the highest quality products to create stunning makeup looks.
            Whether you're looking for a classic, timeless look or a trendy, edgy style,
            we have something for everyone.
          </p>

          <h3 className="text-2xl font-bold mb-6">
            CHECK THE TREATMENTS
          </h3>
          <button className="w-44 py-4 border-4 border-black bg-white text-black font-bold hover:bg-black 
        hover:text-white transition duration-400">
            BOOK NOW
          </button>
          </div>
          {/* Right Side */}
          <div className="w-full md:w-1/2 overflow-hidden">
            <img
              src={brushImg}
              alt="colors-brush "
              className="w-full h-full object-cover hover:scale-105 transition duration-70"
            />
          
        </div>
      </section>
      <Featured />
      <Testimonials />
      <HeroSection />
      <BrandUse />
      <ContactSection />
        <InstagramSection />
         <Footer />
      
        </>
    );
}
export default Home;


