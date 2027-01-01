import { useState } from 'react';
import { ArrowRight, MapPin, Sparkles, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  COMPANY,
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
  type PageRoute,
} from '../data/services';

interface GalleryPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const filteredItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div>
      <PageHeader
        title="Gallery"
        backgroundImage={COMPANY.interiorImage}
      />

      <section className="bg-gradient-to-b from-[#F4F5F7] via-[#F9FAFB] to-[#E8E5E8] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter gallery"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#E2E5E9] rounded-full shadow-xs"
            >
              {GALLERY_FILTERS.map((filter) => {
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
              {filteredItems.length} featured spaces
            </p>
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-[#E2E5E9]/80 hover:border-[#6E1F2E]/40 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="text-left flex flex-col h-full cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECEEF0]">
                    {!failedImages[item.id] ? (
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.area}`}
                        referrerPolicy="no-referrer"
                        onError={() => markFailed(item.id)}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-[#6E1F2E]" />
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between text-xs text-[#68707A] mb-2">
                      <span className="font-semibold text-[#6E1F2E]">
                        {item.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {item.area}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-[#1A1D21] leading-snug mb-1.5">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#3F464E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#6E1F2E] hover:bg-[#561622] transition-colors rounded-full cursor-pointer shadow-sm"
            >
              Book a Similar Clean
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 bg-[#1A1D21]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl border border-[#E2E5E9]"
          >
            <div className="relative aspect-[16/10] bg-[#ECEEF0]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-[#1A1D21] hover:bg-[#6E1F2E] hover:text-white transition-colors shadow-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#6E1F2E] mb-1">
                  {activeItem.categoryLabel} · {activeItem.area}
                </p>
                <h3 className="text-xl font-bold text-[#1A1D21]">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#3F464E] mt-1">
                  {activeItem.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveItem(null);
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#6E1F2E] hover:bg-[#561622] rounded-full whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
