import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import {
  ADDITIONAL_SERVICES,
  MAIN_SERVICES,
  SITE_VISIT_CONSULTATION,
} from '../data/pricing';

interface ServicesPageProps {
  selectedServiceId?: string | null;
  onBack: () => void;
  onEnquireService: (serviceName: string) => void;
}

export function ServicesPage({
  selectedServiceId,
  onBack,
  onEnquireService,
}: ServicesPageProps) {
  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#22201E]">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-[#F6F4EF]/95 backdrop-blur-sm border-b border-[#E2DDD4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 h-20 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#22201E] hover:text-[#7A6F61] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <span className="font-serif text-base sm:text-lg tracking-[0.08em] text-[#22201E]">
            ZO INTERIOR &amp; CO.
          </span>

          <button
            type="button"
            onClick={() => onEnquireService('Interior Design Services')}
            className="bg-[#7A6F61] hover:bg-[#645A4E] text-[#FAF9F6] text-[11px] tracking-[0.18em] uppercase px-5 py-2.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22201E]"
          >
            Enquire
          </button>
        </div>
      </div>

      {/* Page Content */}
      <main className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-20 lg:py-24">
        {/* Page Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-[#E2DDD4]">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-4">
              Working Together
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-[-0.015em] text-[#22201E]">
              Services &amp; rates
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.7] text-[#5C5750]">
              The right level of support for your space, from an initial design
              consultation and 2D/3D planning to full on-site supervision and
              execution works.
            </p>
          </div>
        </div>

        {/* Detailed Design Services */}
        <section aria-label="Design Services" className="py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MAIN_SERVICES.map((service) => {
              const isHighlighted = selectedServiceId === service.id;
              return (
                <article
                  key={service.id}
                  id={`service-${service.id}`}
                  className={`border p-8 sm:p-10 flex flex-col justify-between transition-colors ${
                    isHighlighted
                      ? 'bg-[#EAE5DC] border-[#7A6F61]'
                      : 'bg-[#FAF9F6] border-[#E2DDD4]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-5">
                      <p className="text-[11px] tracking-[0.2em] uppercase text-[#7A6F61]">
                        {service.code} &middot; Design Service
                      </p>
                      <p className="font-serif text-2xl text-[#22201E]">
                        {service.rate}{' '}
                        <span className="font-sans text-xs tracking-[0.1em] text-[#5C5750]">
                          / {service.unit.replace('per ', '')}
                        </span>
                      </p>
                    </div>

                    <h2 className="font-serif text-3xl text-[#22201E] mb-3">
                      {service.title}
                    </h2>

                    <p className="text-[15px] leading-relaxed text-[#5C5750] mb-6">
                      {service.fullDescription}
                    </p>

                    <div className="border-t border-[#E2DDD4] pt-5 mb-6">
                      <h3 className="text-[11px] tracking-[0.2em] uppercase text-[#22201E] mb-3.5">
                        Process &amp; Deliverables
                      </h3>
                      <ul className="space-y-2.5">
                        {service.processSteps.map((step, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#5C5750]"
                          >
                            <Check
                              className="w-4 h-4 text-[#7A6F61] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {service.notes && (
                      <p className="text-xs leading-relaxed text-[#5C5750] bg-[#F2EFE9] border border-[#E2DDD4] px-4 py-3 mb-6">
                        <strong className="font-medium text-[#22201E]">
                          Note:
                        </strong>{' '}
                        {service.notes}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onEnquireService(
                        `${service.title} (${service.rate} ${service.unit})`
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#22201E] border-b border-[#7A6F61] pb-1 self-start hover:text-[#7A6F61] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
                  >
                    <span>Enquire About {service.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Site Visit & Consultation */}
        <section
          aria-label="Site Visit and Consultation"
          className="bg-[#EAE5DC] border border-[#D8D0C5] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16"
        >
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-2">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#22201E]">
                {SITE_VISIT_CONSULTATION.title}
              </h2>
              <span className="font-serif text-2xl text-[#7A6F61]">
                {SITE_VISIT_CONSULTATION.rate}
              </span>
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C5750]">
              {SITE_VISIT_CONSULTATION.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onEnquireService(
                `${SITE_VISIT_CONSULTATION.title} (${SITE_VISIT_CONSULTATION.rate})`
              )
            }
            className="shrink-0 inline-flex items-center gap-1.5 bg-[#7A6F61] hover:bg-[#645A4E] text-[#FAF9F6] text-[11px] tracking-[0.18em] uppercase px-6 py-3.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22201E]"
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </section>

        {/* Additional Services Subsection */}
        <section
          aria-labelledby="additional-services-heading"
          className="border-t border-[#D8D0C5] pt-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-3">
                Execution &amp; Craft
              </p>
              <h2
                id="additional-services-heading"
                className="font-serif text-3xl sm:text-4xl text-[#22201E] mb-4"
              >
                Additional Services
              </h2>
              <p className="text-sm leading-relaxed text-[#5C5750]">
                Standard execution rates for carpentry, false ceiling,
                electrical, plumbing, and painting works. Final estimates are
                tailored to site conditions and material choices.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#D8D0C5] border-y border-[#D8D0C5]">
                {ADDITIONAL_SERVICES.map((item) => (
                  <div
                    key={item.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <span className="font-serif text-xl text-[#22201E]">
                      {item.name}
                    </span>

                    <div className="flex flex-col sm:items-end gap-1">
                      {item.rates.map((rateItem, idx) => (
                        <div
                          key={idx}
                          className="text-sm text-[#5C5750] flex items-center gap-2"
                        >
                          {rateItem.label && (
                            <span className="text-xs uppercase tracking-[0.14em] text-[#7A6F61]">
                              {rateItem.label}:
                            </span>
                          )}
                          <span className="font-medium text-[#22201E]">
                            {rateItem.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
