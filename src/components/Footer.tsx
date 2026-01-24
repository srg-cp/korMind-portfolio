export function Footer({ footer, navigation }: { footer: any; navigation: any }) {
  return (
    <footer className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-border-dark" id="contact">
      <div className="flex flex-col items-center gap-12">
        <div className="flex gap-4">
          <a className="flex items-center gap-2 px-6 py-3 bg-card-dark border border-primary/30 hover:border-primary text-heading-white transition-all rounded-xl text-sm font-medium" href="#">
            <span className="material-symbols-outlined text-sm text-primary">event</span>
            {navigation.bookCall}
          </a>
          <a className="flex items-center gap-2 px-6 py-3 bg-card-dark border border-primary/30 hover:border-primary text-heading-white transition-all rounded-xl text-sm font-medium" href="mailto:mail@kormind.co">
            <span className="material-symbols-outlined text-sm text-primary">mail</span>
            mail@kormind.co
          </a>
        </div>
        <div className="text-center">
          <p className="text-content-gray text-xs mb-4">{footer.address}</p>
          <p className="text-content-gray/60 text-[10px] uppercase tracking-widest">
            {footer.copyright} <span className="text-primary font-bold">{footer.copyright_company}</span>{footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
