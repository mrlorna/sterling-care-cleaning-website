import { useState } from 'react';
import { ArrowRight, Compass, Eye, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  COMPANY,
  COMPANY_STORY,
  TEAM_MEMBERS,
  type PageRoute,
} from '../data/services';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="bg-white">
      {/* Full-bleed darkened team group photo hero with just "About Us" */}
      <PageHeader
        title="About Us"
        backgroundImage={COMPANY.teamGroupImage}
        objectPosition="50% 24%"
      />

      {/* Our Story & Inspiration */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-white via-[#F6F6F8] to-[#F2F3F5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-widest text-[#6E1F2E] mb-3">
                Est. {COMPANY.founded} · Makerere Kikoni
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#1A1D21] leading-[1.08] text-balance">
                Started small.
                <br />
                <span className="text-[#6E1F2E]">Built on care.</span>
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg text-[#3F464E] leading-relaxed">
                {COMPANY_STORY.inspiration}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#6E1F2E] hover:bg-[#561622] rounded-full transition-colors cursor-pointer"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex items-center px-6 py-3 text-sm font-semibold text-[#1A1D21] bg-white hover:bg-[#ECEEF0] border border-[#E2E5E9] rounded-full transition-colors cursor-pointer"
                >
                  See Our Work
                </button>
              </div>
            </div>
          </div>

          {/* Bold Gen-Z Editorial Bento Grid for Mission, Vision & Values */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Mission Card — Deep Charcoal statement block */}
            <article className="md:col-span-7 bg-[#1A1D21] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between min-h-[260px] transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-[#E6B9C1]">
                  01 / MISSION
                </span>
                <Compass className="w-6 h-6 text-[#E6B9C1]" />
              </div>
              <div className="mt-10">
                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
                  Our Mission
                </h3>
                <p className="text-base text-[#D1D5DB] leading-relaxed max-w-xl">
                  {COMPANY_STORY.mission}
                </p>
              </div>
            </article>

            {/* Vision Card — Rich Maroon statement block */}
            <article className="md:col-span-5 bg-gradient-to-br from-[#6E1F2E] to-[#4A131E] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between min-h-[260px] transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-[#F0C8D0]">
                  02 / VISION
                </span>
                <Eye className="w-6 h-6 text-[#F0C8D0]" />
              </div>
              <div className="mt-10">
                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
                  Our Vision
                </h3>
                <p className="text-base text-white/90 leading-relaxed">
                  {COMPANY_STORY.vision}
                </p>
              </div>
            </article>

            {/* 3 Core Values — Expressive oversized-number monochrome-plus-maroon tiles */}
            {COMPANY_STORY.values.map((value, idx) => (
              <article
                key={value.title}
                className={`md:col-span-4 rounded-3xl p-8 flex flex-col justify-between min-h-[210px] transition-transform duration-300 hover:-translate-y-1 ${
                  idx === 1
                    ? 'bg-[#EAEBEF] text-[#1A1D21]'
                    : 'bg-white text-[#1A1D21] border border-[#E2E5E9]/80'
                }`}
              >
                <span className="text-5xl font-extrabold tracking-tighter text-[#6E1F2E]/20 leading-none select-none">
                  0{idx + 1}
                </span>
                <div className="mt-8">
                  <h3 className="text-2xl font-extrabold tracking-tight text-[#1A1D21] mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-[#3F464E] leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section — Big bold title "Team" */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-[#F2F3F5] to-[#E6E3E6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-[#1A1D21] mb-12">
            Team
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="group bg-white/95 rounded-3xl overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#ECEEF0]">
                  {!failedImages[member.id] ? (
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      referrerPolicy="no-referrer"
                      onError={() => markFailed(member.id)}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-[#6E1F2E]" />
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-extrabold text-[#1A1D21] leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#6E1F2E] mt-0.5 mb-3">
                    {member.role}
                  </p>
                  <p className="text-xs text-[#3F464E] leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
