export function TeamMemberCard({ name, role, description, imageUrl, initials }: {
  name: string;
  role: string;
  description: string;
  imageUrl?: string;
  initials?: string;
}) {
  return (
    <div className="bg-card-dark border border-border-dark p-10 rounded-3xl text-center card-hover">
      {imageUrl ? (
        <img alt={name} className="w-24 h-24 rounded-full mx-auto mb-6 border-2 border-primary/20 shadow-lg" src={imageUrl} />
      ) : (
        <div className="w-24 h-24 bg-zinc-800 rounded-full mx-auto mb-6 border-2 border-primary/20 flex items-center justify-center text-2xl font-bold text-heading-white">
          {initials}
        </div>
      )}
      <h4 className="text-xl font-medium mb-1 text-heading-white">{name}</h4>
      <p className="text-primary text-xs font-bold uppercase tracking-wider mb-4">{role}</p>
      <p className="text-content-gray text-sm leading-relaxed">{description}</p>
    </div>
  );
}
