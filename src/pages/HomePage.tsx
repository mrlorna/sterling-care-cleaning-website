import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  CLEANING_SERVICES,
  COMPANY,
  type PageRoute,
} from '../data/services';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
}

const SPACES_CARED_FOR = [
  'Homes & Villas',
  'Apartments & Rentals',
  'Offices & Workplaces',
  'New Builds & Renovations',
  'Schools & Clinics',
  'Compounds & Events',
];

export function HomePage({ onNavigate, onSelectService }: HomePageProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  // Show the top 4 signature photo services on Home; View All opens all 9 on Services page
  const featuredServices = CLEANING_SERVICES.slice(0, 4);

  return (
    <div className="bg-[#EDEEF1]">
      {/* 1. Signature Gradient Hero — melts smoothly straight into the sheet below */}
      <section
        aria-label="Hero"
        className="relative min-h-[calc(100vh-1px)] lg:min-h-[780px] max-h-[960px] flex items-center overflow-hidden hero-sterling-canvas"
      >
        {!failedImages.hero && (
          <img
            src={COMPANY.heroImage}
            alt="Sterling Care cleaning specialist wiping a gleaming white marble countertop"
            referrerPolicy="no-referrer"
            onError={() => markFailed('hero')}
            className="absolute inset-0 w-full h-full object-cover object-[72%_20%] sm:object-[76%_18%] pointer-events-none select-none"
          />
        )}

        {failedImages.hero && (
          <div className="absolute inset-y-0 right-0 w-1/2 hidden lg:flex items-center justify-center">
            <Sparkles className="w-16 h-16 text-[#6E1F2E]/40" />
          </div>
        )}

        <div className="absolute inset-0 hero-sterling-fade pointer-events-none" />
        <div className="absolute inset-0 hero-sterling-top-glow pointer-events-none" />
        <div className="absolute inset-0 hero-sterling-bottom-fade pointer-events-none" />
        <div className="absolute inset-0 bg-[#ECEEF0]/68 md:bg-transparent pointer-events-none" />

        <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20 lg:pt-32 lg:pb-28">
          <div className="max-w-xl">
            <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-[-0.025em] leading-[1.08] text-[#1A1D21] text-balance mb-5">
              Spotless Spaces,
              <br />
              <span className="text-[#6E1F2E]">Sterling Results</span>
            </h1>

            <p className="text-base sm:text-[17px] text-[#3F464E] leading-relaxed max-w-md mb-8">
              Professional residential, commercial, and specialist cleaning from
              Makerere Kikoni, Kampala—let us handle the mess while you enjoy a
              clean, calm space.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={`tel:${COMPANY.phoneIntl}`}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#1A1D21] hover:bg-[#2E3339] transition-colors rounded-full whitespace-nowrap shrink-0 shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span className="tabular-nums">Call {COMPANY.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white bg-[#6E1F2E] hover:bg-[#561622] transition-colors rounded-full whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
              >
                Book An Appointment
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless continuous one-sheet gradient canvas (ZERO horizontal cut lines) */}
      <div className="home-seamless-sheet">
        {/* 2. Featured Cleaning Services Showcase */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-wider text-[#6E1F2E] mb-2">
                  Our Cleaning Services
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1D21] text-balance">
                  Care for every room, surface, and compound.
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E1F2E] hover:text-[#1A1D21] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
              >
                View All Services
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredServices.map((service) => (
                <article
                  key={service.id}
                  className="group bg-white/85 backdrop-blur-xs border border-[#E2E5E9]/70 hover:border-[#6E1F2E]/40 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEEF0]">
                    {!failedImages[service.id] ? (
                      <img
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        referrerPolicy="no-referrer"
                        onError={() => markFailed(service.id)}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-[#6E1F2E]" />
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <div className="flex items-center justify-between text-xs text-[#68707A] mb-2">
                      <span className="font-bold text-[#6E1F2E] tabular-nums">
                        {service.number}
                      </span>
                      <span>{service.categoryLabel}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#1A1D21] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#3F464E] leading-relaxed mb-5">
                      {service.summary}
                    </p>
                    <div className="mt-auto pt-4 flex items-center justify-between gap-4">
                      <span className="text-xs text-[#68707A] truncate">
                        {service.scope}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E1F2E] hover:text-[#1A1D21] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Book Now
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#1A1D21] hover:bg-[#6E1F2E] transition-colors rounded-full cursor-pointer shadow-sm"
              >
                View All Services
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 3. Spaces We Serve */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wider text-[#6E1F2E] mb-2">
                  Spaces We Serve
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1D21] text-balance mb-4">
                  Tailored care for living and working spaces.
                </h2>
                <p className="text-sm text-[#3F464E] leading-relaxed mb-7">
                  We adapt our team size, schedule, and tools to match your exact
                  environment across residential and commercial properties.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm font-medium text-[#1A1D21] mb-8">
                  {SPACES_CARED_FOR.map((space) => (
                    <li key={space} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#6E1F2E] shrink-0" />
                      <span>{space}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#6E1F2E] hover:bg-[#561622] transition-colors rounded-full cursor-pointer shadow-sm"
                >
                  View Our Gallery
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-7">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#ECEEF0] shadow-md">
                  {!failedImages.interior ? (
                    <img
                      src={COMPANY.interiorImage}
                      alt="Spotless modern living room in Kampala with gleaming light grey floors"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('interior')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-[#6E1F2E]" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Final Call-to-Action (flows directly on the same gradient sheet) */}
        <section className="py-20 lg:py-28">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <p className="text-xs font-semibold tracking-wider text-[#6E1F2E] mb-3">
              Ready When You Are
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1A1D21] leading-tight text-balance mb-4">
              Ready for a{' '}
              <span className="text-[#6E1F2E]">spotless space?</span>
            </h2>
            <p className="text-base text-[#3F464E] leading-relaxed max-w-lg mx-auto mb-8">
              Call, send a WhatsApp message, or book your appointment online with
              our Makerere Kikoni team.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`tel:${COMPANY.phoneIntl}`}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#1A1D21] hover:bg-[#2E3339] transition-colors rounded-full whitespace-nowrap shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span className="tabular-nums">Call {COMPANY.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#6E1F2E] hover:bg-[#561622] transition-colors rounded-full whitespace-nowrap shadow-sm cursor-pointer"
              >
                Book An Appointment
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#1A1D21] bg-white/90 hover:bg-white transition-colors rounded-full whitespace-nowrap shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#6E1F2E]" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
