import React from 'react';
import Navbar from "../../components/common/Navbar";
import aboutBg from "../../assets/images/about/about.png";
import face from "../../assets/images/about/face.png";
import BrandValues from "../../components/BrandValues";
import HeroSection from "../../components/HeroSection";
import Experts from "../../components/Experts";
import Footer from "../../components/Footer";

const About = () => {
    return (
      <>
        <section
        style={{
          backgroundImage: `url(${aboutBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "70vh",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
          }}
        ></div>

        <div
          style={{
            position: "absolute",
            bottom: "70px",
            left: "50%",
            transform: "translateX(-50%)",
            color: "#fff",
            fontSize: "90px",
            fontWeight: "900",
            letterSpacing: "4px",
          }}
        >
          ABOUT
        </div>
      </section>
       <section
        style={{ background: "#e1d7d7", padding: "100px 20px", textAlign: "center", }}
      ><p
        style={{ letterSpacing: "5px", color: "#777", fontSize: "18px", marginBottom: "20px", }} >
          INTRODUCING US
        </p>
        <h2
          style={{
            letterSpacing: "0px", fontSize: "40px", fontWeight: "bold", color: "#111", marginBottom: "30px",
            display: "inline-block", background: "linear-gradient(to top,#f7c5dd 40%,transparent 10%)"
          }}>
          OUR MISSION
        </h2>
          <p
          style={{
            maxWidth: "700px", margin: "0 auto", color: "#1b1a1a", fontSize: "25px", lineHeight: "35px",
          }}>
          At Glamify, our mission is to offer exceptional services at affordable prices. We are dedicated 
          to helping individuals discover their perfect style, fostering confidence and self-expression
           through personalized beauty experiences.
           </p>
  </section>
   <section
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0px",
    background: "#fee2d0",
    gap: "50px",
    height:"800PX"
  }}
>
  {/* Left Side - Text */}
  <div style={{ flex: 1 }}>
    <p
      style={{
        letterSpacing: "4px",
        color: "#636161",
        fontSize: "20px",
        marginBottom: "26px",
        textAlign:"center"
        
  }}
      
    >
      HOW IT STARTED
    </p>

    <h2
      style={{
        fontSize: "48px",
        marginBottom: "70px",
        fontWeight: "bold",
        textAlign: "center",
        display: "inline-block",
        background:"linear-gradient(180deg, transparent 60%, #fa9ada 60%)",
      }}
    >
      OUR STORY
    </h2>

    <p
      style={{
        color: "#0e0000",
        lineHeight: "40px",
        marginBottom: "10px",
        fontSize:"17PX",
        fontWeight: "bold",
        paddingLeft:"150PX",
        paddingRight:"100px",
      }}
    >
      In the bustling city of New York, where aspirations spark like neon lights, 
      two visionary sisters named Isabella and Amanda Sterling unveiled Glamify — an oasis of
       beauty born from their passion. With hearts set on making beauty care accessible, 
       Isabella and Amanda, both former scientists, blended science and elegance. Inspired 
       by the belief that every woman deserves affordable luxury, Glamify emerged. 
    </p>

    <p
      style={{
        color: "#090303",
        lineHeight: "40px",
        marginBottom: "1px",
        fontSize:"17PX",
        fontWeight: "bold",
        paddingLeft:"150PX",
       paddingRight:"100px",
      }}
    >
     The salon became a sanctuary where beauty wasn't a privilege but a celebration.
      Isabella's and Amanda's journey, from the lab to the salon chair, echoed in each treatment. 
      Glamify wasn't just a salon; it was a manifesto of empowerment, self-love, and the radiant
       glow of a dream realized.
    </p>
  </div>

  {/* Right Side - Image */}
  <div style={{ flex: 1, textAlign: "center" }}>
    <img
      src={face}
      alt="Our Story"
      style={{
        width: "900%",
        maxWidth: "750px",
        borderRadius: "10px",
        height:"800PX",
      }}
    />
  </div>
</section>
<BrandValues />
<Experts />

<HeroSection />
<Footer />


      </>
    );
}

export default About;
