import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Section from './components/Section';
import Blog from './components/Blog';

const App: React.FC = () => {
  return (
    <div className="bg-light-bg dark:bg-dark-bg text-gray-800 dark:text-gray-200 min-h-screen font-sans transition-colors duration-300">
      <Header />
      <main>
        <Hero />
        <Section id="about" title="About Me">
          <About />
        </Section>
        <Section id="projects" title="My Projects">
          <Projects />
        </Section>
        <Section id="skills" title="Skills & Expertise">
          <Skills />
        </Section>
        <Section id="blog" title="My Blog">
            <Blog />
        </Section>
        <Section id="resume" title="My Resume">
          <Resume />
        </Section>
        <Section id="contact" title="Get In Touch">
          <Contact />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;