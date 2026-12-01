import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Pencil, Trash2, X } from "lucide-react";

const categories = [
  "hair-care",
  "skin-care",
  "bridal",
  "makeup",
  "nail-care",
  "spa",
  "beauty-tips",
  "trending",
];

const initialState = {
  title: "",
  description: "",
  image_url: "",
  category: "hair-care",
  tags: "",
};

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState(initialState);

  const API = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const res = await axios.get(`${API}/blogs/`);
    setBlogs(res.data.data || []);
  };

  const openCreate = () => {
    setEditing(null);
    setForm(initialState);
    setShowModal(true);
  };

  const openEdit = (blog) => {
    setEditing(blog.id);

    setForm({
      title: blog.title,
      description: blog.description,
      image_url: blog.image_url,
      category: blog.category,
      tags: blog.tags.join(", "),
    });

    setShowModal(true);
  };

  const submit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const payload = {
      ...form,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    try {
      if (editing) {
        await axios.put(`${API}/blogs/${editing}/update/`, payload);
      } else {
        await axios.post(`${API}/blogs/create/`, payload);
      }

      fetchBlogs();

      setShowModal(false);
      setForm(initialState);
      setEditing(null);
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id) => {
    if (!window.confirm("Delete this blog?")) return;

    await axios.delete(`${API}/blogs/${id}/delete/`);

    fetchBlogs();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Blogs</h1>

        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-primary px-5 py-3 rounded-lg"
        >
          <Plus size={18} />
          Add Blog
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Image</th>
              <th>Title</th>
              <th>Category</th>
              <th>Tags</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {blogs.map((blog) => (
              <tr key={blog.id} className="border-t">
                <td className="p-3">
                  <img
                    src={blog.image_url}
                    alt=""
                    className="w-20 h-16 rounded object-cover"
                  />
                </td>

                <td>{blog.title}</td>

                <td>{blog.category}</td>

                <td>{blog.tags.join(", ")}</td>

                <td>{new Date(blog.created_at).toLocaleDateString()}</td>

                <td>
                  <div className="flex gap-3">
                    <button onClick={() => openEdit(blog)}>
                      <Pencil size={18} className="text-blue-600" />
                    </button>

                    <button onClick={() => deleteBlog(blog.id)}>
                      <Trash2 size={18} className="text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white w-full max-w-xl rounded-xl p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-5 top-5"
            >
              <X />
            </button>

            <h2 className="text-2xl font-bold mb-6">
              {editing ? "Edit Blog" : "Add Blog"}
            </h2>

            <form onSubmit={submit} className="space-y-5">
              <input
                className="w-full border p-3 rounded-lg"
                placeholder="Title"
                value={form.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    title: e.target.value,
                  })
                }
              />

              <textarea
                rows="5"
                className="w-full border p-3 rounded-lg"
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
              />

              <input
                className="w-full border p-3 rounded-lg"
                placeholder="Image URL"
                value={form.image_url}
                onChange={(e) =>
                  setForm({
                    ...form,
                    image_url: e.target.value,
                  })
                }
              />

              {form.image_url && (
                <img
                  src={form.image_url}
                  alt=""
                  className="h-40 rounded-lg object-cover"
                />
              )}

              <select
                className="w-full border p-3 rounded-lg"
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value,
                  })
                }
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <input
                className="w-full border p-3 rounded-lg"
                placeholder="Tags (comma separated)"
                value={form.tags}
                onChange={(e) =>
                  setForm({
                    ...form,
                    tags: e.target.value,
                  })
                }
              />

              <button
                disabled={loading}
                className="bg-pink-500  px-6 py-3 rounded-lg"
              >
                {loading
                  ? "Saving..."
                  : editing
                    ? "Update Blog"
                    : "Create Blog"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBlogs;
