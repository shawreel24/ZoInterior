import { ArrowUpRight } from 'lucide-react';
import { MAIN_SERVICES, SITE_VISIT_CONSULTATION } from '../data/pricing';

interface ServicesRatesProps {
  onOpenServicesPage: (serviceId?: string) => void;
  onEnquireService?: (serviceName: string) => void;
}

export function ServicesRates({
  onOpenServicesPage,
  onEnquireService,
}: ServicesRatesProps) {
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
                onClick={() => onOpenServicesPage(service.id)}
                className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#22201E] border-b border-[#7A6F61] pb-1 self-start hover:text-[#7A6F61] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
              >
                <span>VIEW DETAILS</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Site Visit & Consultation Banner + Link to Full Services Page */}
        <div className="bg-[#FAF9F6] border border-[#E2DDD4] p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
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

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenServicesPage()}
              className="inline-flex items-center gap-1.5 border border-[#D8D0C5] hover:border-[#7A6F61] text-[#22201E] text-[11px] tracking-[0.18em] uppercase px-5 py-3.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
            >
              <span>All Services &amp; Rates</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() =>
                onEnquireService &&
                onEnquireService(
                  `${SITE_VISIT_CONSULTATION.title} (${SITE_VISIT_CONSULTATION.rate})`
                )
              }
              className="inline-flex items-center gap-1.5 bg-[#7A6F61] hover:bg-[#645A4E] text-[#FAF9F6] text-[11px] tracking-[0.18em] uppercase px-6 py-3.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22201E]"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
