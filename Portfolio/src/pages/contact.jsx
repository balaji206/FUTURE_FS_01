import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { Player } from '@lottiefiles/react-lottie-player';
import Gif from '../assets/Animation - 1750610422075.json';
import AOS from 'aos';
import 'aos/dist/aos.css';

// function Contact() {
//   const formRef = useRef();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });
//   }, []);

//   const handleChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     emailjs
//       .sendForm(
//         "service_lxixy36",    // EmailJS service ID
//         "template_rszs0nv",   // EmailJS template ID
//         formRef.current,
//         "bF7Dw0A_9GUW86d8a"   // EmailJS public key
//       )
//       .then(
//         () => {
//           alert("Message sent! ✅");
//           setFormData({ name: "", email: "", message: "" });
//         },
//         (error) => {
//           alert("Failed to send ❌. Try again.");
//           console.error(error.text);
//         }
//       );
//   };

//   return (
//     <section id="contact" className="min-h-screen pt-28 px-6 bg-gray-200">
//       <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 items-start justify-between">
        
//         {/* Left Form Section with animation */}
//         <div className="w-full md:w-1/2" data-aos="fade-right">
//           <h2 className="text-3xl font-bold mb-6 text-gray-800">Contact Me</h2>
//           <form
//             ref={formRef}
//             onSubmit={handleSubmit}
//             className="space-y-5 text-sm"
//           >
//             <div>
//               <label htmlFor="name" className="block mb-1 text-gray-700 font-medium">
//                 Name
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 id="name"
//                 required
//                 value={formData.name}
//                 onChange={handleChange}
//                 className="w-90 px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
//                 placeholder="Your Name"
//               />
//             </div>

//             <div>
//               <label htmlFor="email" className="block mb-1 text-gray-700 font-medium">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 id="email"
//                 required
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="w-90 px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
//                 placeholder="your@email.com"
//               />
//             </div>

//             <div>
//               <label htmlFor="message" className="block mb-1 text-gray-700 font-medium">
//                 Message
//               </label>
//               <textarea
//                 name="message"
//                 id="message"
//                 required
//                 rows="4"
//                 value={formData.message}
//                 onChange={handleChange}
//                 className="w-90 px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
//                 placeholder="Write your message..."
//               ></textarea>
//             </div>

//             <button
//               type="submit"
//               className="bg-cyan-600 text-white px-5 py-2 rounded-full hover:bg-cyan-700 transition"
//             >
//               Send Message
//             </button>
//           </form>
//         </div>

//         {/* Right Animation Section with fade-left */}
//         <div className="hidden md:flex w-full md:w-1/2 justify-center items-center" data-aos="fade-left">
//           <Player
//             autoplay
//             loop
//             src={Gif}
//             style={{ height: '300px', width: '300px' }}
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;



// NOTE: External dependencies (emailjs, Player, AOS, and local asset 'Gif')
// remain commented or mocked out to prevent compilation errors in this environment.
// The component is self-contained and uses simulated submission logic.

// --- Icon Replacements (Inline SVG for Paper Plane) ---
const PaperPlaneIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
        <path d="M498.1 5.6c10.1 6.1 19.4 15.2 21.6 25.1c1.5 6.8-.7 13.9-6.3 19.3L156.4 445.6c-4.2 4-9.6 6.3-15.1 7.1c-8.9 1.2-17.7-1.1-24.8-6.9L.1 216.5C-1.8 209.6 .8 202.2 6 197.8L389.2 11.2c5.3-4.5 12.1-6.6 18.8-5.7c9.5 1.3 18 6.5 24.3 14.5L498.1 5.6zM153.2 248.3L3.1 465.9c-2.4 2.3-4.1 5.3-4.4 8.7c-1.3 11.7 8.6 21.1 20.3 19.8c3.2-.4 6.2-2.1 8.5-4.4L156.4 366.5c4.7-4.7 6.4-11.2 4.7-17.6s-6.9-11.2-13.3-12.9l-34.6-9.7c-5.8-1.7-11.4-1-16.6 2.1zM480 392c0 30.9-16.7 59.9-45.7 75.8L281.4 496.3c-23.7 12.8-50.5 12.8-74.2 0L57.7 467.8C28.7 451.9 12 422.9 12 392c0-34.9 21.4-65.7 53-78.7L189.7 266c5.8-2.3 11.5-3.4 17.2-3.4c6.1 0 12.2 1.3 17.8 3.8l164.8 69.1C444.6 341.2 480 366 480 392z"/>
    </svg>
);

// Envelope Icon (for Lottie Placeholder)
const EnvelopeIconLarge = ({ className = "text-indigo-400" }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" height={128} width={128} fill="currentColor">
        <path d="M64 112c-8.8 0-16 7.2-16 16v22.1L220.5 291.7c7.9 6.2 19.1 6.2 27 0L464 150.1V128c0-8.8-7.2-16-16-16H64zM480 306.6V160L266.8 327.6c-7.9 6.2-19.1 6.2-27 0L32 160v146.6C32 321.7 42.3 332 55.4 332H456.6c13.1 0 23.4-10.3 23.4-23.4zM0 128C0 92.7 28.7 64 64 64H448c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z"/>
    </svg>
);


