import { useEffect } from "react";
import * as AOS from "aos"; 
import "aos/dist/aos.css";
import video from "../assets/bg-video.mp4";
// Import your components
import DecryptedText from "./DecryptedText"; 
import TextType from "./TextType"; 
import Mobile from '../assets/mobile-development.png'

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center text-center px-8">
      {/* 🔥 Fullscreen Video Background */}
      <video
        src={video}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* Hero Content */}
      <div
        className="relative z-10 max-w-2xl p-8 rounded-xl bg-white/5 backdrop-blur-sm space-y-6"
        style={{ fontFamily: 'Rajdhani, sans-serif' }}
      >
        <h1 className="text-2xl md:text-3xl font-extrabold leading-tight text-white">
          Hi, I'm <span className="text-indigo-500">Balaji</span>
        </h1>

        {/* 👇 Replaced static text with Typing Effect */}
        <div className="text-xl md:text-2xl text-gray-200 font-semibold h-[2rem] flex items-center justify-center">
          <TextType 
            text={[
              "Fullstack Web Developer 💻", 
              "Mobile App Developer 📱"
            ]}
            typingSpeed={100}
            deletingSpeed={50}
            pauseDuration={2000}
            loop={true}
            showCursor={true}
            cursorCharacter="|"
          />
        </div>

        {/* 👇 Decrypted Description */}
        <div className="text-base md:text-lg text-gray-300 leading-relaxed">
          <DecryptedText
            text="I build modern, responsive web applications with a focus on seamless user experiences and clean, efficient code."
            animateOn="view"
            revealDirection="start"
            speed={50}
            maxIterations={20}
            characters="ABCD1234!?"
            className="text-gray-300" 
            parentClassName="all-letters"
            encryptedClassName="text-indigo-400" 
          />
        </div>
      </div>

      {/* Background Lottie */}
      <dotlottie-player
        src="https://framerusercontent.com/assets/7cvYvy4vn3MEqKHxHjvUsklDjIc.json"
        autoplay
        loop
        background="transparent"
        speed="1"
        style={{ position: "absolute", inset: 0, zIndex: 1, opacity: 0.2 }}
      ></dotlottie-player>
    </section>
  );
}

export default Home;