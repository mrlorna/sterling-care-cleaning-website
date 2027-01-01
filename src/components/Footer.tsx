import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  CLEANING_SERVICES,
  COMPANY,
  NAV_ITEMS,
  type PageRoute,
} from '../data/services';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
}

export function Footer({
  currentPage,
  onNavigate,
  onSelectService,
}: FooterProps) {
  const year = new Date().getFullYear();
  const footerServices = CLEANING_SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#1A1D21] text-[#D1D5DB] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Logo emblem ONLY + brief brand description */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3.5 text-left cursor-pointer group"
              aria-label={COMPANY.name}
            >
              <img
                src={COMPANY.logoFooterPath}
                alt=""
                className="h-13 sm:h-14 w-auto object-contain shrink-0 transition-transform group-hover:scale-[1.03]"
              />
              <span className="text-base sm:text-[17px] font-bold tracking-tight text-white leading-snug">
                {COMPANY.name}
              </span>
            </button>

            <p className="text-sm text-[#B8C0C9] leading-relaxed max-w-xs">
              Professional residential, commercial, and specialist cleaning care
              based in Makerere Kikoni, Kampala.
            </p>

            <div className="pt-1 flex items-center gap-3">
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#6E1F2E] hover:bg-[#842639] rounded-full transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <a
                href={`tel:${COMPANY.phoneIntl}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Us
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`transition-colors cursor-pointer ${
                      currentPage === item.id
                        ? 'text-[#E6B9C1] font-medium'
                        : 'text-[#B8C0C9] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerServices.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="text-[#B8C0C9] hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-[#B8C0C9]">
              <li>
                <a
                  href={`tel:${COMPANY.phoneIntl}`}
                  className="flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E6B9C1] shrink-0 mt-0.5" />
                  <span className="tabular-nums">{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#E6B9C1] shrink-0 mt-0.5" />
                  <span>{COMPANY.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E6B9C1] shrink-0 mt-0.5" />
                <span>{COMPANY.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E6B9C1] shrink-0 mt-0.5" />
                <span>{COMPANY.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9CA3AF]">
          <p className="tabular-nums">
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p>{COMPANY.location}</p>
        </div>
      </div>
    </footer>
  );
}
