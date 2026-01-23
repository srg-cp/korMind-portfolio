export default function Home() {
  return (
    <>
      <div className="fixed inset-0 grid-overlay pointer-events-none z-0"></div>
      <nav className="relative z-10 max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 border-2 border-primary rotate-45 flex items-center justify-center">
            <div className="w-1 h-1 bg-primary"></div>
          </div>
          <span className="text-2xl font-semibold tracking-tighter text-heading-white">Kormind</span>
        </div>
      </nav>
      <header className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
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
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-[10px] uppercase tracking-[0.4em] text-primary mb-4 font-bold">From the Lab</p>
          <h2 className="text-4xl font-semibold mb-4 text-heading-white">Products we've built with our partners</h2>
          <p className="text-content-gray/60 text-sm italic">+ 10+ additional projects under NDA</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-card-dark border border-border-dark p-8 rounded-2xl card-hover">
            <h3 className="text-xl font-medium mb-2 text-heading-white">TubeMagic</h3>
            <p className="text-content-gray/80 text-sm mb-6">YouTube growth & optimization platform</p>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-3 py-1 bg-primary/5 border border-primary/20 text-[10px] uppercase tracking-wider rounded text-primary">$1.5M+ ARR</span>
              <span className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase tracking-wider rounded text-heading-white">SAAS</span>
            </div>
            <button className="flex items-center gap-2 text-sm text-primary font-medium border-b border-transparent hover:border-primary transition-all">Visit <span className="material-symbols-outlined text-sm">arrow_outward</span></button>
          </div>
          <div className="bg-card-dark border border-border-dark p-8 rounded-2xl card-hover">
            <h3 className="text-xl font-medium mb-2 text-heading-white">Vid.AI</h3>
            <p className="text-content-gray/80 text-sm mb-6">AI-powered video creation platform</p>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-3 py-1 bg-primary/5 border border-primary/20 text-[10px] uppercase tracking-wider rounded text-primary">$1M+ ARR</span>
              <span className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase tracking-wider rounded text-heading-white">AI PLATFORM</span>
            </div>
            <button className="flex items-center gap-2 text-sm text-primary font-medium border-b border-transparent hover:border-primary transition-all">Visit <span className="material-symbols-outlined text-sm">arrow_outward</span></button>
          </div>
          <div className="bg-card-dark border border-border-dark p-8 rounded-2xl card-hover">
            <h3 className="text-xl font-medium mb-2 text-heading-white">Trips App</h3>
            <p className="text-content-gray/80 text-sm mb-6">AI travel planning companion</p>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase tracking-wider rounded text-heading-white">CROSS-PLATFORM</span>
              <span className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase tracking-wider rounded text-heading-white">IOS & ANDROID</span>
            </div>
            <button className="flex items-center gap-2 text-sm text-primary font-medium border-b border-transparent hover:border-primary transition-all">Visit <span className="material-symbols-outlined text-sm">arrow_outward</span></button>
          </div>
          <div className="bg-card-dark border border-border-dark p-8 rounded-2xl card-hover">
            <h3 className="text-xl font-medium mb-2 text-heading-white">Drobee</h3>
            <p className="text-content-gray/80 text-sm mb-6">iOS consumer app</p>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase tracking-wider rounded text-heading-white">CONSUMER APP</span>
              <span className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase tracking-wider rounded text-heading-white">IOS</span>
            </div>
            <button className="flex items-center gap-2 text-sm text-primary font-medium border-b border-transparent hover:border-primary transition-all">Visit <span className="material-symbols-outlined text-sm">arrow_outward</span></button>
          </div>
          <div className="bg-card-dark border border-border-dark p-8 rounded-2xl card-hover">
            <h3 className="text-xl font-medium mb-2 text-heading-white">Logs.so</h3>
            <p className="text-content-gray/80 text-sm mb-6">Developer tools platform</p>
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase tracking-wider rounded text-heading-white">DEV TOOLS</span>
              <span className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase tracking-wider rounded text-heading-white">SAAS</span>
            </div>
            <button className="flex items-center gap-2 text-sm text-primary font-medium border-b border-transparent hover:border-primary transition-all">Visit <span className="material-symbols-outlined text-sm">arrow_outward</span></button>
          </div>
        </div>
      </section>
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold mb-4 text-heading-white">End-to-end product development</h2>
          <p className="text-content-gray/80 italic text-sm">Build from scratch or replicate existing products with your unique twist</p>
        </div>
        <div className="space-y-4">
          <div className="group flex items-center justify-between p-6 border-b border-border-dark hover:bg-white/5 transition-all">
            <div className="flex items-center gap-6">
              <span className="material-symbols-outlined text-primary/60 group-hover:text-primary text-2xl transition-colors">devices</span>
              <div>
                <h4 className="font-medium text-heading-white text-lg">Web Applications</h4>
                <p className="text-sm text-content-gray/80">SaaS platforms, marketplaces, dashboards</p>
              </div>
            </div>
          </div>
          <div className="group flex items-center justify-between p-6 border-b border-border-dark hover:bg-white/5 transition-all">
            <div className="flex items-center gap-6">
              <span className="material-symbols-outlined text-primary/60 group-hover:text-primary text-2xl transition-colors">smartphone</span>
              <div>
                <h4 className="font-medium text-heading-white text-lg">Mobile Apps</h4>
                <p className="text-sm text-content-gray/80">iOS, Android, React Native</p>
              </div>
            </div>
          </div>
          <div className="group flex items-center justify-between p-6 border-b border-border-dark hover:bg-white/5 transition-all">
            <div className="flex items-center gap-6">
              <span className="material-symbols-outlined text-primary/60 group-hover:text-primary text-2xl transition-colors">auto_awesome</span>
              <div>
                <h4 className="font-medium text-heading-white text-lg">AI Integration</h4>
                <p className="text-sm text-content-gray/80">GPT, Claude, custom models</p>
              </div>
            </div>
          </div>
          <div className="group flex items-center justify-between p-6 border-b border-border-dark hover:bg-white/5 transition-all">
            <div className="flex items-center gap-6">
              <span className="material-symbols-outlined text-primary/60 group-hover:text-primary text-2xl transition-colors">settings_input_component</span>
              <div>
                <h4 className="font-medium text-heading-white text-lg">Internal Tools</h4>
                <p className="text-sm text-content-gray/80">Admin panels, automation, workflows</p>
              </div>
            </div>
          </div>
          <div className="group flex items-center justify-between p-6 border-b border-border-dark hover:bg-white/5 transition-all">
            <div className="flex items-center gap-6">
              <span className="material-symbols-outlined text-primary/60 group-hover:text-primary text-2xl transition-colors">extension</span>
              <div>
                <h4 className="font-medium text-heading-white text-lg">Browser Extensions</h4>
                <p className="text-sm text-content-gray/80">Chrome, Firefox, Safari</p>
              </div>
            </div>
          </div>
          <div className="group flex items-center justify-between p-6 border-b border-border-dark hover:bg-white/5 transition-all">
            <div className="flex items-center gap-6">
              <span className="material-symbols-outlined text-primary/60 group-hover:text-primary text-2xl transition-colors">update</span>
              <div>
                <h4 className="font-medium text-heading-white text-lg">Maintenance</h4>
                <p className="text-sm text-content-gray/80">Updates, optimization, scaling</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-semibold text-center mb-20 text-heading-white">Why founders choose Kormind</h2>
        <div className="grid md:grid-cols-3 gap-12 text-center mb-20">
          <div>
            <span className="material-symbols-outlined text-4xl mb-6 text-primary">forum</span>
            <h4 className="text-xl font-medium mb-4 text-heading-white">Flexible communication</h4>
            <p className="text-content-gray text-sm px-6">Work async via Slack or schedule meetings twice a week. Your choice.</p>
          </div>
          <div>
            <span className="material-symbols-outlined text-4xl mb-6 text-primary">payments</span>
            <h4 className="text-xl font-medium mb-4 text-heading-white">Predictable pricing</h4>
            <p className="text-content-gray text-sm px-6">Monthly retainer with transparent pricing. No hourly rates, no surprise costs.</p>
          </div>
          <div>
            <span className="material-symbols-outlined text-4xl mb-6 text-primary">groups</span>
            <h4 className="text-xl font-medium mb-4 text-heading-white">Your dev team</h4>
            <p className="text-content-gray text-sm px-6">Senior engineers, designers, and specialists dedicated to your success.</p>
          </div>
        </div>
        <div className="max-w-3xl mx-auto bg-card-dark border border-primary/20 p-6 rounded-2xl text-center">
          <p className="text-sm text-content-gray/70 mb-2">Plus everything you'd expect:</p>
          <p className="text-base font-semibold text-heading-white">Full code ownership • Unlimited revisions • 30-day warranty</p>
        </div>
      </section>
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-semibold text-center mb-20 text-heading-white">Let's work together</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-card-dark border border-border-dark p-12 rounded-3xl relative overflow-hidden group shadow-xl">
            <div className="text-center">
              <h3 className="text-2xl font-medium mb-2 text-heading-white">Monthly Retainer</h3>
              <p className="text-content-gray/80 text-sm mb-10">Your dedicated product team</p>
              <div className="text-5xl font-semibold mb-2 text-primary">$10k+</div>
              <p className="text-content-gray/80 text-sm mb-12">Per month</p>
              <ul className="text-left space-y-4 mb-12 max-w-[280px] mx-auto">
                <li className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> Dedicated Product Manager</li>
                <li className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> Senior engineers & designers</li>
                <li className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> Continuous development</li>
                <li className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> Priority support</li>
                <li className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> Full code ownership</li>
              </ul>
            </div>
          </div>
          <div className="bg-card-dark border border-primary/30 p-12 rounded-3xl relative overflow-hidden group shadow-xl ring-1 ring-primary/20">
            <div className="text-center">
              <h3 className="text-2xl font-medium mb-2 text-heading-white">Partnership</h3>
              <p className="text-content-gray/80 text-sm mb-10 text-primary">We build, you grow together</p>
              <div className="text-5xl font-semibold mb-2 text-heading-white">Equity %</div>
              <p className="text-content-gray/80 text-sm mb-12">Revenue share</p>
              <ul className="text-left space-y-4 mb-12 max-w-[280px] mx-auto">
                <li className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> Complete product development</li>
                <li className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> Technical co-founder role</li>
                <li className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> Long-term commitment</li>
                <li className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> Strategic guidance</li>
                <li className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> Ongoing maintenance & scaling</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-center mt-20">
          <p className="text-content-gray mb-8">Ready to get started? Let's build something amazing.</p>
          <a className="inline-block px-12 py-4 bg-primary text-white hover:bg-blue-600 transition-all rounded-full font-bold shadow-lg shadow-primary/20" href="#contact">
            Contact Us
          </a>
        </div>
      </section>
      <section className="relative z-10 max-w-3xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-semibold text-center mb-16 text-heading-white">Frequently asked questions</h2>
        <div className="space-y-4">
          <details className="group bg-card-dark border border-border-dark rounded-xl">
            <summary className="list-none p-6 flex items-center justify-between cursor-pointer">
              <span className="font-medium text-heading-white group-hover:text-primary transition-colors">How does communication work?</span>
              <span className="material-symbols-outlined transition-transform group-open:rotate-45 text-primary">add</span>
            </summary>
            <div className="px-6 pb-6 text-content-gray text-sm leading-relaxed border-t border-white/5 pt-4">
              We use Slack for daily async communication and hold weekly or bi-weekly sync meetings to ensure we are aligned on the product roadmap and progress.
            </div>
          </details>
          <details className="group bg-card-dark border border-border-dark rounded-xl">
            <summary className="list-none p-6 flex items-center justify-between cursor-pointer">
              <span className="font-medium text-heading-white group-hover:text-primary transition-colors">What are your working hours?</span>
              <span className="material-symbols-outlined transition-transform group-open:rotate-45 text-primary">add</span>
            </summary>
            <div className="px-6 pb-6 text-content-gray text-sm leading-relaxed border-t border-white/5 pt-4">
              Our core team operates across multiple timezones to provide maximum coverage, typically within GMT+5:30 and EST ranges.
            </div>
          </details>
          <details className="group bg-card-dark border border-border-dark rounded-xl">
            <summary className="list-none p-6 flex items-center justify-between cursor-pointer">
              <span className="font-medium text-heading-white group-hover:text-primary transition-colors">How does the retainer work?</span>
              <span className="material-symbols-outlined transition-transform group-open:rotate-45 text-primary">add</span>
            </summary>
            <div className="px-6 pb-6 text-content-gray text-sm leading-relaxed border-t border-white/5 pt-4">
              It's a flat monthly fee that covers design, development, and project management. You can cancel or pause anytime with a 30-day notice.
            </div>
          </details>
        </div>
      </section>
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-semibold text-center mb-20 text-heading-white">Meet the team</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <div className="bg-card-dark border border-border-dark p-10 rounded-3xl text-center card-hover">
            <img alt="Priyam Raj" className="w-24 h-24 rounded-full mx-auto mb-6 border-2 border-primary/20 shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwy8QKRT09GjbYP1-FIo49GzRq0efSLT8nRqC2xSAOqrmDkTIokc1CNtdGcHnMxTAD2Qh109ZiArcQGndJdwXKKchCCxHp8aLjdGAH37TW5vxorupAzFm1XztFdDcndRlfCll7nvJbaCVH340Il90rkvDkjON5nBpTSm6cPvTgLc1IxRqzjIdrRv7OmJh7fdAew1mjUcjboR8iaiesA6MK_854FxzUfFpw4lluB7W0SXEVs2U9paFNRKAVml7C2ObtZxdN5qqTHRgK" />
            <h4 className="text-xl font-medium mb-1 text-heading-white">Priyam Raj</h4>
            <p className="text-primary text-xs font-bold uppercase tracking-wider mb-4">Founder & CEO</p>
            <p className="text-content-gray text-sm leading-relaxed">6+ years experience. 2x startup exits. Building $2M+ ARR products.</p>
          </div>
          <div className="bg-card-dark border border-border-dark p-10 rounded-3xl text-center card-hover">
            <div className="w-24 h-24 bg-zinc-800 rounded-full mx-auto mb-6 border-2 border-primary/20 flex items-center justify-center text-2xl font-bold text-heading-white">HG</div>
            <h4 className="text-xl font-medium mb-1 text-heading-white">Harsh Govind</h4>
            <p className="text-primary text-xs font-bold uppercase tracking-wider mb-4">Cracked Developer</p>
            <p className="text-content-gray text-sm leading-relaxed">Full-stack engineering excellence. Building scalable systems.</p>
          </div>
          <div className="bg-card-dark border border-border-dark p-10 rounded-3xl text-center card-hover">
            <div className="w-24 h-24 bg-zinc-800 rounded-full mx-auto mb-6 border-2 border-primary/20 flex items-center justify-center text-2xl font-bold text-heading-white">A</div>
            <h4 className="text-xl font-medium mb-1 text-heading-white">Abhijeet</h4>
            <p className="text-primary text-xs font-bold uppercase tracking-wider mb-4">Product Manager</p>
            <p className="text-content-gray text-sm leading-relaxed">Driving product strategy and execution from concept to launch.</p>
          </div>
          <div className="bg-card-dark border border-border-dark p-10 rounded-3xl text-center card-hover">
            <div className="w-24 h-24 bg-zinc-800 rounded-full mx-auto mb-6 border-2 border-primary/20 flex items-center justify-center text-2xl font-bold text-heading-white">HS</div>
            <h4 className="text-xl font-medium mb-1 text-heading-white">Harshawardhan</h4>
            <p className="text-primary text-xs font-bold uppercase tracking-wider mb-4">Cracked Designer</p>
            <p className="text-content-gray text-sm leading-relaxed">Crafting beautiful, intuitive user experiences.</p>
          </div>
          <div className="bg-card-dark border border-border-dark p-10 rounded-3xl text-center card-hover">
            <div className="w-24 h-24 bg-zinc-800 rounded-full mx-auto mb-6 border-2 border-primary/20 flex items-center justify-center text-2xl font-bold text-heading-white">HK</div>
            <h4 className="text-xl font-medium mb-1 text-heading-white">Harsh Kumar</h4>
            <p className="text-primary text-xs font-bold uppercase tracking-wider mb-4">Customer Success</p>
            <p className="text-content-gray text-sm leading-relaxed">Ensuring our clients succeed with technical guidance.</p>
          </div>
          <div className="bg-card-dark border border-border-dark p-10 rounded-3xl text-center card-hover">
            <div className="w-24 h-24 bg-zinc-800 rounded-full mx-auto mb-6 border-2 border-primary/20 flex items-center justify-center text-2xl font-bold text-heading-white">M</div>
            <h4 className="text-xl font-medium mb-1 text-heading-white">Muskaan</h4>
            <p className="text-primary text-xs font-bold uppercase tracking-wider mb-4">Human Resources</p>
            <p className="text-content-gray text-sm leading-relaxed">Building culture and supporting our amazing team.</p>
          </div>
        </div>
        <p className="text-center text-content-gray/60 text-sm italic">+ 5 more developers, designers, and specialists tailored for your product</p>
      </section>
      <footer className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-border-dark" id="contact">
        <div className="flex flex-col items-center gap-12">
          <div className="flex gap-4">
            <a className="flex items-center gap-2 px-6 py-3 bg-card-dark border border-primary/30 hover:border-primary text-heading-white transition-all rounded-xl text-sm font-medium" href="#">
              <span className="material-symbols-outlined text-sm text-primary">event</span>
              Book a Call
            </a>
            <a className="flex items-center gap-2 px-6 py-3 bg-card-dark border border-primary/30 hover:border-primary text-heading-white transition-all rounded-xl text-sm font-medium" href="mailto:mail@kormind.co">
              <span className="material-symbols-outlined text-sm text-primary">mail</span>
              mail@kormind.co
            </a>
          </div>
          <div className="text-center">
            <p className="text-content-gray text-xs mb-4">WeWork Prestige Central, Infantry Road, Bengaluru, Karnataka 560001</p>
            <p className="text-content-gray/60 text-[10px] uppercase tracking-widest">
              © 2025 Kormind LLC, a part of <span className="text-primary font-bold">Priyam Ventures Private Limited</span>. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
