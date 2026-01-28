const Hero = () => {
  return (
    <section className="min-h-screen flex items-center px-8 pt-32">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT */}
        <div>
          <p className="text-blue-400 mb-3">Hello! I'm</p>

          <h1 className="text-5xl font-bold leading-tight">
            Aru
          </h1>

          <h2 className="text-2xl mt-3 text-slate-400">
            Frontend Developer
          </h2>

          <p className="mt-6 max-w-lg text-slate-400">
            I build modern, minimal, and user-friendly web interfaces
            using React, Tailwind CSS, and JavaScript.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#contact"
              className="bg-blue-500 text-black px-6 py-3 rounded-lg font-medium"
            >
              Contact Me
            </a>

            <a
              href="#projects"
              className="border border-slate-700 px-6 py-3 rounded-lg text-slate-300"
            >
              View Projects
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hidden md:block">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-sm font-mono text-slate-300 shadow-xl">
            <p className="text-slate-500">// developer.js</p>
            <br />
            <span className="text-pink-400">const</span>{" "}
            <span className="text-blue-400">developer</span>{" "}
            = {"{"}
            <br />
            &nbsp;&nbsp;name: <span className="text-green-400">'Aru'</span>,<br />
            &nbsp;&nbsp;role: <span className="text-green-400">'Frontend Developer'</span>,<br />
            &nbsp;&nbsp;skills: [<span className="text-green-400">'React'</span>, <span className="text-green-400">'Tailwind'</span>, <span className="text-green-400">'JS'</span>],<br />
            &nbsp;&nbsp;learning: <span className="text-green-400">'Always'</span><br />
            {"}"}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
