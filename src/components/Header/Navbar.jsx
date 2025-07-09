import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { ChefHat } from "lucide-react";
import { IoMdMenu } from "react-icons/io";
import { useSidebarContext } from '../../context/sidebarContext';

const Navbar = () => {
  const { openSidebar } = useSidebarContext();
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    const offset = window.scrollY;
    setScrolled(offset > 60);
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${scrolled ? 'fixed top-0 left-0 w-full' : 'relative'} bg-orange-500 shadow-md h-[70px] z-[999] transition-all duration-300 py-4`}>
      <div className='max-w-7xl mx-auto w-full px-4'>
        <div className='flex items-center justify-between h-full text-white'>
          <Link to="/" className='flex items-center font-medium text-lg'>
          <ChefHat className="h-8 w-8 text-white-500 m-2" />
            <span className='font-bold  text-2xl'>food cuisines</span>
          </Link>

          <button
            type="button"
            className='text-white hover:text-white'
            onClick={openSidebar}
          >
            <IoMdMenu size={30} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
