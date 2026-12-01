import React, { useState } from "react";
import axios from "axios";
import contactBg from "../../assets/images/salon.avif";
import ContactSection from "../../components/ContactSection";
import HeroSection from "../../components/HeroSection";
import Footer from "../../components/Footer";
import ImportantInfo from "../../components/ImportantInfo";
import FAQ from "../../components/FAQ";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/contacts/create/`,
        formData
      );

      setSuccess(
        res.data.message || "Your query has been submitted successfully."
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <section className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
          <h1 className="text-4xl font-bold text-center text-gray-900">
            Contact Us
          </h1>

          <p className="text-gray-600 text-center mt-3 mb-8">
            Have a question or need assistance? Fill out the form below and
            we'll get back to you as soon as possible.
          </p>

          {success && (
            <div className="mb-5 rounded-lg bg-green-100 text-green-700 px-4 py-3">
              {success}
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-lg bg-red-100 text-red-700 px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                name="message"
                rows={6}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary  py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Submit Query"}
            </button>
          </form>
        </div>
      </div>
    </section>
 
    
    <section
                style={{
                  backgroundImage: `url(${contactBg})`,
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
                  CONTACT
                </div>
              </section>
   
  <section
        style={{ background: "#ece9e7", padding: "100px 20px", textAlign: "center", }}
      ><p
        style={{ letterSpacing: "5px", color: "#777", fontSize: "18px", marginBottom: "20px", }} >
          LET'S MEET
        </p>
        <h2
          style={{
            letterSpacing: "0px", fontSize: "40px", fontWeight: "bold", color: "#111", marginBottom: "30px",
            display: "inline-block", background: "linear-gradient(to top,#f7c5dd 40%,transparent 10%)"
          }}>
          WELCOME TO GLAMIFY 
        </h2>
          <p
          style={{
            maxWidth: "700px", margin: "0 auto", color: "#1b1a1a", fontSize: "25px", lineHeight: "35px",
          }}>
         Immerse yourself in a world of elegance with our stylish interior and sink into ultimate comfort
          in our plush chairs. Our expert staff is dedicated to providing unparalleled service, blending 
          skill and attentiveness. Indulge, relax, and let your beauty journey begin!
           </p>
  </section>
  <ContactSection />
   <div className="overflow-hidden bg-black py-4">
        <div className="marquee whitespace-nowrap">
          <span className="mx-6 text-4xl font-bold text-white">
           F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q /   
          </span>

          <span className="mx-6 text-4xl font-bold text-white">
           F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q /   
          </span>
        </div>
      </div>
  <FAQ />
   <div className="overflow-hidden bg-black py-4">
        <div className="marquee whitespace-nowrap">
          <span className="mx-6 text-4xl font-bold text-white">
           F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q /   
          </span>

          <span className="mx-6 text-4xl font-bold text-white">
           F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q / F.A.Q /   
          </span>
        </div>
      </div>
  <ImportantInfo />
  <HeroSection />
  <Footer />
   </>
  );
}

export default Contact;