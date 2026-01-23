export function Navbar() {
  return (
    <nav className="relative z-10 max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 border-2 border-primary rotate-45 flex items-center justify-center">
          <div className="w-1 h-1 bg-primary"></div>
        </div>
        <span className="text-2xl font-semibold tracking-tighter text-heading-white">Kormind</span>
      </div>
    </nav>
  );
}
