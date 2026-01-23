export function ServiceItem({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="group flex items-center justify-between p-6 border-b border-border-dark hover:bg-white/5 transition-all">
      <div className="flex items-center gap-6">
        <span className="material-symbols-outlined text-primary/60 group-hover:text-primary text-2xl transition-colors">{icon}</span>
        <div>
          <h4 className="font-medium text-heading-white text-lg">{title}</h4>
          <p className="text-sm text-content-gray/80">{description}</p>
        </div>
      </div>
    </div>
  );
}
