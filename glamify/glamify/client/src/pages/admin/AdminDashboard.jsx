import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="flex gap-3">
      <Link to="/admin/contact" className="bg-pink-500 p-3">
        {" "}
        Inquery
      </Link>
      <Link to="/admin/blogs" className="bg-pink-500 p-3 ">
        {" "}
        Blogs
      </Link>
      <Link to="/admin/services" className="bg-pink-500 p-3">
        {" "}
        Services
      </Link>
      <Link to="/admin/bookings" className="bg-pink-500 p-3">
        {" "}
        Bookings
      </Link>
    </div>
  );
};

export default AdminDashboard;
