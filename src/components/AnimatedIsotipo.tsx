"use client";

export function AnimatedIsotipo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes orbit1 {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes orbit2 {
            from { transform: rotate(0deg); }
            to { transform: rotate(-360deg); }
          }
          
          @keyframes orbit3 {
            from { transform: rotate(60deg); }
            to { transform: rotate(420deg); }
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
            animation: orbit1 8s linear infinite;
            transform-origin: center;
          }
          
          .isotipo-orbit2 {
            animation: orbit2 6s linear infinite;
            transform-origin: center;
          }
          
          .isotipo-orbit3 {
            animation: orbit3 7s linear infinite;
            transform-origin: center;
          }
          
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
        
        {/* Orbit 1 - Horizontal circle */}
        <g className="isotipo-orbit1">
          <ellipse cx="16" cy="16" rx="14" ry="14" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" filter="url(#isotipo-glow)" />
          <circle cx="30" cy="16" r="1.5" fill="currentColor" opacity="0.8" />
        </g>
        
        {/* Orbit 2 - Tilted ellipse */}
        <g className="isotipo-orbit2">
          <ellipse cx="16" cy="16" rx="14" ry="5" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" filter="url(#isotipo-glow)" />
          <circle cx="30" cy="16" r="1.5" fill="currentColor" opacity="0.8" />
        </g>
        
        {/* Orbit 3 - Another tilted ellipse */}
        <g className="isotipo-orbit3">
          <ellipse cx="16" cy="16" rx="14" ry="5" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" filter="url(#isotipo-glow)" />
          <circle cx="30" cy="16" r="1.5" fill="currentColor" opacity="0.8" />
        </g>
        
        {/* Nucleus - Center dot with pulse */}
        <g className="isotipo-nucleus">
          <circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.9" filter="url(#isotipo-glow)" />
        </g>
      </svg>
    </div>
  );
}

