import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'
import { motion } from 'framer-motion'

const Projects = () => {

  const [currentIndex, setcurrentIndex] = useState(0)
  const [cardsToshow,setcardsToShow] = useState(1)

  useEffect(()=>{
    const updateCardTOShow = ()=>{
      if(window.innerWidth >= 768){
        setcardsToShow(projectsData.length);
      }else{
        setcardsToShow(1);
      };
    };
      updateCardTOShow();

      window.addEventListener("resize" , updateCardTOShow);

      return ()=>{
        window.removeEventListener("resize" , updateCardTOShow);
      }

  },[]

)

  const nextProject = ()=>{
    //“Take the current index, add 1 to move to the next project,and if we go past the last project, loop back to the first one
    setcurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
  }
    const prevProject = ()=>{
    //“Take the current index, add 1 to move to the next project,and if we go past the last project, loop back to the first one
    setcurrentIndex((prevIndex) => prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1);
  }



  return (
    <div className='container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden underline-offset-4 font-semibold' id='Projects'>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Projects <span className='underline underline-offset-4 decoration-1 font-light'>Completed</span></h1>
      <p className='text-gray-500 text-center mb-8 max-w-80 mx-auto'>Crafting Spaces, Building Legacies—Explore Our Portfolio</p>

    {/* slider buttons */}
    <div className='flex justify-end items-center mb-8'>
        <button onClick={prevProject} alt="Prevous" className='p-3 bg-gray-200 rounded mr-2' aria-label='Previous Project'>
            <img src={assets.left_arrow} alt="Previous"/>
        </button>
        <button onClick={nextProject} alt="Prevous" className='p-3 bg-gray-200 rounded mr-2' aria-label='Next Project'>
            <img src={assets.right_arrow} alt="Next"/>
        </button>
    </div>

    {/* Project Slider COntainer */}
    <motion.div
    initial={{opacity: 0, x: 100}}
    transition={{duration: 1.5}}
    whileInView={{opacity: 1, x: 0}}
    viewport={{once: true}}
    className='overflow-hidden'>
      <div className='flex gap-8 transition-transform duration-500 ease-in-out'
      //slide the project accordng to the current index
       style={{transform:`translateX(-${(currentIndex * 100) / cardsToshow}%)`}}
      >
        {projectsData.map((project, index)=>(
          <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
            <img className='w-full h-auto mb-14' src={project.image} alt="project.title" />
            <div className='absolute flex left-0 right-0 bottom-5 justify-center'>
              <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                  <h2 className='text-xl font-semibold text-gray-800'>
                    {project.title}
                  </h2>
                  <p className='text-gray-500 text-sm'>
                    {project.price} <span className='px-1'>|</span>{project.location}
                  </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>

    </div>
  )
}

export default Projects
