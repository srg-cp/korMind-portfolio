import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { ServiceItem } from "@/components/ServiceItem";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { FAQItem } from "@/components/FAQItem";
import { Footer } from "@/components/Footer";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export default async function Home(props: { params: Promise<{ lang: Locale }> }) {
  const params = await props.params;

  const { lang } = params;

  const dict = await getDictionary(lang);

  return (
    <>
      <div className="fixed inset-0 grid-overlay pointer-events-none z-0"></div>
      <Navbar navigation={dict.navigation} />
      <Hero hero={dict.hero} />
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-[10px] uppercase tracking-[0.4em] text-primary mb-4 font-bold">{dict.projects.label}</p>
          <h2 className="text-4xl font-semibold mb-4 text-heading-white">{dict.projects.title}</h2>
          <p className="text-content-gray/60 text-sm italic">{dict.projects.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dict.projects.items.map((project: any) => (
            <ProjectCard key={project.title} {...project} url={project.url || "#"} />
          ))}
        </div>
      </section>
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold mb-4 text-heading-white">{dict.services.title}</h2>
          <p className="text-content-gray/80 italic text-sm">{dict.services.subtitle}</p>
        </div>
        <div className="space-y-4">
          {dict.services.items.map((service: any) => (
            <ServiceItem key={service.title} {...service} />
          ))}
        </div>
      </section>
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-semibold text-center mb-20 text-heading-white">{dict.about.title}</h2>
        <div className="grid md:grid-cols-3 gap-12 text-center mb-20">
          {dict.about.items.map((item: any) => (
             <div key={item.title}>
             <span className="material-symbols-outlined text-4xl mb-6 text-primary">{item.icon}</span>
             <h4 className="text-xl font-medium mb-4 text-heading-white">{item.title}</h4>
             <p className="text-content-gray text-sm px-6">{item.description}</p>
           </div>
          ))}
        </div>
        <div className="max-w-3xl mx-auto bg-card-dark border border-primary/20 p-6 rounded-2xl text-center">
          <p className="text-sm text-content-gray/70 mb-2">{dict.about.guarantee_label}</p>
          <p className="text-base font-semibold text-heading-white">{dict.about.guarantee_text}</p>
        </div>
      </section>
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-semibold text-center mb-20 text-heading-white">{dict.cta.title}</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-card-dark border border-border-dark p-12 rounded-3xl relative overflow-hidden group shadow-xl">
            <div className="text-center">
              <h3 className="text-2xl font-medium mb-2 text-heading-white">{dict.cta.month_retainer}</h3>
              <p className="text-content-gray/80 text-sm mb-10">{dict.cta.month_retainer_desc}</p>
              <div className="text-5xl font-semibold mb-2 text-primary">{dict.cta.month_retainer_price}</div>
              <p className="text-content-gray/80 text-sm mb-12">{dict.cta.month_retainer_period}</p>
              <ul className="text-left space-y-4 mb-12 max-w-[280px] mx-auto">
                {dict.cta.month_retainer_features.map((feature: string) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> {feature}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="bg-card-dark border border-primary/30 p-12 rounded-3xl relative overflow-hidden group shadow-xl ring-1 ring-primary/20">
            <div className="text-center">
              <h3 className="text-2xl font-medium mb-2 text-heading-white">{dict.cta.partnership}</h3>
              <p className="text-content-gray/80 text-sm mb-10 text-primary">{dict.cta.partnership_desc}</p>
              <div className="text-5xl font-semibold mb-2 text-heading-white">{dict.cta.partnership_price}</div>
              <p className="text-content-gray/80 text-sm mb-12">{dict.cta.partnership_period}</p>
              <ul className="text-left space-y-4 mb-12 max-w-[280px] mx-auto">
                 {dict.cta.partnership_features.map((feature: string) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-content-gray"><span className="material-symbols-outlined text-primary text-base">check_circle</span> {feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="text-center mt-20">
          <p className="text-content-gray mb-8">{dict.cta.ready_text}</p>
          <a className="inline-block px-12 py-4 bg-primary text-white hover:bg-blue-600 transition-all rounded-full font-bold shadow-lg shadow-primary/20" href="#contact">
            {dict.cta.button}
          </a>
        </div>
      </section>
      <section className="relative z-10 max-w-3xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-semibold text-center mb-16 text-heading-white">{dict.faq.title}</h2>
        <div className="space-y-4">
          {dict.faq.items.map((faq: any) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </section>
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-semibold text-center mb-20 text-heading-white">{dict.team.title}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {dict.team.members.map((member: any) => (
            <TeamMemberCard key={member.name} {...member} />
          ))}
        </div>
        <p className="text-center text-content-gray/60 text-sm italic">{dict.team.footer}</p>
      </section>
      <Footer footer={dict.footer} navigation={dict.navigation} />
    </>
  );
}
