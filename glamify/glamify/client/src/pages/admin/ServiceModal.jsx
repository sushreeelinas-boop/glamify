import React, { useEffect, useState } from "react";
import axios from "axios";
import { X } from "lucide-react";

const categories = [
  "hair",
  "skin",
  "makeup",
  "spa",
  "nails",
  "bridal",
  "facial",
  "massage",
  "waxing",
];

const initialState = {
  category: "hair",
  title: "",
  description: "",
  image_url: "",
  service_name: "",
  duration: "",
  price: "",
  is_price_from: false,
  display_order: 0,
  is_active: true,
};

const ServiceModal = ({
  open,
  onClose,
  editing,
  fetchServices,
  API,
}) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editing) {
      setForm({
        category: editing.category,
        title: editing.title,
        description: editing.description,
        image_url: editing.image_url,
        service_name: editing.service_name,
        duration: editing.duration,
        price: editing.price,
        is_price_from: editing.is_price_from,
        display_order: editing.display_order,
        is_active: editing.is_active,
      });
    } else {
      setForm(initialState);
    }
  }, [editing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      if (editing) {
        await axios.put(
          `${API}/services/${editing.id}/update/`,
          form
        );
      } else {
        await axios.post(
          `${API}/services/create/`,
          form
        );
      }

      fetchServices();
      onClose();
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">

      <div className="bg-white w-full max-w-2xl rounded-xl p-6 relative max-h-[90vh] overflow-y-auto">

        <button
          onClick={onClose}
          className="absolute right-5 top-5"
        >
          <X />
        </button>

        <h2 className="text-2xl font-bold mb-5">
          {editing ? "Edit Service" : "Add Service"}
        </h2>

        <form
          onSubmit={submit}
          className="space-y-4"
        >

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            {categories.map((cat) => (
              <option
                key={cat}
                value={cat}
              >
                {cat}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <textarea
            rows={4}
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="text"
            name="image_url"
            placeholder="Image URL"
            value={form.image_url}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          {form.image_url && (
            <img
              src={form.image_url}
              alt=""
              className="h-40 w-full rounded-lg object-cover border"
            />
          )}

          <div className="grid grid-cols-2 gap-4">

            <input
              type="text"
              name="service_name"
              placeholder="Service Name"
              value={form.service_name}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="duration"
              placeholder="Duration"
              value={form.duration}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

          </div>

          <div className="grid grid-cols-2 gap-4">

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              type="number"
              name="display_order"
              placeholder="Display Order"
              value={form.display_order}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

          </div>

          <div className="flex gap-8">

            <label className="flex items-center gap-2">

              <input
                type="checkbox"
                name="is_price_from"
                checked={form.is_price_from}
                onChange={handleChange}
              />

              Price From (+)

            </label>

            <label className="flex items-center gap-2">

              <input
                type="checkbox"
                name="is_active"
                checked={form.is_active}
                onChange={handleChange}
              />

              Active

            </label>

          </div>

          <button
            disabled={loading}
            className="w-full bg-primary  py-3 rounded-lg"
          >
            {loading
              ? "Saving..."
              : editing
              ? "Update Service"
              : "Create Service"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default ServiceModal;