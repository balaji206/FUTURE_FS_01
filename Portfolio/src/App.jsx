import { useEffect } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "./pages/navbar";
import Home from "./pages/home";
import About from "./pages/about";
import Projects from "./pages/Projects";
import Contact from "./pages/contact";
import Skills from "./pages/Skills";


gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

function App() {
  useEffect(() => {
    gsap.to("#rocket", {
      scrollTrigger: {
        trigger: "#app-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 2, // slower, smooth follow
      },
      motionPath: {
        path: "#rocketPath",
        align: "#rocketPath",
        alignOrigin: [0.5, 0.5],
      },
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div id="app-container">
      

      {/* Sections */}
      <Navbar />
      <div id="home"><Home /></div>
      <div id="about"><About /></div>
      <div><Skills/></div>
      <div id="projects"><Projects /></div>
      <div id="contact"><Contact /></div>
    </div>
  );
}

export default App;
