export function Hero() {
  return (
    <header className="relative z-10 max-w-7xl mx-auto px-6 py-20 min-h-[calc(100vh-100px)] flex items-center">
      <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          <h1 className="text-6xl md:text-7xl font-display italic font-light mb-8 leading-tight text-heading-white">
            The Dev Partner <br /> <span className="text-primary not-italic font-medium">Creators</span> Trust
          </h1>
          <p className="text-lg text-content-gray max-w-md mb-10 leading-relaxed">
            We partner with creators and founders to ideate, build, and scale products. From brainstorming to millions in revenue, we're your technical co-founder.
          </p>
          <a className="inline-block px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-white transition-all rounded-full text-sm font-semibold" href="#contact">
            Contact Us
          </a>
        </div>
        <div className="flex justify-end">
          <div className="bg-card-dark border border-border-dark p-8 rounded-2xl max-w-md relative shadow-2xl">
            <p className="text-content-gray italic text-lg mb-6 leading-relaxed">
              "I sent three voice-notes and a rough mockup in their Telegram group, and that was the extent of our 'meetings.' Fourteen days later my SaaS was live and onboarding users."
            </p>
            <div className="flex items-center gap-4">
              <img alt="Matt Par avatar" className="w-12 h-12 rounded-full border border-primary/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBo-zEbNtYit0KrxlKCHWU2lSGbtJ6m4S-tquNMpE5p3z4IBT4Q_XKwjLcn-OBrr1JPtpE5GHf79CBw6TJuKApWoiAd93SKGm3eSdJwTz-gLb2nzSJgmnwwZKMaU85elENf6rzhAKNYj7MBpkb0-rO-ihF_pjA_H4Q28iX7980N3xZv2xCkLKHr7KbWqD3yRbHvkoj6wqyvmpaI9qQjz5NaDupKZkdbyYmcssMsu3NRRruzbsbpyU0Qj8ZTs5mi8k8QdBjTzlVmTyZY" />
              <div>
                <p className="font-semibold text-sm text-heading-white">Matt Par</p>
                <p className="text-xs text-content-gray/80">Creator with 800k subscribers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
