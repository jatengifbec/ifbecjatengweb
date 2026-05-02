import { caseStudies } from '@/data/caseStudies';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { getWhatsAppUrl, siteConfig } from '@/data/site';

export default function CaseStudyPreview() {
  const caseStudy = caseStudies[0];
  if (!caseStudy) return null;

  const collaborationUrl = getWhatsAppUrl(siteConfig.whatsappMessages.collaboration);

  return (
    <section className="section-padding bg-white" aria-label="Featured Event Highlight">
      <div className="container-narrow">
        <SectionHeading
          badge="Event Highlight"
          title="Featured Case Study"
          subtitle="A closer look at how IFBEC JATENG creates value for participants and partners through structured events."
        />

        <RevealOnScroll>
          <div className="rounded-2xl border border-sand/30 overflow-hidden bg-ivory">
            {/* Hero */}
            <div className="relative aspect-[21/9] bg-gradient-to-br from-coffee/20 via-sand/10 to-forest/10 flex items-center justify-center">
              <div className="text-center p-8">
                <span className="badge badge-gold mb-3">{caseStudy.category}</span>
                <h3 className="font-heading text-2xl md:text-3xl font-semibold text-charcoal">
                  {caseStudy.title}
                </h3>
                <p className="text-sm text-coffee-light mt-2 max-w-lg mx-auto">
                  {caseStudy.subtitle}
                </p>
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 border-t border-sand/20">
              {caseStudy.results.map((result) => (
                <div key={result.label} className="p-5 md:p-6 text-center border-r border-b border-sand/20 last:border-r-0">
                  <div className="font-heading text-2xl font-bold text-gold">{result.value}</div>
                  <div className="text-xs text-coffee-light mt-1">{result.label}</div>
                </div>
              ))}
            </div>

            {/* Content */}
            <div className="p-6 md:p-10">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-heading text-lg font-semibold text-charcoal mb-3">The Challenge</h4>
                  <p className="text-sm text-coffee-light leading-relaxed">{caseStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="font-heading text-lg font-semibold text-charcoal mb-3">What IFBEC Organized</h4>
                  <p className="text-sm text-coffee-light leading-relaxed">{caseStudy.solution}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mt-8 pt-8 border-t border-sand/20">
                <div>
                  <h4 className="font-heading text-base font-semibold text-charcoal mb-3">Value for Participants</h4>
                  <ul className="space-y-2">
                    {caseStudy.valueForParticipants.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-coffee-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 mt-1.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-heading text-base font-semibold text-charcoal mb-3">Value for Partners</h4>
                  <ul className="space-y-2">
                    {caseStudy.valueForPartners.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-coffee-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-forest flex-shrink-0 mt-1.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-sand/20 flex flex-col sm:flex-row gap-4">
                <Button href="/case-studies" variant="outline" size="md">
                  View All Case Studies
                </Button>
                <Button
                  id="case-study-collaborate-cta"
                  href={collaborationUrl}
                  external
                  variant="primary"
                  size="md"
                  ariaLabel="Discuss collaboration opportunities via WhatsApp"
                >
                  Collaborate With Us
                </Button>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
