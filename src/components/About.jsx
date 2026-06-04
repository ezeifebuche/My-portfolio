import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    // Outer wrapper stacks things VERTICALLY (flex-col)
    <div className='w-full min-h-screen bg-[#0e0e0e] text-[#f0ece4] flex flex-col'
      style={{ fontFamily: "'Montserrat', sans-serif" }}>

      {/* ABOUT LABEL — sits at the top, centred */}
      <div className='flex items-center justify-center gap-4 py-10'>
        <span className='block w-8 h-px bg-[#c8922a]' />
        <p className='text-[0.85rem] font-medium tracking-[0.22em] uppercase text-[#c8922a]'>
          About
        </p>
      </div>

      {/* TWO COLUMN LAYOUT — sits below the label */}
        <div className='flex flex-col md:flex-row flex-1'>
            {/* LEFT — photo bleeds to the edge, no card, no border */}
            <div className='w-full md:w-1/2 h-[50vh] md:h-auto overflow-hidden'>
            <img
                className='w-full h-full object-cover object-center'
                src={assets.myPhoto}
                alt="Ifebuche"
            />
            </div>

            {/* RIGHT — bio text in a dark card */}
            <div className='w-full md:w-1/2 flex flex-col px-6 md:px-12 py-10'>
                <div className='bg-[#1c1c1c] rounded-lg p-10 w-full'>
                        <p className='text-[1.05rem] leading-loose text-[#e8e4dc]'
                            style={{ fontFamily: "'Playfair Display', serif" }}>
                            Driven by a curiosity for technology and a commitment to solving
                            real world problems, I am willing to contribute to projects that
                            drive million dollar revenues, impact millions of users, and redefine
                            fintech, healthcare, and eCommerce landscapes from startups to enterprise
                            solutions. Beyond development, I am deeply passionate about mentorship
                            and community growth.
                        </p>
                          <p className='text-[0.65rem] font-medium tracking-[0.22em] uppercase text-[#f0ece4] mb-4 mt-4'>
                        Expertise
                        </p>
                        <h2 className='font-bold leading-tight text-[#f0ece4]'
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "clamp(1rem, 2vw, 2rem)",
                        }}>
                        Javascript, React.js,Tailwind CSS, Github,
                        And more...
                        </h2>
                </div>
            </div>
            
        </div>

        
           
    </div>
  )
}

export default About