import React from 'react'
import { useEffect, useRef } from 'react'


const socials = ["Github", "LinkedIn"];

const Hero = () => {
    const circleRef = useRef(null);

    useEffect(() =>{
        function handleMouseMove(e) {
            const x = (e.clientX / window.innerWidth - 0.5) * 12;
            const y = (e.clientY / window.innerHeight - 0.05) * 12;

            circleRef.current.style.transform = `translateY(-50%) translate(${x}px, ${y}px)`;
        }

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove)
    }, []);
    
  return (

    //Outer wrapper, full screen, dark background
    <div className='w-full min-h-screen bg-[#0e0e0e] text-[#f0ece4] relative' 
    style={{ fontFamily: "'Montserrat', sans-serif"}} >

        {/*Hero body*/}
        <div className='relative min-h-[calc(100vh-56px)] flex items-center px-[6vw]'>
            <div ref={circleRef}
                className='absolute right-[-6vw] top-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] pointer-events-none z-[1]
                transition-transform duration-[600ms] ease-out' style={{width: "min(65vw, 700px)", height: "min(65vw, 700px)"}}>
                <div className='absolute inset-[12%] rounded-full border border-white/[0.04]' />
                <div className='absolute inset-[24%] rounded-full border border-white/[0.03]' />
            </div>
            <div className='absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-8 z-10'>
                {socials.map((s)=>(
                    <a key={s} href="#" className='text-[0.55rem] font-medium tracking-widest uppercase
                    text-[#555] hover:text-[#f0ece4] transition-colors duration-200'
                    style={{writingMode:"vertical-rl", transform: "rotate(180deg)"}}> {s}

                    </a>
                ))}
            </div>
            {/*MAIN TEXT CONTENT*/}
            <div className='relative z-[5] max-w-2xl'>
                <div className='flex items-center gap-4 mb-5 opacity-0'
                    style={{animation:"fadeUp 0.8s 0.2s forwards"}}>
                    <span className='block w-9 h-px bg-[#c8922a]'/>
                    <p className='text-[0.65rem] font-medium tracking-[0.22em] uppercase text-[#c8922a]'>
                        Hello World
                    </p>
                </div>
                <h1 className='font-bold leading-none tracking-tight text-[#f0ece4] opacity-0'
                    style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "clamp(2rem, 5vw, 6rem)",
                        animation:"fadeUp 0.9s 0.4s forwards",
                    }}>
                    I am Ifebuche.<br/>
                    A <em>Software</em><br/>
                    Engineer
                </h1>
            </div>
        </div>

        <style>{`
            @keyframes fadeUp {
            from {opacity: 0; transform: translateY(28px);}
            to {opacity: 1; transform: translateY(0);}
            }
        `}</style>

    </div>
  );
}

export default Hero