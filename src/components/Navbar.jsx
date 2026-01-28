import { FiMoon } from "react-icons/fi";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-[#020617]/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-blue-400">Aru.</h1>

        <ul className="hidden md:flex gap-8 text-sm text-slate-300">
          <li><a href="#about" className="hover:text-white">About</a></li>
          <li><a href="#skills" className="hover:text-white">Skills</a></li>
          <li><a href="#projects" className="hover:text-white">Projects</a></li>
          <li><a href="#contact" className="hover:text-white">Contact</a></li>
        </ul>

        <div className="flex items-center gap-4">
          <FiMoon className="text-lg text-slate-400" />
          <a
            href="/resume.pdf"
            className="bg-blue-500 hover:bg-blue-600 text-black px-4 py-2 rounded-lg text-sm font-medium"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
