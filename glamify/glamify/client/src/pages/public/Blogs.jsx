import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const API = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get(`${API}/blogs/`);
      setBlogs(res.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-20 px-6">
        <h1 className="text-4xl font-bold mb-10">Blogs</h1>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="animate-pulse bg-white rounded-2xl shadow"
            >
              <div className="h-56 bg-gray-200 rounded-t-2xl"></div>

              <div className="p-5 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                <div className="h-8 bg-gray-200 rounded w-28 mt-4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-gray-900">
            Beauty & Salon Blogs
          </h1>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore expert beauty tips, hair care advice, skincare routines,
            makeup trends, and salon insights from our professionals.
          </p>
        </div>

        {blogs.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold">No blogs available.</h2>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
              >
                <img
                  src={blog.image_url}
                  alt={blog.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">
                  <span className="inline-block text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full mb-4 capitalize">
                    {blog.category.replace("-", " ")}
                  </span>

                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {blog.title}
                  </h2>

                  <p className="text-gray-600 text-sm line-clamp-3">
                    {blog.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {blog.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs bg-gray-100 px-3 py-1 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {new Date(blog.created_at).toLocaleDateString()}
                    </span>

                    <Link
                      to={`/blogs/${blog.id}`}
                      className="font-medium text-pink-500 hover:underline"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Blogs;
