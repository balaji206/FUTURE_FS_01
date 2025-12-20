import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { Player } from '@lottiefiles/react-lottie-player';
import Gif from '../assets/Animation - 1750610422075.json';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Resume from "../assets/Balaji.pdf";


const SocialIcon = ({ href, children, label }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="group relative flex flex-col items-center justify-center p-4 bg-gray-900/40 border border-white/5 rounded-xl hover:border-indigo-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]"
  >
    <div className="text-gray-500 group-hover:text-indigo-400 group-hover:scale-110 transition-transform duration-300">
      {children}
    </div>
    <span className="text-[9px] uppercase tracking-[0.2em] mt-3 text-gray-600 group-hover:text-indigo-300 font-mono">
      {label}
    </span>
  </a>
);

export default function Contact() {
  const formRef = useRef();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm("service_lxixy36", "template_rszs0nv", formRef.current, "bF7Dw0A_9GUW86d8a")
      .then(() => {
        alert("TRANSMISSION SUCCESSFUL! 🚀");
        setFormData({ name: "", email: "", message: "" });
        setLoading(false);
      }, (error) => {
        alert("COMMUNICATION FAILURE ❌");
        setLoading(false);
      });
  };

  return (
    <section id="contact" className="min-h-screen py-14 px-6 bg-black relative overflow-hidden flex items-center">
      
      {/* 🏁 TACTICAL BACKGROUND OVERLAY */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        
        {/* --- LEFT: INFO & SYSTEM STATUS --- */}
        <div data-aos="fade-right" className="flex flex-col justify-center relative">
          {/* Decorative Coordinate */}
          <div className="absolute -top-10 left-0 text-[10px] font-mono text-indigo-500/40 tracking-[0.5em] uppercase hidden md:block">
            Loc: 12.9716° N, 77.5946° E // Ref_ID: 00-BALAJI
          </div>

          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
              </span>
              <h3 className="text-indigo-500 font-mono tracking-[0.4em] uppercase text-xs font-bold">Signal Base Active</h3>
            </div>

            <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1]">
              Let's build <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">something epic.</span>
            </h2>
            
            <p className="text-gray-400 text-lg max-w-md leading-relaxed border-l-2 border-indigo-500/20 pl-6 italic">
              "The best way to predict the future is to create it." Establish a secure connection below.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-12">
            <SocialIcon href="https://github.com/balaji206" label="Source">
               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12z"/></svg>
            </SocialIcon>
            <SocialIcon href="https://www.linkedin.com/in/balaji-s-486b53318/" label="Network">
               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </SocialIcon>
            <SocialIcon 
  href={Resume}
  label="Data_File"
>
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
  </svg>
</SocialIcon>

          </div>

          <div className="flex items-center gap-4 opacity-40 hover:opacity-100 transition-opacity duration-500">
            <Player autoplay loop src={Gif} style={{ height: '120px', width: '120px' }} />
            <div className="text-[10px] font-mono text-indigo-400 space-y-1 uppercase tracking-widest">
              <p>{"//"} Transmission: Secured</p>
              <p>{"//"} Status: Awaiting Input</p>
            </div>
          </div>
        </div>

        {/* --- RIGHT: THE HUD INTERFACE --- */}
        <div data-aos="zoom-in-up" className="relative">
          {/* Glass Card with Modern Border Glow */}
          <div className="bg-gray-950/40 backdrop-blur-2xl p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,1)] relative overflow-hidden group">
            
            {/* Corner Decorative Brackets */}
            <div className="absolute top-8 left-8 w-6 h-6 border-t border-l border-indigo-500/50 rounded-tl-lg"></div>
            <div className="absolute bottom-8 right-8 w-6 h-6 border-b border-r border-indigo-500/50 rounded-br-lg"></div>

            {/* 🚀 REMOVED: Extra Scan Line Animation was here */}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="space-y-6">
                <div className="relative group/field">
                  <label className="block text-[10px] font-mono tracking-[0.4em] text-indigo-400 font-bold mb-3 uppercase">
                    01 // Pilot Identifier
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="ENTER FULL NAME"
                    className="w-full bg-white/5 border-b border-white/10 px-0 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all placeholder:text-gray-700 font-mono text-sm tracking-wider"
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan-400 group-focus-within/field:w-full transition-all duration-700"></div>
                </div>

                <div className="relative group/field">
                  <label className="block text-[10px] font-mono tracking-[0.4em] text-indigo-400 font-bold mb-3 uppercase">
                    02 // Comm Channel
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="YOUR_EMAIL@SECURE.COM"
                    className="w-full bg-white/5 border-b border-white/10 px-0 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all placeholder:text-gray-700 font-mono text-sm tracking-wider"
                  />
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan-400 group-focus-within/field:w-full transition-all duration-700"></div>
                </div>

                <div className="relative group/field">
                  <label className="block text-[10px] font-mono tracking-[0.4em] text-indigo-400 font-bold mb-3 uppercase">
                    03 // Transmission Data
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="DESCRIBE THE PROJECT OR OPPORTUNITY..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-indigo-500 transition-all placeholder:text-gray-700 font-mono text-sm tracking-wider resize-none"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full relative group/btn bg-white py-5 rounded-2xl font-black uppercase tracking-[0.5em] text-[10px] text-black transition-all duration-500 overflow-hidden hover:text-white"
              >
                <span className="relative z-10 flex items-center justify-center gap-4">
                  {loading ? "INITIALIZING..." : "Initiate Launch"}
                  <span className="text-lg group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500 italic">🚀</span>
                </span>
                {/* Visual Fill Effect */}
                <div className="absolute inset-0 bg-indigo-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
              </button>
            </form>

            {/* Footer Terminal Text */}
            <div className="mt-8 pt-6 border-t border-white/5 text-[8px] font-mono text-gray-600 flex justify-between items-center tracking-widest">
              <span>ENCRYPTION: AES-256</span>
              <span className="animate-pulse">SIGNAL STRENGTH: 100%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}