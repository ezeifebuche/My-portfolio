import React from 'react'
import { assets } from '../assets/assets';

const projects = [
  {
    id: 1,
    category: "Hotel Booking",
    title: "Website",
    image: assets.buchef,
    link: "https://buchef-hotel.netlify.app/",
  },
];



const Works = () => {
  return (
    <div className='w-full min-h-screen bg-[#0e0e0e] text-[#f0ece4] px-[6vw] py-20'
    style={{fontFamily: "'Montserrat', sans-serif"}}>
    
    
      {/* RECENT WORKS label */}
      <p className="text-[0.65rem] font-medium tracking-[0.22em] uppercase text-[#f0ece4] mb-6">
        Recent Works
      </p>
 
      {/* Big heading */}
      <h2
        className="font-bold leading-tight text-[#f0ece4] mb-16 max-w-4xl"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2rem, 4.5vw, 5rem)",
        }}
      >
        Here are some of my favorite projects. Feel free to check them out.
      </h2>
 
      {/* PROJECT GRID — 2 columns */}
      <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.link}
            className="flex items-center gap-6 group cursor-pointer"
          >
            {/* Project thumbnail */}
            <div className="w-[160px] h-[110px] overflow-hidden rounded flex-shrink-0">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
 
            {/* Project info */}
            <div className="flex-1">
              <p className="text-[0.65rem] tracking-widest uppercase text-[#666] mb-1">
                {project.category}
              </p>
              <h3
                className="text-[1.4rem] font-bold text-[#f0ece4]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {project.title}
              </h3>
            </div>
 
            {/* Arrow icon */}
            <span className="text-[#666] text-lg group-hover:text-[#f0ece4] transition-colors duration-200">
              ↗
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

export default Works