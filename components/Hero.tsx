import React, { useState, useEffect } from 'react';
import AnimatedCube from './AnimatedCube';
import { smoothScrollTo } from './Header';

const Hero: React.FC = () => {
  const fullTitle = "Digital Marketer | Web Coder | Web & WordPress Developer | Meta & Google Ads Expert";
  const [typedTitle, setTypedTitle] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i < fullTitle.length) {
          setTypedTitle(prev => prev + fullTitle.charAt(i));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 50);
      
      return () => clearInterval(interval);
    }, 800);

    return () => clearTimeout(timeout);
  }, []);

  const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    smoothScrollTo(targetId, 800);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-light-bg dark:bg-dark-bg">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/5 to-secondary/10"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="text-center lg:text-left lg:w-1/2 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              <span className="block text-gray-500 dark:text-gray-400">Hi, I'm</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mt-2">
                Muhammad Arman
              </span>
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-xl mx-auto lg:mx-0 font-semibold min-h-[56px] sm:min-h-[28px]">
              {typedTitle}
              <span className="inline-block align-middle w-0.5 h-6 sm:h-7 bg-current animate-blink-caret" aria-hidden="true"></span>
            </p>
             <p className="mt-4 text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto lg:mx-0">
              Helping brands grow through creative marketing and web innovation.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                onClick={(e) => handleScrollClick(e, '#projects')}
                className="px-6 py-3 bg-primary text-dark-bg font-bold rounded-lg shadow-lg hover:shadow-glow-primary transition-all duration-300 transform hover:scale-105"
              >
                View My Work
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScrollClick(e, '#contact')}
                className="px-6 py-3 bg-transparent text-gray-200 font-semibold rounded-lg border-2 border-primary/50 hover:bg-primary hover:text-dark-bg hover:border-primary transition-all duration-300 transform hover:scale-105"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center items-center">
             <AnimatedCube />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;