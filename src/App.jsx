import { useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Projects from "./components/Projects";
import ProjectPage from "./components/ProjectPage";
import Skills from "./components/Skills";
import Involvement from "./components/Involvement";
import Contact from "./components/Contact";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Involvement />
      <Education />
      <Contact />
    </>
  );
}

function App() {
  const slug = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">{slug ? <ProjectPage slug={slug} /> : <Home />}</main>
    </>
  );
}

export default App;
