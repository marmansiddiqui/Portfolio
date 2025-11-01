
import React from 'react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './icons/SocialIcons';

const Contact: React.FC = () => {
    return (
        <div className="max-w-lg mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Let's Connect</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
                I'm currently open to new opportunities and collaborations. Feel free to reach out via email or connect with me on social media.
            </p>
             <div className="space-y-4 text-lg">
                <p className="font-semibold">
                    Email: <a href="mailto:armanrizwan1920@gmail.com" className="text-primary hover:underline">armanrizwan1920@gmail.com</a>
                </p>
                <p className="font-semibold">
                    Phone: <a href="tel:+923302059144" className="text-primary hover:underline">+92 330 2059144</a>
                </p>
            </div>
            <div className="flex justify-center items-center space-x-6 mt-10">
                <a href="https://github.com/marmansiddiqui" target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-all duration-300 transform hover:scale-110"><GithubIcon /></a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-all duration-300 transform hover:scale-110"><LinkedinIcon /></a>
                <a href="https://www.instagram.com/muhammad_arman_siddiqui" target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-primary transition-all duration-300 transform hover:scale-110"><InstagramIcon /></a>
            </div>
        </div>
    );
};

export default Contact;
