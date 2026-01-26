"use client";

import { useState, useEffect, useRef } from 'react';

export function InteractiveTerminal() {
  const [output, setOutput] = useState<string[]>([
    "Initializing Kormind dev environment...",
    "Loaded ecosystem v2.0",
    "Type 'help' for available commands"
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const commands: Record<string, string> = {
    help: "Available commands: build, deploy, contact, stack",
    build: "Building next-gen product... DONE (0.4s)",
    deploy: "Deploying to production... SUCCESS https://your-app.com",
    contact: "Opening communication channels... WhatsApp/Meet ready.",
    stack: "Next.js, TypeScript, Node.js, Python, AWS",
    clear: "CLEAR"
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      let response = commands[cmd] || `Command not found: ${cmd}`;
      
      if (cmd === 'clear') {
        setOutput(["Type 'help' for available commands"]);
      } else {
        setOutput(prev => [...prev, `> ${input}`, response]);
      }
      
      setInput("");
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <div 
      className="glass-card w-full max-w-md h-[280px] flex flex-col rounded-2xl overflow-hidden font-mono text-xs md:text-sm shadow-2xl border border-primary/20 bg-black/80 backdrop-blur-xl"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="text-content-gray/60 text-xs">kormind-shell — zsh</div>
      </div>

      {/* Terminal Body */}
      <div 
        ref={containerRef}
        className="flex-1 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
        <div className="flex flex-col gap-2 font-mono">
          {output.map((line, i) => (
            <div key={i} className={`${line.startsWith('>') ? 'text-content-gray mt-2' : line.includes('SUCCESS') || line.includes('DONE') ? 'text-green-400' : 'text-primary/90'}`}>
              {line}
            </div>
          ))}
          
          <div className="flex items-center gap-2 mt-2">
            <span className="text-green-500">➜</span>
            <span className="text-blue-400">~</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-transparent border-none outline-none text-heading-white flex-1 focus:ring-0 p-0"
              autoFocus
            />
          </div>

        </div>
      </div>
    </div>
  );
}
