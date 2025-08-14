import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from 'framer-motion'

const Testimonials = () => {
  return (
    <motion.div 
    initial={{opacity: 0, y: -100}}
    transition={{duration: 1.5}}
    whileInView={{opacity: 1, y:0}}
    viewport={{once: true}}
    id='Testimonials' className='component overflow-hidden mx-auto py-10 lg:px-32 w-full'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Customer <span className='underline font-light decoration-1 underline-offset-4'>Testimonials</span></h1>
        <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>Real Stories from Those Who Found Home with Us</p>

        {/* Testimonials */}
        <div className='flex justify-center gap-8 flex-wrap'>
          {testimonialsData.map((testimonial, index)=> (
            <div className='max-w-[340px] border shadow-lg rounded px-8 py-12 text-center' key={index}>
              <img className='w-20 h-20 rounded-full mx-auto mb-4' src={testimonial.image} alt={testimonial.alt} />
              <h2 className='text-xl text-gray-700 font-medium'>{testimonial.name}</h2>
              <p className='text-gray-500 mb-4 text-sm'>{testimonial.title}</p>
              <div className='flex justify-center gap-1 mb-4'>
                {Array.from({length: testimonial.rating}, (item, index)=>(
                  <img key={index} src={assets.star_icon} alt="" />
                ))}
              </div>
              <p className='text-gray-600'>{testimonial.text}</p>
            </div>
          ))}
        </div>
    </motion.div>
  )
}

export default Testimonials
