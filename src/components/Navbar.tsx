import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY, NAV_ITEMS, type PageRoute } from '../data/services';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  const isHome = currentPage === 'home';

  return (
    <header
      className={`w-full z-40 transition-colors ${
        isHome
          ? 'absolute top-0 left-0 right-0 bg-transparent'
          : 'sticky top-0 bg-white/95 backdrop-blur-md border-b border-[#E2E5E9]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-10 xl:px-12 h-22 flex items-center justify-between gap-4 lg:gap-6">
        {/* Left: Transparent logo emblem + full company name beside it */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center gap-2.5 lg:gap-3 shrink-0 cursor-pointer focus-visible:rounded-sm group text-left"
          aria-label={COMPANY.name}
          title={COMPANY.name}
        >
          <img
            src={COMPANY.logoPath}
            alt=""
            className="h-11 sm:h-12 lg:h-[52px] w-auto object-contain shrink-0 transition-transform group-hover:scale-[1.03]"
          />
          <span className="text-[13px] lg:text-[15px] font-bold tracking-tight text-[#1A1D21] leading-tight whitespace-nowrap group-hover:text-[#6E1F2E] transition-colors">
            <span className="hidden lg:inline">{COMPANY.name}</span>
            <span className="lg:hidden">{COMPANY.shortName}</span>
          </span>
        </button>

        {/* Center: Home · About · Gallery · Services · Contact */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-5 lg:gap-7 xl:gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#6E1F2E] font-semibold'
                    : 'text-[#1A1D21]/85 hover:text-[#6E1F2E]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="block absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#6E1F2E] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Dark charcoal rounded pill Call button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`tel:${COMPANY.phoneIntl}`}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#1A1D21] hover:bg-[#6E1F2E] transition-colors rounded-full whitespace-nowrap shrink-0 shadow-xs"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="tabular-nums">Call {COMPANY.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1A1D21] bg-white/85 hover:bg-white rounded-full border border-[#E2E5E9]/80 transition-colors cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white border-y border-[#E2E5E9] px-5 py-4 shadow-lg">
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#ECEEF0]">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`py-3 text-left text-sm font-medium cursor-pointer ${
                    active ? 'text-[#6E1F2E] font-semibold' : 'text-[#1A1D21]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="pt-4">
            <a
              href={`tel:${COMPANY.phoneIntl}`}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#1A1D21] hover:bg-[#6E1F2E] rounded-full transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="tabular-nums">Call {COMPANY.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
