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
      const trimmedInput = input.trim();
      const parts = trimmedInput.split(' ');
      const cmd = parts[0].toLowerCase();
      let response = commands[cmd] || `Command not found: ${cmd}`;
      
      if (cmd === 'clear') {
        setOutput(["Type 'help' for available commands"]);
      } else {
        // Highlighting logic handled in rendering
        setOutput(prev => [...prev, `> ${trimmedInput}`, response]);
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
      className="w-full max-w-lg h-[320px] flex flex-col rounded-2xl overflow-hidden font-mono text-xs md:text-sm border border-white/10 bg-black/80 backdrop-blur-xl"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
        </div>
        <div className="text-content-gray/40 text-xs font-medium tracking-wide">kormind-shell</div>
      </div>

      {/* Terminal Body */}
      <div 
        ref={containerRef}
        className="flex-1 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
        <div className="flex flex-col gap-2 font-mono">
          {output.map((line, i) => {
            const isCommand = line.startsWith('>');
            return (
              <div key={i} className={`${isCommand ? 'text-white font-medium mt-2' : line.includes('SUCCESS') || line.includes('DONE') ? 'text-green-400' : 'text-primary/80'} break-all`}>
                {isCommand ? (
                  <>
                    <span className="text-green-500 mr-2">➜</span>
                    <span className="text-blue-400 mr-2">~</span>
                    {line.substring(2)}
                  </>
                ) : line}
              </div>
            );
          })}
          
          <div className="flex items-center gap-2 mt-2 relative">
            <span className="text-green-500">➜</span>
            <span className="text-blue-400">~</span>
            <div className="flex-1 relative flex items-center">
              {/* Visible Text + Cursor */}
              <div className="flex items-center pointer-events-none">
                <span className="text-heading-white">{input}</span>
                <span className="w-2 h-4 bg-white/70 animate-pulse ml-0.5"></span>
              </div>
              
              {/* Invisible Input for typing */}
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="absolute inset-0 w-full h-full opacity-0 cursor-text"
                autoFocus
                spellCheck="false"
                autoComplete="off"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
