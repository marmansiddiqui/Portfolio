
import React from 'react';
import { EXPERIENCES, EDUCATIONS, SKILLS } from '../constants';
import { BriefcaseIcon, AcademicCapIcon } from './icons/AboutIcons';

const Resume: React.FC = () => {
    const allSkills = SKILLS.flatMap(category => category.skills.map(skill => skill.name));

    return (
        <div className="max-w-4xl mx-auto bg-light-card dark:bg-dark-card/60 dark:backdrop-blur-lg border dark:border-primary/20 p-8 sm:p-12 rounded-lg shadow-lg">
            <header className="text-center border-b border-gray-300 dark:border-gray-700 pb-6 mb-8">
                <h1 className="text-4xl font-bold text-primary">Muhammad Arman</h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">
                    Digital Marketer | Web Coder | Web & WordPress Developer
                </p>
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-4 text-sm text-gray-500 dark:text-gray-400">
                    <a href="tel:+923302059144" className="hover:text-primary">+92 330 2059144</a>
                    <span className="hidden sm:inline">&bull;</span>
                    <a href="mailto:armanrizwan1920@gmail.com" className="hover:text-primary">armanrizwan1920@gmail.com</a>
                    <span className="hidden sm:inline">&bull;</span>
                    <a href="https://github.com/marmansiddiqui" target="_blank" rel="noopener noreferrer" className="hover:text-primary">GitHub</a>
                </div>
            </header>

            <section className="mb-8">
                <h2 className="text-2xl font-bold border-b-2 border-primary pb-2 mb-4">Summary</h2>
                <p className="text-gray-600 dark:text-gray-300">
                    A passionate and certified Digital Marketer and Web Coder specializing in growing brands through creative marketing, online campaigns, and custom website development. Aims to help businesses establish a strong online presence and achieve their full potential.
                </p>
            </section>
            
            <section className="mb-8">
                <h2 className="text-2xl font-bold border-b-2 border-primary pb-2 mb-4 flex items-center gap-3">
                    <BriefcaseIcon size={28} />
                    <span>Experience</span>
                </h2>
                {EXPERIENCES.map((exp, index) => (
                    <div key={index} className="mb-6">
                        <h3 className="text-xl font-semibold">{exp.role}</h3>
                        <p className="font-medium text-primary">{exp.company}</p>
                        <p className="mt-2 text-gray-600 dark:text-gray-300">{exp.description}</p>
                    </div>
                ))}
            </section>
            
            <section className="mb-8">
                <h2 className="text-2xl font-bold border-b-2 border-primary pb-2 mb-4 flex items-center gap-3">
                    <AcademicCapIcon size={28} />
                    <span>Education & Certifications</span>
                </h2>
                {EDUCATIONS.map((edu, index) => (
                    <div key={index} className="mb-6">
                        <h3 className="text-xl font-semibold">{edu.degree}</h3>
                        <p className="font-medium text-primary">{edu.institution}</p>
                        <p className="mt-2 text-gray-600 dark:text-gray-300">{edu.description}</p>
                    </div>
                ))}
            </section>
            
            <section className="mb-8">
                <h2 className="text-2xl font-bold border-b-2 border-primary pb-2 mb-4">Skills</h2>
                <div className="flex flex-wrap gap-2">
                    {allSkills.map(skill => (
                         <span key={skill} className="px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                            {skill}
                        </span>
                    ))}
                </div>
            </section>

            <div className="text-center mt-12">
                <a
                    href="#contact"
                    className="inline-block px-8 py-3 bg-primary text-dark-bg font-bold rounded-lg shadow-lg hover:shadow-glow-primary transition-all duration-300 transform hover:scale-105"
                >
                    Request Full Resume
                </a>
            </div>
        </div>
    );
};

export default Resume;
