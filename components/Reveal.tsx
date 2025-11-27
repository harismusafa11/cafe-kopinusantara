import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  effect?: 'fade-up' | 'fade-left' | 'fade-right' | 'zoom-in';
  delay?: number; // in ms
  duration?: number; // in ms
}

const Reveal: React.FC<RevealProps> = ({ 
  children, 
  className = "", 
  effect = 'fade-up',
  delay = 0,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Only animate once
        }
      },
      {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px' 
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const getAnimationClass = () => {
    switch (effect) {
      case 'fade-up': return 'animate-fade-in-up';
      case 'fade-left': return 'animate-fade-in-left';
      case 'fade-right': return 'animate-fade-in-right';
      case 'zoom-in': return 'animate-zoom-in';
      default: return 'animate-fade-in-up';
    }
  };

  const delayStyle = delay > 0 ? { animationDelay: `${delay}ms` } : {};

  return (
    <div 
      ref={ref} 
      className={`${className} ${isVisible ? getAnimationClass() : 'opacity-0'}`}
      style={delayStyle}
    >
      {children}
    </div>
  );
};

export default Reveal;