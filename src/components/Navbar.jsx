import React, { use, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
const Navbar = () => {

  const [showMobileMenu, setShowMobbiileMenu] = useState(false);
  const [onScroll, setOnScroll] = useState(false);

  useEffect(()=> {
    const handleScroll= ()=> {
      if(window.scrollY >= 40){
        setOnScroll(true);
      }else{
        setOnScroll(false)
      }
    };

    window.addEventListener("scroll" , handleScroll);

    return()=>{
      window.removeEventListener("scroll" , handleScroll);
    }
  },[]);
  
  useEffect(()=> {
    if(showMobileMenu){
      document.body.style.overflow = 'hidden';
    }else{
      document.body.style.overflow = 'auto';
    }

    return ()=> {
      document.body.style.overflow = 'auto';
    }
  },[showMobileMenu])

  return (
    <div className='fixed top-0 left-0 w-full z-10'>
        <div className={`${onScroll ? 'bg-black' : 'bg-transparent'} container mx-auto flex justify-between items-center py-4 px-6 md:px-10 lg:px-32 transition-colors duration-1000 ease`}>
          <img src={assets.logo} alt="" />
          <ul className='hidden md:flex gap-7 text-white bg-'>
            <a href="#Head" className='cursor-pointer hover:text-gray-400'>Home</a>
            <a href="#About" className='cursor-pointer hover:text-gray-400'>About</a>
            <a href="#Projects" className='cursor-pointer hover:text-gray-400'>Projects</a>
            <a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
          </ul>
          <button className='hidden md:block bg-white px-8 py-2 rounded-full'>Sign Up</button>
          <img onClick={() => {setShowMobbiileMenu(true)}} src={assets.menu_icon} className='md:hidden w-7 cursor-pointer' alt="" />
        </div>

        {/* --------mobile-menu --------------- */}

        <div className={` 'md:hidden ${showMobileMenu ? 'w-full fixed transition-all' : 'w-0 h-0 transition-all'} right-0 top-0 bottom-0 overflow-hidden bg-white transition-all' `}>
          <div className='flex justify-end p-6 cursor-pointer'>
            <img onClick={() => {setShowMobbiileMenu(false)}} src={assets.cross_icon} className='w-6' alt=""/>
          </div>
          <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg front-medium '>
            <a href="#Header" onClick={() => {setShowMobbiileMenu(false)}} className='px-4 py-2 rounded-full inline-block'>Home</a>
            <a href="#About" onClick={() => {setShowMobbiileMenu(false)}} className='px-4 py-2 rounded-full inline-block'>About</a>
            <a href="#Projects" onClick={() => {setShowMobbiileMenu(false)}} className='px-4 py-2 rounded-full inline-block'>Projects</a>
            <a href="#Testimonials" onClick={() => {setShowMobbiileMenu(false)}} className='px-4 py-2 rounded-full inline-block '>Testimonials</a>
          </ul>
        </div>
    </div>
  )
}

export default Navbar

