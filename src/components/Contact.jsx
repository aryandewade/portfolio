import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="px-8 py-24">
      <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-10">
        <h2 className="text-4xl font-semibold mb-4">Get in Touch</h2>
        <p className="text-slate-400 mb-8">
          I’m open to internships, collaborations, and learning opportunities.
        </p>

        <div className="space-y-4 text-slate-300">
          <p className="flex items-center gap-3"><FaEnvelope /> your@email.com</p>
          <p className="flex items-center gap-3"><FaGithub /> github.com/aryandewade</p>
          <p className="flex items-center gap-3"><FaLinkedin /> linkedin.com/in/aryandewade</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
