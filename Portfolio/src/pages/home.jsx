import { useEffect } from "react";
import * as AOS from "aos"; // ✅ correct way in Vite
import "aos/dist/aos.css";
import video from "../assets/bg-video.mp4";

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
{/* Hero Content */}
<div
  className="relative z-10 max-w-2xl p-8 rounded-xl bg-white/5 backdrop-blur-sm space-y-6"
  style={{ fontFamily: 'Rajdhani, sans-serif' }}
>
  {/* Social Links */}
  <div className="flex justify-center gap-4">{/* Social Links */}</div>

  <h1 className="text-2xl md:text-3xl font-extrabold leading-tight text-white">
    Hi, I'm <span className="text-indigo-500">Balaji</span>
  </h1>

  <p className="text-xl md:text-2xl text-gray-200">
    Fullstack Web Developer 💻
  </p>

  <p className="text-base md:text-lg text-gray-300 leading-relaxed">
    I build modern, responsive web applications with a focus on seamless user experiences and clean, efficient code.
  </p>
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