// --- Custom Message Toast Component (Replaces alert()) ---
const MessageToast = ({ message, type, onClose }) => {
    if (!message) return null;

    const baseClasses = "fixed bottom-5 right-5 p-4 rounded-xl shadow-2xl transition-all duration-300 transform z-50 max-w-sm font-inter";
    const successClasses = "bg-green-600 text-white";
    const errorClasses = "bg-red-600 text-white";

    return (
        <div className={`${baseClasses} ${type === 'success' ? successClasses : errorClasses}`}>
            <div className="flex justify-between items-start">
                <span className="font-medium">{message}</span>
                <button onClick={onClose} className="ml-4 font-bold text-xl leading-none opacity-80 hover:opacity-100 transition">
                    &times;
                </button>
            </div>
        </div>
    );
};

// --- Mock Animation Placeholder Component (Replaces Lottie Player) ---
const AnimationPlaceholder = () => (
    // Dark Theme Styling
    <div className="flex flex-col items-center justify-center p-8 border border-indigo-500/50 rounded-2xl bg-gray-900/50 h-[350px] w-full max-w-[350px] shadow-inner">
        <EnvelopeIconLarge className="text-indigo-400 animate-pulse transition duration-1000" />
        <p className="text-sm text-gray-400 mt-4 text-center">
            Animation Placeholder (Lottie Player Mock)
        </p>
    </div>
);


// --- Contact Component (App) ---
export default function App() {
    const formRef = useRef();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState({ message: "", type: "" });

    // Mock useEffect for AOS initialization (AOS itself is removed)
    useEffect(() => {
        if (toast.message) {
            const timer = setTimeout(() => {
                setToast({ message: "", type: "" });
            }, 4000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    // --- Cleaned-up, Mock Submission Handler (Represents emailjs logic) ---
    const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_lxixy36",    // EmailJS service ID
        "template_rszs0nv",   // EmailJS template ID
        formRef.current,
        "bF7Dw0A_9GUW86d8a"   // EmailJS public key
      )
      .then(
        () => {
          alert("Message sent! ✅");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          alert("Failed to send ❌. Try again.");
          console.error(error.text);
        }
      );
  };

    return (
        // Dark Theme: bg-gray-950, text-gray-200
        <section id="contact" className="min-h-screen py-28 px-4 sm:px-6 bg-black font-inter text-gray-200">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center md:items-start justify-between">

                {/* Left Form Section */}
                {/* Dark Theme Card: bg-gray-800/50, border-gray-700/50, shadow-2xl */}
                <div className="w-full md:w-1/3 p-4 md:p-5 bg-gray-800/50 rounded-2xl border border-gray-700/50 shadow-2xl transition-all">
                    {/* Accent Color: text-indigo-400 */}
                    <h2 className="text-4xl font-extrabold mb-8 text-indigo-400 tracking-wide border-b border-indigo-400/20 pb-3">
                        Get In Touch
                    </h2>
                    <form
                        ref={formRef}
                        onSubmit={handleSubmit}
                        className="space-y-6 text-base"
                    >
                        <div>
                            {/* Label color: text-indigo-200 */}
                            <label htmlFor="name" className="block mb-2 text-indigo-200 font-medium">
                                Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                // Input Styling (Dark Theme)
                                className="w-full px-4 py-2 border border-gray-700 rounded-lg bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                                placeholder="Your Full Name"
                            />
                        </div>

                        <div>
                            {/* Label color: text-indigo-200 */}
                            <label htmlFor="email" className="block mb-2 text-indigo-200 font-medium">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                // Input Styling (Dark Theme)
                                className="w-full px-4 py-2 border border-gray-700 rounded-lg bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                                placeholder="your@email.com"
                            />
                        </div>

                        <div>
                            {/* Label color: text-indigo-200 */}
                            <label htmlFor="message" className="block mb-2 text-indigo-200 font-medium">
                                Message
                            </label>
                            <textarea
                                name="message"
                                id="message"
                                required
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                // Input Styling (Dark Theme)
                                className="w-full px-4 py-2 border border-gray-700 rounded-lg bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 resize-none"
                                placeholder="I'd love to chat about..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            // Button Accent Color: bg-indigo-600
                            className="w-full flex items-center justify-center space-x-3 bg-indigo-600 text-white px-6 py-3 rounded-full font-bold uppercase text-sm tracking-wider hover:bg-indigo-700 transition duration-300 disabled:bg-gray-700 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/30 active:scale-[0.98]"
                        >
                            {loading ? (
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <PaperPlaneIcon />
                            )}
                            <span>{loading ? "Sending..." : "Send Message"}</span>
                        </button>
                    </form>
                </div>

                {/* Right Animation Section - Placeholder (Replaces Player) */}
                <div className="hidden md:flex w-full md:w-1/2 justify-center items-center" data-aos="fade-left">
          <Player
            autoplay
            loop
            src={Gif}
            style={{ height: '300px', width: '300px' }}
          />
        </div>
            </div>
            
            <MessageToast 
                message={toast.message} 
                type={toast.type} 
                onClose={() => setToast({ message: "", type: "" })} 
            />
        </section>
    );
}
