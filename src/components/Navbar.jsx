import { useEffect, useState } from 'react'
 
const navLinks = [
  { name: "Intro", href: "#intro" },
  { name: "About", href: "#about" },
  { name: "Works", href: "#works" },
  { name: "Say Hello", href: "#say-hello" },
];
 
const Navbar = () => {
  const [active, setActive] = useState("Intro");
  const [menuOpen, setMenuOpen] = useState(false);



  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) => {
        const id = link.href.replace("#", "");
        const el = document.getElementById(id);
        return { name: link.name, top: el ? el.getBoundingClientRect().top : 999 };
      });

      
      const current = sections.reduce((closest, section) => {
        if (section.top <= 100 && section.top > closest.top) {
          return section;
        }
        return closest;
      }, { name: "Intro", top: -Infinity });

      setActive(current.name);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
 
  const handleClick = (name) => {
    setActive(name);
    setMenuOpen(false); // close menu when a link is clicked
  };
 
  return (
    <nav
      className='sticky top-0 z-50 bg-[#0e0e0e] border-b border-[#222]'
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className='flex items-stretch'>
 
        {/* Brand name */}
        <a href="#intro"
          className='text-[0.7rem] font-medium tracking-widest uppercase text-[#f0ece4] px-8 py-4 border-r border-[#222] whitespace-nowrap'>
          Ifebuche.
        </a>
 
        {/* Desktop nav links — hidden on mobile */}
        <ul className='hidden md:flex flex-1 list-none m-0 p-0'>
          {navLinks.map((item) => (
            <li key={item.name}
              className={`flex-1 border-r border-[#222] ${active === item.name ? "bg-[#1a1a1a]" : ""}`}>
              <a
                href={item.href}
                onClick={() => handleClick(item.name)}
                className={`flex items-center justify-center h-full py-4 text-[0.6rem] font-medium
                tracking-widest uppercase transition-colors duration-200 ${
                  active === item.name ? "text-[#f0ece4]" : "text-[#666] hover:text-[#f0ece4]"
                }`}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
 
        {/* Hamburger button — visible only on mobile */}
        <button
          className='md:hidden ml-auto px-6 text-[#f0ece4] text-xl'
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
 
      </div>
 
      {/* Mobile dropdown menu */}
      {menuOpen && (
        <ul className='md:hidden flex flex-col list-none m-0 p-0 border-t border-[#222]'>
          {navLinks.map((item) => (
            <li key={item.name}
              className={`border-b border-[#222] ${active === item.name ? "bg-[#1a1a1a]" : ""}`}>
              <a
                href={item.href}
                onClick={() => handleClick(item.name)}
                className={`flex items-center px-8 py-4 text-[0.65rem] font-medium
                tracking-widest uppercase transition-colors duration-200 ${
                  active === item.name ? "text-[#f0ece4]" : "text-[#666]"
                }`}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      )}
 
    </nav>
  )
}
 
export default Navbar