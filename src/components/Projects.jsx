const projects = [
  {
    title: "Finote App",
    desc: "A modern finance tracking UI with charts and analytics.",
    tech: "React • Tailwind"
  },
  {
    title: "Startup Pitch Platform",
    desc: "A platform for startups to pitch ideas and connect.",
    tech: "Next.js • UI/UX"
  },
  {
    title: "Developer Portfolio",
    desc: "Personal portfolio website with dark UI.",
    tech: "React • Tailwind"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="px-8 py-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-semibold mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition"
            >
              <h3 className="text-xl font-medium mb-2">{p.title}</h3>
              <p className="text-slate-400 text-sm mb-4">{p.desc}</p>
              <span className="text-xs text-slate-500">{p.tech}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
