
export function ProjectCard({ title, description, revenue, type, tags, url }: {
  title: string;
  description: string;
  revenue?: string;
  type?: string;
  tags?: string[];
  url: string;
}) {
  return (
    <div className="bg-card-dark border border-border-dark p-8 rounded-2xl card-hover">
      <h3 className="text-xl font-medium mb-2 text-heading-white">{title}</h3>
      <p className="text-content-gray/80 text-sm mb-6">{description}</p>
      <div className="flex flex-wrap gap-2 mb-8">
        {revenue && (
          <span className="px-3 py-1 bg-primary/5 border border-primary/20 text-[10px] uppercase tracking-wider rounded text-primary">{revenue}</span>
        )}
        {type && (
          <span className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase tracking-wider rounded text-heading-white">{type}</span>
        )}
        {tags?.map((tag) => (
          <span key={tag} className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase tracking-wider rounded text-heading-white">{tag}</span>
        ))}
      </div>
      <button className="flex items-center gap-2 text-sm text-primary font-medium border-b border-transparent hover:border-primary transition-all">
        Visit <span className="material-symbols-outlined text-sm">arrow_outward</span>
      </button>
    </div>
  );
}
