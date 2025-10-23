import { useRef } from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaGithub } from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiFigma,
  SiVercel,
  SiNetlify,
} from "react-icons/si";

const icons = [
  { id: 1, icon: <FaReact className="text-blue-500" size={40} /> },
  { id: 2, icon: <SiTailwindcss className="text-cyan-500" size={40} /> },
  { id: 3, icon: <FaNodeJs className="text-green-600" size={40} /> },
  { id: 4, icon: <SiMongodb className="text-green-700" size={40} /> },
  { id: 5, icon: <SiFigma className="text-pink-500" size={40} /> },
  { id: 6, icon: <FaGithub className="text-gray-800" size={40} /> },
  { id: 7, icon: <SiVercel className="text-black" size={40} /> },
  { id: 8, icon: <SiNetlify className="text-teal-500" size={40} /> },
];

function AnimatedIconBox() {
  const containerRef = useRef(null);

  return (
    <div
      ref={containerRef}
      className="relative w-72 h-72 bg-white shadow-xl border-4 border-gray-200 rounded-2xl overflow-hidden"
    >
      {icons.map((item, index) => (
        <motion.div
          key={item.id}
          className="absolute cursor-grab active:cursor-grabbing"
          drag
          dragConstraints={containerRef}
          dragElastic={0.1}
          dragTransition={{
            bounceStiffness: 600,
            bounceDamping: 20,
          }}
          initial={{
            x: Math.random() * 200,
            y: Math.random() * 200,
            rotate: 0,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {item.icon}
        </motion.div>
      ))}
    </div>
  );
}

export default AnimatedIconBox;
