"use client";

export function AnimatedIsotipo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes electron-travel {
            0% { offset-distance: 0%; }
            100% { offset-distance: 100%; }
          }
          
          @keyframes pulse {
            0%, 100% { 
              transform: scale(1);
              opacity: 0.9;
            }
            50% { 
              transform: scale(1.15);
              opacity: 1;
            }
          }
          
          .isotipo-orbit1 {
            transform: rotate(0deg);
            transform-origin: center;
          }
          
          .isotipo-orbit2 {
            transform: rotate(60deg);
            transform-origin: center;
          }
          
          .isotipo-orbit3 {
            transform: rotate(120deg);
            transform-origin: center;
          }
          
          .isotipo-electron {
            offset-path: path('M30 16 A14 5 0 1 1 2 16 A14 5 0 1 1 30 16');
            animation: electron-travel 8s linear infinite;
          }

          .isotipo-electron.delay-1 { animation-delay: -2.7s; }
          .isotipo-electron.delay-2 { animation-delay: -5.4s; }
          
          .isotipo-nucleus {
            animation: pulse 2s ease-in-out infinite;
            transform-origin: center;
          }
        `
      }} />
      
      <svg className="w-full h-full text-primary" viewBox="0 0 32 32" style={{ overflow: 'visible' }}>
        <defs>
          <filter id="isotipo-glow">
            <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Orbit 1 - 0 degrees */}
        <g className="isotipo-orbit1">
          <ellipse cx="16" cy="16" rx="14" ry="5" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
          <circle r="1.5" fill="currentColor" opacity="0.6" className="isotipo-electron" />
        </g>
        
        {/* Orbit 2 - 60 degrees */}
        <g className="isotipo-orbit2">
          <ellipse cx="16" cy="16" rx="14" ry="5" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.65" />
          <circle r="1.5" fill="currentColor" opacity="0.75" className="isotipo-electron delay-1" />
        </g>
        
        {/* Orbit 3 - 120 degrees */}
        <g className="isotipo-orbit3">
          <ellipse cx="16" cy="16" rx="14" ry="5" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.8" />
          <circle r="1.5" fill="currentColor" opacity="0.9" className="isotipo-electron delay-2" />
        </g>
        
        {/* Nucleus - Center dot with pulse */}
        <g className="isotipo-nucleus">
          <circle cx="16" cy="16" r="2.5" fill="currentColor" opacity="1" filter="url(#isotipo-glow)" />
        </g>
      </svg>
    </div>
  );
}

