import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const dropdownRef = useRef();
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Career", path: "/career" },
    { name: "Contact Us", path: "/contact" },
  ];

  useEffect(() => {
    const storedUser =
      localStorage.getItem("user") || sessionStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    setUser(null);
    navigate("/");
  };

  return (
    <header className="relative z-50">
      <nav className="border-b-2 sm:bg-[#EEF4FB] bg-white border-[#588CD8] flex justify-between items-center px-5 py-4 sm:px-12 lg:px-24 relative">
        <div className="flex items-center">
          <Link to="/">
            <img src="../icons/group-17.png" alt="logo" className="h-10" />
          </Link>
        </div>

        <ul
          className={`flex flex-col lg:flex-row gap-2 lg:gap-4 p-4 lg:p-0 absolute lg:static top-full left-0 w-full lg:w-auto bg-white lg:bg-transparent border-t-2 lg:border-none border-[#588CD8] shadow-md lg:shadow-none transition-all duration-300 ${
            isOpen ? "flex" : "hidden lg:flex"
          }`}
        >
          {/* Main Nav Items */}
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `block py-2 px-3 ${
                    isActive
                      ? "text-[#588CD8] font-semibold border-b-[#588CD8]"
                      : "text-gray-700 hover:text-[#588CD8]"
                  }`
                }
                end
                onClick={() => setIsOpen(false)} // Close hamburger on click
              >
                {item.name}
              </NavLink>
            </li>
          ))}

          {/* Auth Buttons */}
          {!user ? (
            <>
              <li>
                <button
                  onClick={() => {
                    navigate("/login");
                    setIsOpen(false);
                  }}
                  className="text-gray-700 rounded-lg border border-transparent hover:border-[#588CD8] px-3 py-2"
                >
                  Log In
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    navigate("/signup");
                    setIsOpen(false);
                  }}
                  className="w-full lg:w-auto block bg-sky-300 text-white rounded-sm px-3 py-2 hover:bg-[#588CD8] text-center"
                >
                  Sign Up
                </button>
              </li>
            </>
          ) : (
            <li className="relative" ref={dropdownRef}>
              {/* User Dropdown Toggle */}
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded hover:bg-gray-200"
              >
                {user.name || user.fullName || user.email} <span>▼</span>
              </button>

              {/* Dropdown Menu (ab main ul ke bahar) */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded shadow-md z-50">
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-[#588CD8] hover:text-white text-[13px]"
                    onClick={() => {
                      navigate("/appointments/schedule");
                      setDropdownOpen(false);
                      setIsOpen(false);
                    }}
                  >
                    Schedule Appointment
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-[#588CD8] hover:text-white text-[13px]"
                    onClick={() => {
                      navigate("/appointments/history");
                      setDropdownOpen(false);
                      setIsOpen(false);
                    }}
                  >
                    Appointment History
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-[#588CD8] hover:text-white text-[13px]"
                    onClick={() => {
                      navigate("/appointments/upcoming");
                      setDropdownOpen(false);
                      setIsOpen(false);
                    }}
                  >
                    Upcoming Appointment
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 bg-red-100 hover:bg-red-400 hover:text-white text-red-500"
                    onClick={() => {
                      handleLogout();
                      setDropdownOpen(false);
                      setIsOpen(false);
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </li>
          )}
        </ul>

        <div
          className="block lg:hidden cursor-pointer z-50 text-gray-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <i className="fa-solid fa-xmark text-1xl"></i>
          ) : (
            <i className="fa-solid fa-bars text-1xl"></i>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
