import React, { useState, useEffect } from "react";
import axios from "axios";
import BookingModal from "../../components/services/BookingModal";


const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        // Replace with your actual backend endpoint
        const response = await axios.get(baseUrl + "/services");

        // Handle response depending on your API structure (e.g., response.data or response.data.data)
        setServices(
          Array.isArray(response.data)
            ? response.data
            : response.data.data || [],
        );
      } catch (err) {
        console.error("Error fetching services:", err);
        setError("Failed to load services. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center text-red-600 bg-red-50 rounded-lg max-w-md mx-auto my-8">
        {error}
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Our Services
        </h2>
        <p className="mt-3 text-lg text-gray-500">
          Explore what we offer to help grow your business.
        </p>
      </div>

      {services.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          No services available at the moment.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id || service._id}
              className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              {service.image && (
                <img
                  src={service.image}
                  alt={service.title || service.name}
                  className="h-48 w-full object-cover"
                />
              )}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.title || service.name}
                </h3>
                <img src={service.image_url} alt="" />
                <p className="text-gray-600 text-sm flex-grow line-clamp-3">
                  {service.description}
                </p>
                {service.price && (
                  <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-lg font-bold text-indigo-600">
                      ₹{service.price}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => {
                    setSelectedService(service);
                    setShowBooking(true);
                  }}
                  className=" px-4 py-2 rounded-lg"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <BookingModal
        open={showBooking}
        onClose={() => setShowBooking(false)}
        service={selectedService}
      />
    </section>
    
  );
};

export default Services;
