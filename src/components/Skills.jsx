import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt
} from "react-icons/fa";
import { SiTailwindcss, SiCplusplus } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { name: "React", icon: <FaReact className="text-sky-400" /> },
  { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-400" /> },
  { name: "C++", icon: <SiCplusplus className="text-blue-400" /> },
  { name: "Git", icon: <FaGitAlt className="text-red-400" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="px-8 py-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-semibold mb-12">
          The Magic <span className="text-pink-500">Behind</span>
        </h2>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-5 py-3 bg-slate-900 border border-slate-800 rounded-xl"
            >
              <span className="text-xl">{skill.icon}</span>
              <span className="text-sm">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
