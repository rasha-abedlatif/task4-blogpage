import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaFacebook, FaDribbble, FaTwitter, FaBars, FaXmark } from "react-icons/fa6";
import { motion } from "framer-motion";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navItems = [
    { path: "/", link: "Home" },
    { path: "/services", link: "Services" },
    { path: "/about", link: "About" },
    { path: "/blogs", link: "Blogs" },
    { path: "/contact", link: "Contact" },
  ];

  return (
    <motion.header
      className="top-0 left-0 right-0 z-50 shadow-none"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="px-6 py-4 max-w-7xl mx-auto flex justify-between items-center">

        <a href='/' className='inline-block'>
          <img 
            src='/images/logo.png' 
            alt='Blog Logo' 
            className='h-10 scale-200 object-contain transition-transform duration-200 ml-4' 
          />
        </a>

        <ul className='md:flex gap-10 text-[17px] hidden font-medium'>
          {navItems.map(({ path, link }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  isActive
                    ? "border-b-2 border-[#7BAE82] text-[#4C8F5B] font-semibold pb-1 transition duration-200"
                    : "text-[#1A3C34] hover:text-[#4C8F5B] border-b-2 border-transparent hover:border-[#9FC49F] pb-1 transition duration-200"
                }
              >
                {link}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className='hidden lg:flex items-center gap-5'>
          <div className='flex gap-3 text-lg'>
            <a href='/' className='hover:bg-[#9FC49F] hover:text-white p-2 rounded-full transition duration-200'><FaFacebook /></a>
            <a href='/' className='hover:bg-[#9FC49F] hover:text-white p-2 rounded-full transition duration-200'><FaDribbble /></a>
            <a href='/' className='hover:bg-[#9FC49F] hover:text-white p-2 rounded-full transition duration-200'><FaTwitter /></a>
          </div>

          <button className='bg-[#4C8F5B] text-white px-5 py-2 rounded-md font-medium hover:bg-[#1A3C34] hover:text-[#9FC49F] transition duration-200'>
            Log in
          </button>
          <button className='border border-[#4C8F5B] text-[#4C8F5B] px-5 py-2 rounded-md font-medium hover:bg-[#4C8F5B] hover:text-white transition duration-200'>
            Sign Up
          </button>
        </div>

        <div className='md:hidden'>
          <button onClick={toggleMenu} className='text-[#1A3C34]'>
            {isMenuOpen ? <FaXmark className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div>
        <ul className={`md:hidden text-lg font-medium px-4 py-6 space-y-5 bg-[#F3F5F1] shadow-md transition-all duration-200 ${isMenuOpen ? "block" : "hidden"}`}>
          {navItems.map(({ path, link }) => (
            <li key={path}>
              <NavLink
                onClick={toggleMenu}
                to={path}
                className={({ isActive }) =>
                  isActive
                    ? "block border-b-2 border-[#7BAE82] text-[#4C8F5B] font-semibold pb-1 transition duration-200"
                    : "block text-[#1A3C34] hover:text-[#4C8F5B] border-b-2 border-transparent hover:border-[#9FC49F] pb-1 transition duration-200"
                }
              >
                {link}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </motion.header>
  );
};

export default Navbar;
