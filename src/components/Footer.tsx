import { ArrowUp } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';
import { NAV_ITEMS } from './Header';

interface FooterProps {
  onOpenAdminPage: () => void;
}

export function Footer({ onOpenAdminPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E2DDD4] bg-[#F6F4EF] text-[#5C5750]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E2DDD4]">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <p className="font-serif text-xl tracking-[0.06em] text-[#22201E] mb-3">
              {CONTACT_CONFIG.studioName}
            </p>
            <p className="text-sm leading-relaxed max-w-sm mb-2">
              An interior design studio based in {CONTACT_CONFIG.location},
              creating warm, calm, and luxurious residential and commercial
              spaces.
            </p>
            <p className="font-serif italic text-sm text-[#7A6F61]">
              {CONTACT_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#22201E] mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-xs tracking-[0.16em] uppercase hover:text-[#22201E] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenAdminPage}
                  className="text-xs tracking-[0.16em] uppercase text-[#7A6F61] hover:text-[#22201E] transition-colors cursor-pointer"
                >
                  ADMIN LOGIN
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#22201E] mb-4">
              Studio Details
            </p>
            <div className="space-y-2.5 text-sm">
              <p>{CONTACT_CONFIG.location}</p>
              <p>
                {CONTACT_CONFIG.emailConfirmed ? (
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="hover:text-[#22201E] underline underline-offset-4"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                ) : (
                  <span>
                    {CONTACT_CONFIG.email}{' '}
                    <span className="text-xs text-[#7A6F61]">
                      (unconfirmed placeholder)
                    </span>
                  </span>
                )}
              </p>
              {CONTACT_CONFIG.instagramUrl &&
              CONTACT_CONFIG.instagramConfirmed ? (
                <p>
                  <a
                    href={CONTACT_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#22201E] underline underline-offset-4"
                  >
                    Instagram &middot; {CONTACT_CONFIG.instagramHandle}
                  </a>
                </p>
              ) : (
                <p>
                  Instagram &middot; {CONTACT_CONFIG.instagramHandle}{' '}
                  <span className="text-xs text-[#7A6F61]">(unconfirmed)</span>
                </p>
              )}
            </div>
          </div>

          {/* Developer Credit & WhatsApp */}
          <div className="md:col-span-3">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#22201E] mb-4">
              Developer
            </p>
            <div className="space-y-2 text-sm">
              <p className="text-[#22201E] font-medium">
                Isak Roluahpuia and Team
              </p>
              <p>
                <a
                  href="https://wa.me/918119947383"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block underline underline-offset-4 text-[#5C5750] hover:text-[#22201E] transition-colors"
                >
                  Contact Me on WhatsApp (8119947383)
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7A6F61]">
          <p>
            &copy; {currentYear} {CONTACT_CONFIG.studioName} All rights
            reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#5C5750] hover:text-[#22201E] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
