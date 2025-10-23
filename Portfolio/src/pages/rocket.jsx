import { useEffect, useState } from "react";
import RocketImg from "../assets/rocket.png"; // Replace with your rocket image

export default function Animation() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Adjust speed factor to make it move slower
  const speed = 0.3;

  return (
    <div
      className="absolute w-24 h-24"
      style={{
        transform: `translateY(${scrollY * speed}px)`,
        transition: "transform 0.1s linear",
      }}
    >
      <img src={RocketImg} alt="Rocket" className="w-full h-full" />
    </div>
  );
}
