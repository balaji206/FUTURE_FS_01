import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Education() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const milestones = [
    {
      year: "2020",
      title: "High School",
      description: "Graduated with distinction in Science.",
    },
    {
      year: "2023",
      title: "Bachelor of Computer Science",
      description: "Specialized in Fullstack Web Development.",
    },
    {
      year: "2025",
      title: "Internship @ Tech Company",
      description: "Worked as a Fullstack Developer Intern.",
    },
  ];

  return (
    <section id="education" className="min-h-screen pt-28 px-6 bg-gray-100">
      <h2
        className="text-3xl font-bold mb-12 text-center text-gray-800"
        data-aos="zoom-in"
      >
        Education Timeline 🎓
      </h2>

      <div className="relative border-l-4 border-cyan-500 max-w-3xl mx-auto">
        {milestones.map((item, index) => (
          <div
            key={index}
            className="mb-10 ml-6"
            data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
          >
            <div className="absolute w-4 h-4 bg-cyan-500 rounded-full -left-2.5 border border-white"></div>
            <h3 className="text-xl font-semibold text-gray-800">{item.year}</h3>
            <p className="text-cyan-600 font-medium">{item.title}</p>
            <p className="text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
