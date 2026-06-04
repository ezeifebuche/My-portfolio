const Expertise = () => {
  return (
    <div
      className="w-full min-h-screen bg-[#0e0e0e] text-[#f0ece4] flex flex-col justify-center px-[6vw] py-20"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
 
      {/* EXPERTISE label */}
      <p className="text-[0.65rem] font-medium tracking-[0.22em] uppercase text-[#f0ece4] mb-8">
        Expertise
      </p>
 
      {/* Big skills text */}
      <h2
        className="font-bold leading-tight text-[#f0ece4]"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2.5rem, 6vw, 6rem)",
        }}
      >
        Javascript, Tailwind CSS, Github,
        And more...
      </h2>
 
    </div>
  )
}
 
export default Expertise