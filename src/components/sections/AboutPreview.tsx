import RevealOnScroll from '@/components/ui/RevealOnScroll';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export default function AboutPreview() {
  return (
    <section className="section-padding bg-white" aria-label="About IFBEC JATENG">
      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <RevealOnScroll>
            <div>
              <SectionHeading
                badge="About Us"
                title="Building the F&B Ecosystem in Central Java"
                align="left"
              />
              <div className="space-y-4 text-coffee-light leading-relaxed">
                <p>
                  For many F&B professionals, finding the right network, exposure, and collaboration
                  space can be difficult. IFBEC JATENG exists to connect the ecosystem through
                  structured programs, events, and professional community support.
                </p>
                <p>
                  As the Central Java chapter of the Indonesian Food & Beverage Executive
                  Association, IFBEC JATENG serves as the bridge between professionals, brands,
                  venues, and communities across the hospitality and food & beverage industry.
                </p>
                <p>
                  From mixology competitions to industry gatherings, from brand collaborations to
                  professional sharing sessions, every program is designed to create real value for
                  participants and partners.
                </p>
              </div>
              <div className="mt-8">
                <Button href="/about" variant="outline" size="md">
                  Learn More About IFBEC JATENG
                </Button>
              </div>
            </div>
          </RevealOnScroll>

          {/* Visual */}
          <RevealOnScroll delay={200}>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-sand/30 via-ivory to-sand/20 border border-sand/30 overflow-hidden">
                {/* Placeholder for about image */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
                      <span className="text-3xl">🤝</span>
                    </div>
                    <p className="font-heading text-lg text-charcoal font-medium mb-2">
                      Community Image
                    </p>
                    <p className="text-sm text-coffee-light">
                      Replace with IFBEC JATENG community photo
                    </p>
                  </div>
                </div>
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-gold/10 -z-10" />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
