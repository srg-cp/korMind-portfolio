import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { ServiceItem } from "@/components/ServiceItem";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { FAQItem } from "@/components/FAQItem";
import { Footer } from "@/components/Footer";
import { projects, services, team, faqs } from "@/data/content";

export default function Home() {
  return (
    <>
      <div className="fixed inset-0 grid-overlay pointer-events-none z-0"></div>
      <Navbar />
      <Hero />
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-[10px] uppercase tracking-[0.4em] text-primary mb-4 font-bold">From the Lab</p>
          <h2 className="text-4xl font-semibold mb-4 text-heading-white">Products we've built with our partners</h2>
          <p className="text-content-gray/60 text-sm italic">+ 10+ additional projects under NDA</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold mb-4 text-heading-white">End-to-end product development</h2>
          <p className="text-content-gray/80 italic text-sm">Build from scratch or replicate existing products with your unique twist</p>
        </div>
        <div className="space-y-4">
          {services.map((service) => (
            <ServiceItem key={service.title} {...service} />
          ))}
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
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </section>
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-semibold text-center mb-20 text-heading-white">Meet the team</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {team.map((member) => (
            <TeamMemberCard key={member.name} {...member} />
          ))}
        </div>
        <p className="text-center text-content-gray/60 text-sm italic">+ 5 more developers, designers, and specialists tailored for your product</p>
      </section>
      <Footer />
    </>
  );
}
