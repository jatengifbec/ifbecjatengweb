import { siteConfig } from '@/data/site';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

export default function StatsSection() {
  return (
    <section className="section-padding bg-ivory" aria-label="IFBEC JATENG at a Glance">
      <div className="container-narrow">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {siteConfig.stats.map((stat, index) => (
            <RevealOnScroll key={stat.label} delay={index * 100}>
              <div className="text-center p-6 md:p-8 rounded-2xl bg-white border border-sand/20 card-hover">
                <div className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="font-heading text-sm md:text-base font-medium text-charcoal mb-1">
                  {stat.label}
                </div>
                <p className="text-xs text-coffee-light">
                  {stat.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
