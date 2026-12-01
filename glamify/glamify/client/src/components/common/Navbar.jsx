import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const isSuperuser = localStorage.getItem("is_superuser") === "true";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("is_superuser");

    navigate("/login"); 
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Blogs", path: "/blogs" },
    { name: "Services", path: "/services" },
  ];

  return (
    <nav className="bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          LOGO
          <div className="hidden sm:block">
            <h1 className="text-white text-xl font-bold">GLAMIFY</h1>

            <p className="text-white text-xs">Better Taste, Better Life</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive ? "text-white" : "text-white hover:text-white"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Admin Dashboard */}
          {token && isSuperuser && (
            <Link
              to="/admin/dashboard/"
              className="px-5 py-2.5 text-white font-medium hover:text-white transition"
            >
              Dashboard
            </Link>
          )}

          {/* Login */}
          {!token && (
            <Link
              to="/login"
              className=" text-white px-6 py-2.5 rounded-lg font-semibold transition"
            >
              Login
            </Link>
          )}

          {/* Logout */}
          {token && (
            <button
              onClick={handleLogout}
              className="bg-[#20845E] hover:bg-[#176B4C] text-white px-6 py-2.5 rounded-lg font-semibold transition cursor-pointer"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
