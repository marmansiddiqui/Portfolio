
import React from 'react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './icons/SocialIcons';

const SOCIAL_LINKS = [
  { href: 'https://github.com/marmansiddiqui', icon: <GithubIcon />, label: 'GitHub' },
  { href: '#', icon: <LinkedinIcon />, label: 'LinkedIn' },
  { href: 'https://www.instagram.com/muhammad_arman_siddiqui', icon: <InstagramIcon />, label: 'Instagram' },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-light-card dark:bg-dark-bg/70 dark:backdrop-blur-lg border-t border-gray-200 dark:border-primary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} Muhammad Arman. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href === '#' ? '_self' : '_blank'}
                rel="noopener noreferrer"
                aria-label={link.label}
                className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;