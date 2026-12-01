import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import {
  ADDITIONAL_SERVICES,
  MAIN_SERVICES,
  SITE_VISIT_CONSULTATION,
  ServiceItem,
} from '../data/pricing';

interface ServicesRatesProps {
  onEnquireService?: (serviceName: string) => void;
}

export function ServicesRates({ onEnquireService }: ServicesRatesProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedService]);

  return (
    <section
      id="rates"
      aria-labelledby="rates-heading"
      className="border-t border-[#E2DDD4] bg-[#F2EFE9]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-24 lg:py-28">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-4">
              Working Together
            </p>
            <h2
              id="rates-heading"
              className="font-serif text-4xl sm:text-5xl leading-[1.1] tracking-[-0.01em] text-[#22201E]"
            >
              Services &amp; rates
            </h2>
          </div>

          <div className="lg:col-span-6 lg:max-w-md lg:ml-auto">
            <p className="text-[15px] leading-[1.7] text-[#5C5750]">
              The right level of support for your space, from design consultation
              to a considered, complete interior.
            </p>
          </div>
        </div>

        {/* Four Main Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {MAIN_SERVICES.map((service) => (
            <div
              key={service.id}
              className="group bg-[#EAE5DC] hover:bg-[#E4DDD2] border border-[#DED7CB] p-8 flex flex-col justify-between transition-colors duration-300"
            >
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#7A6F61] mb-5">
                  {service.code} &middot; {service.title}
                </p>

                <div className="mb-5">
                  <span className="font-serif text-3xl sm:text-[2rem] text-[#22201E]">
                    {service.rate}
                  </span>
                  <span className="text-xs tracking-[0.08em] text-[#5C5750] ml-1.5">
                    / {service.unit.replace('per ', '')}
                  </span>
                </div>

                <h3 className="font-serif text-xl text-[#22201E] mb-3">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#5C5750] mb-8">
                  {service.shortDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(service)}
                className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#22201E] border-b border-[#7A6F61] pb-1 self-start hover:text-[#7A6F61] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
              >
                <span>VIEW DETAILS</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Site Visit & Consultation Highlight */}
        <div className="bg-[#FAF9F6] border border-[#E2DDD4] p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-2">
              <h3 className="font-serif text-2xl text-[#22201E]">
                {SITE_VISIT_CONSULTATION.title}
              </h3>
              <span className="font-serif text-xl text-[#7A6F61]">
                {SITE_VISIT_CONSULTATION.rate}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#5C5750]">
              {SITE_VISIT_CONSULTATION.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onEnquireService &&
              onEnquireService(
                `${SITE_VISIT_CONSULTATION.title} (${SITE_VISIT_CONSULTATION.rate})`
              )
            }
            className="shrink-0 inline-flex items-center gap-1.5 bg-[#7A6F61] hover:bg-[#645A4E] text-[#FAF9F6] text-[11px] tracking-[0.18em] uppercase px-6 py-3.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22201E]"
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Additional Services Subsection */}
        <div className="border-t border-[#D8D0C5] pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-3">
                Execution &amp; Craft
              </p>
              <h3 className="font-serif text-3xl text-[#22201E] mb-3">
                Additional Services
              </h3>
              <p className="text-sm leading-relaxed text-[#5C5750]">
                Standard execution rates for carpentry, ceiling, electrical,
                plumbing, and painting works. Final estimates are tailored to
                site conditions and material choices.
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
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201E]/70 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-xl bg-[#F6F4EF] border border-[#D8D0C5] p-8 sm:p-10 shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details"
              className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center text-[#5C5750] hover:text-[#22201E] border border-[#D8D0C5] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-3">
              {selectedService.code} &middot; Design Service
            </p>

            <h3
              id="service-modal-title"
              className="font-serif text-3xl text-[#22201E] mb-2"
            >
              {selectedService.title}
            </h3>

            <p className="font-serif text-2xl text-[#7A6F61] mb-6">
              {selectedService.rate}{' '}
              <span className="font-sans text-xs tracking-[0.12em] uppercase text-[#5C5750]">
                {selectedService.unit}
              </span>
            </p>

            <p className="text-[15px] leading-relaxed text-[#5C5750] mb-6">
              {selectedService.fullDescription}
            </p>

            <div className="border-t border-[#E2DDD4] pt-5 mb-6">
              <h4 className="text-[11px] tracking-[0.2em] uppercase text-[#22201E] mb-4">
                How It Works
              </h4>
              <ul className="space-y-3">
                {selectedService.processSteps.map((step, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#5C5750]"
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

            {selectedService.notes && (
              <p className="text-xs leading-relaxed text-[#5C5750] bg-[#EAE5DC] border border-[#D8D0C5] px-4 py-3 mb-7">
                <strong className="font-medium text-[#22201E]">Note:</strong>{' '}
                {selectedService.notes}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-5 py-3 text-[11px] tracking-[0.18em] uppercase text-[#5C5750] hover:text-[#22201E] border border-[#D8D0C5] transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const serviceLabel = `${selectedService.title} (${selectedService.rate} ${selectedService.unit})`;
                  setSelectedService(null);
                  if (onEnquireService) onEnquireService(serviceLabel);
                }}
                className="bg-[#7A6F61] hover:bg-[#645A4E] text-[#FAF9F6] text-[11px] tracking-[0.18em] uppercase px-6 py-3 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22201E]"
              >
                Enquire About This Service
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
