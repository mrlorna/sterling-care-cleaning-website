import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  CLEANING_SERVICES,
  SERVICE_FILTERS,
  type CleaningService,
  type ServiceCategory,
} from '../data/services';

interface ServicesPageProps {
  onSelectService: (serviceId: string) => void;
}

function ServiceCard({
  service,
  onSelectService,
}: {
  service: CleaningService;
  onSelectService: (serviceId: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group bg-white border border-[#E2E5E9]/80 hover:border-[#6E1F2E]/40 rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full bg-[#ECEEF0] overflow-hidden">
        {service.image && !imgFailed ? (
          <img
            src={service.image}
            alt={service.imageAlt ?? service.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#F5F6F7] text-[#3F464E]">
            <Sparkles className="w-8 h-8 text-[#6E1F2E] mb-2" />
            <span className="text-xs font-medium">{service.title}</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between text-xs text-[#68707A] mb-2">
          <span className="font-bold text-[#6E1F2E] tabular-nums">
            {service.number}
          </span>
          <span>{service.categoryLabel}</span>
        </div>

        <h2 className="text-xl font-bold text-[#1A1D21] leading-snug mb-2">
          {service.title}
        </h2>

        <p className="text-sm text-[#3F464E] leading-relaxed mb-5">
          {service.summary}
        </p>

        <div className="mt-auto pt-4 border-t border-[#ECEEF0] flex items-center justify-between gap-4">
          <span className="text-xs text-[#68707A] truncate">{service.scope}</span>

          <button
            type="button"
            onClick={() => onSelectService(service.id)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E1F2E] hover:text-[#1A1D21] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Service
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServicesPage({ onSelectService }: ServicesPageProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const filteredServices =
    activeFilter === 'all'
      ? CLEANING_SERVICES
      : CLEANING_SERVICES.filter((service) => service.category === activeFilter);

  return (
    <div>
      <PageHeader
        title="Services"
        backgroundImage="/src/assets/images/service_residential_clean_1798820010910.jpg"
      />

      <section className="bg-gradient-to-b from-[#F4F5F7] via-[#F9FAFB] to-[#ECEAEF] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Interactive category filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter cleaning services"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#E2E5E9] rounded-full shadow-xs"
            >
              {SERVICE_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#6E1F2E] text-white'
                        : 'text-[#3F464E] hover:text-[#1A1D21]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#68707A] tabular-nums">
              Showing {filteredServices.length} of {CLEANING_SERVICES.length} services
            </p>
          </div>

          {/* All 9 Services uniformly displayed with full photography */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelectService={onSelectService}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
