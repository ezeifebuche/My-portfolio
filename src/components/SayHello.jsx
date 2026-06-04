const SayHello = () => {
  return (
    <div
      className="w-full bg-[#0e0e0e] text-[#f0ece4] px-[6vw] py-20"
      style={{ fontFamily: "'Montserrat', sans-serif", animation:"fadeUp 0.8s 0.4s forwards"}}>
 
      {/* GET IN TOUCH label */}
      <p className="text-[0.65rem] font-medium tracking-[0.22em] uppercase text-[#f0ece4] mb-6">
        Get In Touch
      </p>
 
      {/* Big heading */}
      <h2
        className="font-bold leading-tight text-[#f0ece4] mb-20 max-w-4xl"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2rem, 4.5vw, 5rem)",
        }}
      >
        I love to hear from you. Whether you have a
        question or want to collaborate,{" "}
        <strong>shoot me a message.</strong>
      </h2>
 
      {/* THREE COLUMNS: email, socials, button */}
      <div className="flex flex-col md:flex-row gap-10 md:gap-20 mb-20">
 
        {/* REACH ME AT */}
        <div>
          <p className="text-[0.65rem] tracking-[0.2em] uppercase text-[#f0ece4] mb-4">
            Reach Me At
          </p>
          <a
            href="mailto:emzzyeze8905216@gmail.com"
            className="text-[0.95rem] text-[#aaa] hover:text-[#c8922a] transition-colors duration-200"
          >
            emzzyeze8905216@gmail.com
          </a>
        </div>
 
        {/* SOCIAL */}
        <div>
          <p className="text-[0.65rem] tracking-[0.2em] uppercase text-[#f0ece4] mb-4">
            Social
          </p>
          <p className="text-[0.95rem] text-[#aaa]">
            <a href="https://www.linkedin.com/in/eze-emmanuel-922a8330a/" className="hover:text-[#c8922a] transition-colors duration-200">LinkedIn</a>{" , "}
            <a href="https://github.com/ezeifebuche" className="hover:text-[#c8922a] transition-colors duration-200">Github</a>
          </p>
        </div>
 
        {/* SAY HELLO BUTTON */}
        <div className="ml-auto">
          <a
            href="mailto:emzzyeze8905216@gmail.com"
            className="border border-[#f0ece4] text-[#f0ece4] text-[0.7rem] tracking-[0.2em] uppercase
            px-16 py-5 hover:bg-[#c8922a] hover:text-[#0e0e0e] transition-all duration-300"
          >
            Say Hello.
          </a>
        </div>
 
      </div>
 
      {/* FOOTER DIVIDER */}
      <div className="border-t border-[#222] pt-8 flex items-center justify-between">
        <p className="text-[0.65rem] text-[#555]">
          © Copyright 2026. Design by Ifebuche
        </p>
 
        {/* SCROLL TO TOP */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="border border-[#444] text-[#f0ece4] w-10 h-10 flex items-center justify-center
          hover:border-[#f0ece4] transition-colors duration-200"
        >
          ↑
        </button>
      </div>

      <style>{`
            @keyframes fadeUp {
            from {opacity: 0; transform: translateY(28px);}
            to {opacity: 1; transform: translateY(0);}
            }
        `}</style>
 
    </div>
  );
};
 
export default SayHello;