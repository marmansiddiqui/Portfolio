
import React, { useRef, useEffect, useState } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: '0px',
        threshold: 0.1
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <section id={id} className="py-20 sm:py-28 scroll-mt-20" ref={ref}>
      <div className={`container mx-auto px-4 sm:px-6 lg:px-8 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className={`${isVisible ? 'animate-fade-in-up' : ''}`}>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
                <span className="text-primary">{title.split(' ')[0]}</span> {title.split(' ').slice(1).join(' ')}
            </h2>
            {children}
        </div>
      </div>
    </section>
  );
};

export default Section;