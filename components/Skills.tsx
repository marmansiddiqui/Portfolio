
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <div className="space-y-12">
      {SKILLS.map((category) => (
        <div key={category.title}>
          <h3 className="text-2xl font-bold text-center mb-8">{category.title}</h3>
          <div className="flex flex-wrap justify-center gap-8">
            {category.skills.map((skill) => (
              <div
                key={skill.name}
                className="group flex flex-col items-center p-4 w-36 h-36 justify-center text-center bg-light-card dark:bg-dark-card/60 dark:backdrop-blur-lg border border-gray-200 dark:border-primary/20 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:dark:border-primary/70 cursor-pointer"
              >
                <div className="text-primary h-12 w-12 mb-3 transition-transform duration-300 group-hover:scale-125">
                  {skill.icon}
                </div>
                <span className="font-semibold text-sm">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Skills;