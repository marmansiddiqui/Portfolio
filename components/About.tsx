import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
      <div className="flex-shrink-0 w-full md:w-1/3 flex flex-col items-center">
        <img
          src="https://picsum.photos/seed/arman-profile/400/400"
          alt="Muhammad Arman"
          className="w-48 h-48 rounded-full object-cover shadow-lg border-4 border-primary/50"
        />
      </div>
      <div className="md:w-2/3 text-center md:text-left">
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          I’m Muhammad Arman, a passionate Digital Marketer and Web Coder with a certification in Digital Marketing from AppTag. I specialize in helping brands grow through creative marketing strategies, powerful online campaigns, and custom website development. I manage Social Media Marketing, Meta Ads, Google Ads, Email Marketing, and develop Websites using modern frameworks and WordPress. My goal is to help individuals and businesses establish a strong online presence and reach their full potential.
        </p>
        <a href="#resume" className="inline-block mt-8 px-6 py-3 bg-primary text-dark-bg font-bold rounded-lg shadow-lg hover:shadow-glow-primary transition-all duration-300 transform hover:scale-105">
          View Full Resume
        </a>
      </div>
    </div>
  );
};

export default About;