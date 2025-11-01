
import React from 'react';
import { PROJECTS } from '../constants';
import type { Project } from '../types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    alert('This is a demo link to a project.');
  };

  return (
    <div className="group rounded-lg overflow-hidden bg-light-card dark:bg-dark-card/60 dark:backdrop-blur-lg border border-gray-200 dark:border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:dark:border-primary/70">
      <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover group-hover:opacity-80 transition-opacity" />
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <a
          href={project.link}
          onClick={handleLinkClick}
          className="inline-block mt-2 font-semibold text-primary hover:underline"
        >
          View Project &rarr;
        </a>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {PROJECTS.map((project, index) => (
        <ProjectCard key={index} project={project} />
      ))}
    </div>
  );
};

export default Projects;