export function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group bg-card-dark border border-border-dark rounded-xl">
      <summary className="list-none p-6 flex items-center justify-between cursor-pointer">
        <span className="font-medium text-heading-white group-hover:text-primary transition-colors">{question}</span>
        <span className="material-symbols-outlined transition-transform group-open:rotate-45 text-primary">add</span>
      </summary>
      <div className="px-6 pb-6 text-content-gray text-sm leading-relaxed border-t border-white/5 pt-4">
        {answer}
      </div>
    </details>
  );
}
