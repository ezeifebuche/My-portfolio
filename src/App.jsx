import About from "./components/About";
import Works from "./components/Works";
import SayHello from "./components/SayHello";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";


const App = () => {
  return(
    <>
      <Navbar/>
     <Hero/>
     <div id="about"><About/></div>
     <div id="works"><Works/></div>
     <div id="say-hello"><SayHello/></div>
    </>
  )
}

export default App