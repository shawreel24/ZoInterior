import { ArrowUpRight } from 'lucide-react';
import { SITE_VISIT_CONSULTATION } from '../data/pricing';

interface ServicesRatesProps {
  onOpenServicesPage: () => void;
  onOpenConsultationPage: () => void;
}

export function ServicesRates({
  onOpenServicesPage,
  onOpenConsultationPage,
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
              The right level of support for your space, from an on-site design
              consultation to full 2D/3D planning, supervision, and execution.
            </p>
          </div>
        </div>

        {/* Two Clean Entry Cards: Full Services Page & Consultation Booking */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: All Services & Rates */}
          <div className="bg-[#EAE5DC] border border-[#DED7CB] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#7A6F61] mb-4">
                Design &amp; Execution
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#22201E] mb-3">
                All Services &amp; Rates
              </h3>
              <p className="text-sm leading-relaxed text-[#5C5750] mb-8 max-w-md">
                Explore our complete design packages (2D Drawing, 3D Drawing,
                2D + 3D Package, Supervision) along with Additional Services
                rates for carpentry, ceiling, electrical, plumbing, and
                painting.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenServicesPage}
              className="inline-flex items-center gap-1.5 bg-[#7A6F61] hover:bg-[#645A4E] text-[#FAF9F6] text-[11px] tracking-[0.18em] uppercase px-6 py-3.5 self-start transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22201E]"
            >
              <span>All Services &amp; Rates</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 2: Site Visit & Consultation (Direct Razorpay Payment Page) */}
          <div className="bg-[#FAF9F6] border border-[#E2DDD4] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#7A6F61] mb-4">
                Direct Booking
              </p>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-3">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#22201E]">
                  {SITE_VISIT_CONSULTATION.title}
                </h3>
                <span className="font-serif text-xl text-[#7A6F61]">
                  {SITE_VISIT_CONSULTATION.rate}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#5C5750] mb-8 max-w-md">
                {SITE_VISIT_CONSULTATION.description} Book your site visit and
                complete payment directly online via Razorpay.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenConsultationPage}
              className="inline-flex items-center gap-1.5 border border-[#7A6F61] bg-transparent hover:bg-[#7A6F61] text-[#22201E] hover:text-[#FAF9F6] text-[11px] tracking-[0.18em] uppercase px-6 py-3.5 self-start transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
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
