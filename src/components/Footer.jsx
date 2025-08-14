import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='overflow-hidden px-4 md:px-20 lg:px-32 w-full pt-10 bg-gray-900' id='FOoter'>
        <div className='container mx-auto flex items-start md:flex-col lg:flex-row justify-between gap-8 flex-col'>
            <div className='w-full md:1/3 mb-8 mb:md-0'>
                <img src={assets.logo_dark} alt="" />
                <p className='mt-4 text-gray-400'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Illo officiis eos laudantium quas deserunt exercitationem 
                    quisquam quaerat facere in sint commodi, ad magni, dolore
                </p>
            </div>
            <div className='w-full md:1/5 mb-8 md:mb-0'>
                <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
                <ul className='flex flex-col gap-2 text-gray-400'>
                    <a href="#Header" className='hover:text-white'>Home</a>
                    <a href="#About" className='hover:text-white'>About</a>
                    <a href="#Contact" className='hover:text-white'>Contact Us</a>
                    <a href="#" className='hover:text-white'>Privacy Policy</a>
                </ul>
            </div>
            <div className='w-full md:w-full'>
                <h3 className='text-white text-lg font-bold mb-4'>Suscribe to our newsletter</h3>
                <p className='text-gray-400 max-w-80 mb-4'>The Latest news, articles, and resources, sent to your inbox weekly</p>
                <div className='flex gap-2'>
                    <input type="email" placeholder='Enter Your Email' className='p-2 rounded bg-gray-800 text-gray-400 border border-gray-700 focus:outline-none w-full md:w-auto'/>
                    <button className='text-white py-2 px-4 rounded bg-blue-500'>Subscribe</button>
                </div>
            </div>
        </div> 
        <div className='border-t border-gray-700 py-4 mt-10 text-center text-gray-500'>
        Copyright 2025 © <span><a className='hover:text-gray-400' href='#'>Mic_dev.</a></span> All Right Reserved.
        </div>
    </div>
  )
}

export default Footer
