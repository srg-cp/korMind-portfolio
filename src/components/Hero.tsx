import { AnimatedIsotipo } from './AnimatedIsotipo';
import { InteractiveTerminal } from './InteractiveTerminal';

export function Hero({ hero }: { hero: any }) {
  return (
    <header className="relative z-10 max-w-7xl mx-auto px-6 min-h-screen flex flex-col justify-center">
      <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          <div className="flex items-center gap-4 mb-8">
            <AnimatedIsotipo className="w-16 h-16" />
            <span className="text-5xl font-bold tracking-tighter text-heading-white">Kormind</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-display italic font-light mb-8 leading-tight text-heading-white animate-fade-in-up">
            {hero.title_part1} <br /> {hero.title_part2_prefix} <span className="animate-gradient not-italic font-medium">{hero.title_part2}</span> {hero.title_part3}
          </h1>
          <p className="text-lg text-content-gray max-w-md mb-10 leading-relaxed animate-fade-in-up delay-200">
            {hero.description}
          </p>
          <a 
            className="cta-button inline-block px-8 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full text-sm font-semibold animate-fade-in-up delay-300" 
            href="#contact"
          >
            <span className="relative z-10">{hero.cta}</span>
          </a>
        </div>
        <div className="flex justify-end animate-fade-in delay-400 w-full">
          <InteractiveTerminal />
        </div>
      </div>
    </header>
  );
}

