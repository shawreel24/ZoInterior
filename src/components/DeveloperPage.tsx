import { ArrowLeft, MessageCircle } from 'lucide-react';

interface DeveloperPageProps {
  onBack: () => void;
}

export function DeveloperPage({ onBack }: DeveloperPageProps) {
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
            <span>Back to Website</span>
          </button>

          <span className="font-serif text-base sm:text-lg tracking-[0.08em] text-[#22201E]">
            ZO INTERIOR &amp; CO.
          </span>

          <span className="w-24 hidden sm:inline" />
        </div>
      </div>

      {/* Developer Details */}
      <main className="max-w-3xl mx-auto px-6 sm:px-10 py-20 sm:py-28">
        <div className="bg-[#FAF9F6] border border-[#E2DDD4] p-8 sm:p-12">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-4">
            Website Development
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl leading-[1.1] text-[#22201E] mb-4">
            Isak Roluahpuia and Team
          </h1>

          <p className="text-[15.5px] leading-[1.7] text-[#5C5750] mb-8 max-w-xl">
            Designed and developed for ZO INTERIOR &amp; CO. For web
            development enquiries, support, or new projects, reach out directly
            on WhatsApp.
          </p>

          <div className="border-t border-[#E2DDD4] pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#7A6F61] mb-1">
                WhatsApp
              </p>
              <p className="text-base font-medium text-[#22201E]">
                +91 8119947383
              </p>
            </div>

            <a
              href="https://wa.me/918119947383"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#7A6F61] hover:bg-[#645A4E] text-[#FAF9F6] text-[11px] tracking-[0.18em] uppercase px-6 py-3.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact Me on WhatsApp</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
