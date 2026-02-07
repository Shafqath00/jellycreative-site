import React from 'react';

interface AbstractBackgroundProps {
  variant: 'orange' | 'yellow' | 'white' | 'black';
  pattern?: 'dots' | 'lines' | 'grid' | 'waves' | 'zigzag' | 'circles' | 'none';
  children: React.ReactNode;
  className?: string;
}

const AbstractBackground: React.FC<AbstractBackgroundProps> = ({
  variant,
  pattern = 'none',
  children,
  className = '',
}) => {
  const bgColors = {
    orange: 'bg-[#fe4d23]',
    yellow: 'bg-[#ffd026]',
    white: 'bg-white',
    black: 'bg-black',
  };

  const patterns = {
    dots: 'bg-pattern-dots',
    lines: 'bg-pattern-lines',
    grid: 'bg-pattern-grid',
    waves: 'bg-pattern-waves',
    zigzag: 'bg-pattern-zigzag',
    circles: 'bg-pattern-circles',
    none: '',
  };

  // Abstract shapes for visual interest
  const renderShapes = () => {
    if (variant === 'orange') {
      return (
        <>
          {/* Floating circles */}
          <div className="absolute top-10 left-[5%] w-32 h-32 rounded-full bg-black/10 blur-sm" />
          <div className="absolute top-[30%] right-[8%] w-48 h-48 rounded-full bg-yellow/30 blur-md" />
          <div className="absolute bottom-[15%] left-[15%] w-24 h-24 rounded-full bg-white/10 blur-sm" />
          <div className="absolute top-[60%] right-[20%] w-16 h-16 rounded-full bg-black/5" />
          
          {/* Geometric shapes */}
          <div className="absolute top-[20%] left-[10%] w-20 h-20 border-4 border-black/10 rotate-45" />
          <div className="absolute bottom-[25%] right-[12%] w-28 h-28 border-4 border-yellow/40 rounded-full" />
          
          {/* Abstract blobs */}
          <svg className="absolute top-[5%] right-[5%] w-64 h-64 opacity-20" viewBox="0 0 200 200">
            <path fill="#ffd026" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98,-19.2,95.8,-5.3C93.6,8.6,82.6,21.5,71.8,32.6C61,43.7,50.4,53,38.6,60.8C26.8,68.6,13.8,74.9,0.1,74.7C-13.6,74.5,-27.9,67.8,-40.3,59.1C-52.7,50.4,-63.2,39.7,-70.8,27.1C-78.4,14.5,-83.1,-0.1,-80.6,-13.6C-78.1,-27.1,-68.4,-39.5,-57.1,-48.3C-45.8,-57.1,-32.9,-62.3,-20.3,-65.8C-7.7,-69.3,4.6,-71.1,16.8,-72.6L44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
          
          <svg className="absolute bottom-[10%] left-[3%] w-48 h-48 opacity-15" viewBox="0 0 200 200">
            <path fill="white" d="M39.9,-65.7C52.8,-58.5,65.1,-49.6,73.6,-37.8C82.1,-26,86.8,-11.3,84.6,2.4C82.4,16.1,73.3,28.8,63.6,39.6C53.9,50.4,43.6,59.3,32.1,65.8C20.6,72.3,7.9,76.4,-4.2,75.2C-16.3,74,-28.8,67.5,-40.2,59.3C-51.6,51.1,-61.9,41.2,-69.3,29.3C-76.7,17.4,-81.2,3.5,-79.1,-9.3C-77,-22.1,-68.3,-33.8,-58.1,-42.6C-47.9,-51.4,-36.2,-57.3,-24.3,-64.1C-12.4,-70.9,-0.3,-78.6,11.2,-78.1L39.9,-65.7Z" transform="translate(100 100)" />
          </svg>
        </>
      );
    }
    
    if (variant === 'yellow') {
      return (
        <>
          {/* Floating elements */}
          <div className="absolute top-[15%] right-[10%] w-36 h-36 rounded-full bg-orange/20 blur-md" />
          <div className="absolute bottom-[20%] left-[8%] w-28 h-28 rounded-full bg-black/8" />
          <div className="absolute top-[50%] left-[20%] w-20 h-20 bg-white/20 rotate-12" />
          
          {/* Stars/sparkles */}
          <div className="absolute top-[8%] left-[15%] text-6xl opacity-20">✦</div>
          <div className="absolute bottom-[30%] right-[18%] text-5xl opacity-15">✦</div>
          <div className="absolute top-[40%] right-[5%] text-4xl opacity-20">★</div>
          
          {/* Geometric accents */}
          <div className="absolute top-[25%] right-[25%] w-16 h-16 border-4 border-orange/30 rotate-12" />
          <div className="absolute bottom-[15%] right-[8%] w-12 h-12 bg-orange/20 rounded-full" />
          
          {/* Abstract blob */}
          <svg className="absolute top-[5%] left-[5%] w-56 h-56 opacity-20" viewBox="0 0 200 200">
            <path fill="#fe4d23" d="M47.7,-73.2C62.8,-66.8,76.6,-56.3,84.3,-42.5C92,-28.7,93.6,-11.6,90.4,4.1C87.2,19.8,79.2,34.1,69.3,46.2C59.4,58.3,47.6,68.2,34.3,74.3C21,80.4,6.2,82.7,-7.8,81.1C-21.8,79.5,-35,74,-46.8,65.8C-58.6,57.6,-69,46.7,-75.8,33.7C-82.6,20.7,-85.8,5.6,-83.1,-8.4C-80.4,-22.4,-71.8,-35.3,-61.1,-45.3C-50.4,-55.3,-37.6,-62.4,-24.3,-66.8C-11,-71.2,2.8,-72.9,16.3,-74.3L47.7,-73.2Z" transform="translate(100 100)" />
          </svg>
          
          <svg className="absolute bottom-[5%] right-[3%] w-40 h-40 opacity-15" viewBox="0 0 200 200">
            <path fill="black" d="M41.3,-62.7C54.4,-55.6,66.6,-46.1,74.3,-33.8C82,-21.5,85.2,-6.4,82.4,7.4C79.6,21.2,70.8,33.8,60.6,44.2C50.4,54.6,38.8,62.8,26.1,68.1C13.4,73.4,-0.4,75.8,-13.8,73.6C-27.2,71.4,-40.2,64.6,-51.3,55.1C-62.4,45.6,-71.6,33.4,-76.2,19.6C-80.8,5.8,-80.8,-9.6,-75.4,-23.1C-70,-36.6,-59.2,-48.2,-46.8,-55.6C-34.4,-63,-20.4,-66.2,-6.3,-66.8L41.3,-62.7Z" transform="translate(100 100)" />
          </svg>
        </>
      );
    }
    
    if (variant === 'white') {
      return (
        <>
          {/* Subtle orange accents */}
          <div className="absolute top-[10%] left-[5%] w-24 h-24 rounded-full bg-orange/10 blur-sm" />
          <div className="absolute bottom-[15%] right-[10%] w-32 h-32 rounded-full bg-yellow/15 blur-md" />
          
          {/* Small geometric shapes */}
          <div className="absolute top-[30%] right-[15%] w-12 h-12 border-3 border-orange/20 rotate-45" />
          <div className="absolute bottom-[25%] left-[12%] w-8 h-8 bg-yellow/20 rounded-full" />
          
          {/* Dotted pattern overlay */}
          <div className="absolute inset-0 opacity-30">
            <svg width="100%" height="100%">
              <pattern id="small-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="#fe4d23" opacity="0.3" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#small-dots)" />
            </svg>
          </div>
        </>
      );
    }
    
    if (variant === 'black') {
      return (
        <>
          {/* Orange and yellow glows */}
          <div className="absolute top-[20%] left-[10%] w-48 h-48 rounded-full bg-orange/20 blur-3xl" />
          <div className="absolute bottom-[20%] right-[15%] w-56 h-56 rounded-full bg-yellow/15 blur-3xl" />
          
          {/* Subtle grid */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
              <pattern id="grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#ffd026" strokeWidth="0.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
        </>
      );
    }
    
    return null;
  };

  return (
    <div className={`relative ${bgColors[variant]} ${patterns[pattern]} ${className}`}>
      {/* Abstract shapes layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {renderShapes()}
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default AbstractBackground;
