import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Pencil, Trash2 } from "lucide-react";
import ServiceModal from "./ServiceModal";

const AdminServices = () => {
  const API = import.meta.env.VITE_BASE_URL;

  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await axios.get(`${API}/services/`);
      setServices(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setShowModal(true);
  };

  const openEdit = (service) => {
    setEditing(service);
    setShowModal(true);
  };

  const deleteService = async (id) => {
    if (!window.confirm("Delete this service?")) return;

    try {
      await axios.delete(`${API}/services/${id}/delete/`);
      fetchServices();
    } catch (err) {
      console.log(err);
      alert("Failed to delete service.");
    }
  };

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Services
        </h1>

        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-primary  px-5 py-3 rounded-lg"
        >
          <Plus size={18} />
          Add Service
        </button>

      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-4">Image</th>
              <th>Category</th>
              <th>Title</th>
              <th>Service</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Order</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {services.length === 0 ? (

              <tr>
                <td
                  colSpan={10}
                  className="text-center py-10"
                >
                  No Services Found
                </td>
              </tr>

            ) : (

              services.map((service) => (

                <tr
                  key={service.id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="p-3">

                    <img
                      src={service.image_url}
                      alt={service.title}
                      className="w-20 h-16 rounded object-cover"
                    />

                  </td>

                  <td className="capitalize">
                    {service.category}
                  </td>

                  <td>{service.title}</td>

                  <td>{service.service_name}</td>

                  <td>{service.duration}</td>

                  <td>
                    {service.is_price_from ? "From " : ""}
                    ₹{service.price}
                  </td>

                  <td>{service.display_order}</td>

                  <td>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        service.is_active
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {service.is_active
                        ? "Active"
                        : "Inactive"}
                    </span>

                  </td>

                  <td>
                    {new Date(
                      service.created_at
                    ).toLocaleDateString()}
                  </td>

                  <td>

                    <div className="flex gap-3">

                      <button
                        onClick={() =>
                          openEdit(service)
                        }
                      >
                        <Pencil
                          size={18}
                          className="text-blue-600"
                        />
                      </button>

                      <button
                        onClick={() =>
                          deleteService(service.id)
                        }
                      >
                        <Trash2
                          size={18}
                          className="text-red-600"
                        />
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <ServiceModal
        open={showModal}
        onClose={() => {
          setShowModal(false);
          setEditing(null);
        }}
        editing={editing}
        fetchServices={fetchServices}
        API={API}
      />

    </div>
  );
};

export default AdminServices;