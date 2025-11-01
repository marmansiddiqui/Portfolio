
import React from 'react';

const AnimatedCube: React.FC = () => {
  return (
    <div className="w-64 h-64 sm:w-80 sm:h-80 [perspective:1000px]">
      <div className="relative w-full h-full animate-spin-slow" style={{ transformStyle: 'preserve-3d' }}>
        <div className="absolute w-full h-full border-2 border-primary bg-primary/10" style={{ transform: 'rotateY(0deg) translateZ(128px)' }}></div>
        <div className="absolute w-full h-full border-2 border-primary bg-primary/10" style={{ transform: 'rotateY(90deg) translateZ(128px)' }}></div>
        <div className="absolute w-full h-full border-2 border-primary bg-primary/10" style={{ transform: 'rotateY(180deg) translateZ(128px)' }}></div>
        <div className="absolute w-full h-full border-2 border-primary bg-primary/10" style={{ transform: 'rotateY(-90deg) translateZ(128px)' }}></div>
        <div className="absolute w-full h-full border-2 border-primary bg-primary/10" style={{ transform: 'rotateX(90deg) translateZ(128px)' }}></div>
        <div className="absolute w-full h-full border-2 border-primary bg-primary/10" style={{ transform: 'rotateX(-90deg) translateZ(128px)' }}></div>
      </div>
    </div>
  );
};

export default AnimatedCube;