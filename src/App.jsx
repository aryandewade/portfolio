import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Background from "./components/Background.jsx";


function App() {
  return (
    <>
      <Background />
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
