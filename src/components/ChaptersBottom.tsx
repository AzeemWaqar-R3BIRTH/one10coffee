import { useState } from 'react';
import {
  Camera,
  Download,
  ExternalLink,
  Globe,
  MapPin,
  MessageSquare,
  RotateCcw,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import {
  AGENCY_CONFIG,
  CH05_DM_FLOWS,
  CH05_SEARCH_PILLARS,
  CH05_WEBSITE_FEATURES,
  CH06_LAUNCH_PHASES,
  CH06_PRODUCTION_SPEC,
  CH07_ACCOUNTABILITY_PILLARS,
  CH07_DISCLAIMER,
  CH07_LONG_TERM_PHASES,
  CH07_ROADMAP_90_DAY,
  CH08_CLIENT_RESPONSIBILITIES,
  CH08_CLOSING_STATEMENT,
  CH08_DELIVERABLES,
  CH08_PRICING,
  CH08_SEPARATE_EXPENSES,
  CH08_STANDALONE_WEBSITE_QUOTE,
  CLIENT_CONFIG,
} from '../data/proposalData';
import { RexMediaLogo } from './RexMediaLogo';

interface ChaptersBottomProps {
  onDownloadPdf: () => void;
  onOpenBooking: () => void;
  onReplayIntro: () => void;
}

export function ChaptersBottom({
  onDownloadPdf,
  onOpenBooking,
  onReplayIntro,
}: ChaptersBottomProps) {
  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState(0);
  const [pdfSaved, setPdfSaved] = useState(false);
  const activeLaunchPhase = CH06_LAUNCH_PHASES[selectedPhaseIdx] ?? CH06_LAUNCH_PHASES[0];

  const handleDownloadClick = () => {
    onDownloadPdf();
    setPdfSaved(true);
    window.setTimeout(() => setPdfSaved(false), 2400);
  };

  return (
    <>
      {/* =================================================================== */}
      {/* CHAPTER 05 · WEBSITE, SEARCH (SEO/GEO/AIO), MAPS & DM AUTOMATION    */}
      {/* =================================================================== */}
      <section id="chapter-05" className="border-b-2 border-[#09090B] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.22em] text-[#C2410C]">
            Chapter 05 · Search Clarity & Enquiry Capture
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[0.96] text-[#09090B] balance-headline">
            Karachi Search Visibility, Zero Lost DMs & Optional 3D Website Add On
          </h2>

          {/* Standalone 3D Website Add On + DM Automation */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="border-2 border-[#09090B] bg-[#F4F4F6] p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center justify-between border-b-2 border-[#09090B] pb-4">
                <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                  Standalone Project Option · Excluded From Retainer
                </span>
                <Globe className="h-5 w-5 text-[#09090B]" />
              </div>
              <h3 className="mt-4 font-display text-3xl font-extrabold uppercase text-[#09090B]">
                Bespoke 3D Interactive Cafe Website
              </h3>
              <p className="mt-2 text-sm text-zinc-700">
                Offered and quoted separately from the monthly marketing retainer as a custom 3D hospitality experience (domain & hosting billed separately).
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-zinc-800">
                {CH05_WEBSITE_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-2 border-[#09090B] bg-[#09090B] p-6 sm:p-8 text-white lg:col-span-6 brutal-shadow-orange">
              <div className="flex items-center justify-between border-b-2 border-zinc-700 pb-4">
                <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#F97316]">
                  Instagram DM Automation & Handover
                </span>
                <MessageSquare className="h-5 w-5 text-[#F97316]" />
              </div>
              <h3 className="mt-4 font-display text-3xl font-extrabold uppercase text-white">
                Instant Hospitality Without False Table Promises
              </h3>
              <p className="mt-2 text-sm text-zinc-300">
                Collects and routes menu requests, directions and booking enquiries cleanly while handing complex requests straight to cafe staff.
              </p>
              <div className="mt-5 space-y-3">
                {CH05_DM_FLOWS.map((flow) => (
                  <div key={flow.trigger} className="border border-zinc-700 bg-[#141418] p-3.5">
                    <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#F97316]">
                      {flow.trigger}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-200">{flow.action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SEO, GEO & AIO Plain Business Explanation */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CH05_SEARCH_PILLARS.map((pillar) => (
              <div key={pillar.code} className="border-2 border-[#09090B] bg-white p-6">
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.2em] text-[#C2410C]">
                  {pillar.code}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-[#09090B]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">{pillar.plainMeaning}</p>
                <ul className="mt-4 space-y-1.5 border-t border-zinc-200 pt-3 text-xs font-medium text-zinc-800">
                  {pillar.activities.map((act) => (
                    <li key={act} className="flex items-start gap-2">
                      <span className="text-[#EA580C]">·</span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Google Business Profile & Founder / Brand Authority */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border-2 border-[#09090B] bg-[#F4F4F6] p-6">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#C2410C]" />
                <h3 className="font-display text-2xl font-extrabold uppercase text-[#09090B]">
                  Google Business Profile & Maps Visibility
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                Verified opening hours, category precision, crisp menu photography, website link routing and review response guidance for Karachi local search. No guaranteed specific Maps ranking positions are promised.
              </p>
            </div>

            <div className="border-2 border-[#09090B] bg-[#141418] p-6 text-white">
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-[#F97316]">
                Hospitality Narrative
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-extrabold uppercase text-white">
                Brand Voice & Hospitality Storytelling
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                Behind the scenes craft, barista preparation stories and brand ethos keep One 10 Cafe personal, memorable and anchored in genuine Karachi hospitality rather than faceless templates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 06 · 5 PHASE LAUNCH, CONTENT PRODUCTION & FUNNEL            */}
      {/* =================================================================== */}
      <section id="chapter-06" className="border-b-2 border-[#09090B] bg-[#F4F4F6]">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.22em] text-[#C2410C]">
            Chapter 06 · Launch Strategy & Production Engine
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[0.96] text-[#09090B] balance-headline">
            Five Phase Launch Rollout & 20 Monthly Studio Grade Assets
          </h2>

          {/* Interactive 5-Phase Launch Switcher */}
          <div className="mt-8 border-2 border-[#09090B] bg-white brutal-shadow-black">
            <div className="grid grid-cols-2 md:grid-cols-5 border-b-2 border-[#09090B] bg-zinc-800 gap-[1px]">
              {CH06_LAUNCH_PHASES.map((lp, idx) => {
                const active = idx === selectedPhaseIdx;
                const shortTitle = lp.title.split(' ').slice(0, 2).join(' ');
                return (
                  <button
                    key={lp.phase}
                    type="button"
                    onClick={() => setSelectedPhaseIdx(idx)}
                    className={`min-h-[52px] px-3 py-2.5 text-left transition-colors ${
                      idx === 4 ? 'col-span-2 md:col-span-1' : ''
                    } ${
                      active
                        ? 'bg-[#EA580C] text-white'
                        : 'bg-[#09090B] text-zinc-300 hover:bg-[#141418] hover:text-white'
                    }`}
                  >
                    <span className="block font-mono-tabular text-[11px] font-bold uppercase tracking-wider opacity-90">
                      {lp.phase}
                    </span>
                    <span className="mt-0.5 block font-display text-sm sm:text-base font-bold uppercase tracking-wide leading-none">
                      {shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-[#C2410C]">
                  {activeLaunchPhase.phase} · {activeLaunchPhase.windowLabel}
                </p>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#09090B]">
                  {activeLaunchPhase.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-700">
                  {activeLaunchPhase.objective}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-zinc-800">
                  {activeLaunchPhase.actions.map((act) => (
                    <li key={act} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                <div className="border-2 border-[#09090B] bg-[#141418] p-5 text-white">
                  <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                    Phase Execution Cadence
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-extrabold uppercase text-white">
                    {activeLaunchPhase.windowLabel}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    Sequenced exclusively for {CLIENT_CONFIG.brandName} in {CLIENT_CONFIG.cityFocus} so organic identity, content quality and search clarity lock in before paid scaling.
                  </p>
                </div>

                <div className="border-2 border-[#09090B] bg-[#F4F4F6] p-5">
                  <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                    Commercial Scope Note
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-700">
                    Micro influencer research, outreach and 7 to 14 day visit scheduling are included. Venue logistics, complimentary hospitality, event production and paid celebrity talent require separate approval.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Production Spec + Pure Typographic Gear Architecture */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="border-2 border-[#09090B] bg-[#09090B] p-6 sm:p-8 text-white lg:col-span-5 flex flex-col justify-between brutal-shadow-orange">
              <div>
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
                  Visual Production Standard
                </p>
                <h3 className="mt-2 font-display text-3xl font-extrabold uppercase leading-none text-white">
                  Dedicated On Location Gear Stack
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Every monthly shoot brings dedicated mirrorless optics, controlled lighting and clean audio capture directly to One 10 Cafe rather than relying on casual smartphone clips.
                </p>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-zinc-800 pt-5 text-xs font-mono-tabular text-zinc-200">
                {CH06_PRODUCTION_SPEC.equipment.map((eq) => (
                  <li key={eq} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]" />
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-2 border-[#09090B] bg-white p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#09090B] pb-4">
                  <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                    Monthly Production Commitment
                  </span>
                  <Camera className="h-5 w-5 text-[#09090B]" />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="border-2 border-[#09090B] bg-[#F4F4F6] p-3 sm:p-4">
                    <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#09090B]">12</p>
                    <p className="mt-1 font-mono-tabular text-[10px] sm:text-[11px] uppercase text-zinc-600 leading-tight">Flagship Reels</p>
                  </div>
                  <div className="border-2 border-[#09090B] bg-[#F4F4F6] p-3 sm:p-4">
                    <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#09090B]">08</p>
                    <p className="mt-1 font-mono-tabular text-[10px] sm:text-[11px] uppercase text-zinc-600 leading-tight">Static Posts</p>
                  </div>
                  <div className="border-2 border-[#09090B] bg-[#EA580C] p-3 sm:p-4 text-white">
                    <p className="font-mono-tabular text-2xl sm:text-3xl font-bold">20</p>
                    <p className="mt-1 font-mono-tabular text-[10px] sm:text-[11px] uppercase leading-tight">Monthly Assets</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {CH06_PRODUCTION_SPEC.workflow.map((w) => (
                    <div key={w.stage} className="border border-zinc-300 bg-[#F4F4F6] p-3.5">
                      <p className="font-mono-tabular text-xs font-bold uppercase text-[#09090B]">{w.stage}</p>
                      <ul className="mt-2 space-y-1 text-xs text-zinc-700">
                        {w.steps.map((s) => (
                          <li key={s}>· {s}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 font-mono-tabular text-xs text-zinc-600">
                Output Mix: 12 Reels + 8 Static Posts delivered monthly with platform tailored framing and captions.
              </p>
            </div>
          </div>

          {/* 4-Platform Distribution + 4-Stage Funnel */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border-2 border-[#09090B] bg-white p-6">
              <h3 className="font-display text-2xl font-extrabold uppercase text-[#09090B]">
                Tailored Four Platform Distribution
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CH06_PRODUCTION_SPEC.platforms.map((plat) => (
                  <div key={plat.name} className="border border-[#09090B] bg-[#F4F4F6] p-3.5">
                    <p className="font-display text-xl font-bold uppercase text-[#C2410C]">{plat.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-700">{plat.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-2 border-[#09090B] bg-[#09090B] p-6 text-white">
              <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                Four Stage Performance Marketing Funnel
              </h3>
              <div className="mt-4 space-y-3">
                {CH06_PRODUCTION_SPEC.funnelStages.map((fs) => (
                  <div key={fs.stage} className="flex flex-col justify-between gap-1 border border-zinc-700 bg-[#141418] p-3.5 sm:flex-row sm:items-center">
                    <span className="font-mono-tabular text-xs font-bold uppercase text-[#F97316]">{fs.stage}</span>
                    <span className="text-xs text-zinc-200">{fs.metricFocus}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 07 · 90 DAY ROADMAP, BENCHMARKS & DISCLAIMER                */}
      {/* =================================================================== */}
      <section id="chapter-07" className="border-b-2 border-[#09090B] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.22em] text-[#C2410C]">
            Chapter 07 · 90 Day Rollout & Measurement
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[0.96] text-[#09090B] balance-headline">
            Structured 90 Day Launch Sequence & 12 Month Horizon
          </h2>
          <p className="mt-3 max-w-3xl text-sm text-zinc-700">
            Timeline adapts dynamically to One 10 Cafe actual opening readiness. Paid campaigns launch only after organic identity and launch assets are ready.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CH07_ROADMAP_90_DAY.map((month) => (
              <div key={month.phase} className="border-2 border-[#09090B] bg-[#F4F4F6] p-6 brutal-shadow-black">
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                  {month.phase} · {month.window}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-[#09090B]">
                  {month.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-700">{month.objective}</p>
                <ul className="mt-4 space-y-2 border-t border-zinc-300 pt-4 text-xs leading-relaxed text-zinc-800">
                  {month.milestones.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Months 04 to 12 Continuation */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {CH07_LONG_TERM_PHASES.map((lt) => (
              <div key={lt.window} className="border-2 border-[#09090B] bg-white p-5">
                <p className="font-mono-tabular text-xs font-bold uppercase text-[#C2410C]">{lt.window}</p>
                <p className="mt-1.5 text-sm font-semibold text-[#09090B]">{lt.focus}</p>
              </div>
            ))}
          </div>

          {/* Accountability Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CH07_ACCOUNTABILITY_PILLARS.map((ap) => (
              <div key={ap.title} className="border-2 border-[#09090B] bg-[#09090B] p-6 text-white">
                <h3 className="font-display text-2xl font-bold uppercase text-[#F97316]">{ap.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-200">{ap.body}</p>
              </div>
            ))}
          </div>

          {/* Expectation Disclaimer */}
          <div className="mt-8 leak-surface p-6">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#991B1B]">
              Transparent Marketing Expectation Disclaimer
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#7F1D1D]">{CH07_DISCLAIMER}</p>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 08 · COMMERCIAL INVESTMENT & CLOSING PARTNERSHIP            */}
      {/* =================================================================== */}
      <section id="chapter-08" className="bg-[#09090B] text-white">
        <div className="hazard-stripe" />
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.22em] text-[#F97316]">
            Chapter 08 · Commercial Scope & Investment
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[0.96] text-white balance-headline">
            Monthly Retainer Investment, Standalone 3D Website Quote & Scope Terms
          </h2>

          {/* Confirmed Monthly Retainer Banner */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-2 border-[#EA580C] bg-[#141418] p-6 sm:p-8 lg:grid-cols-3 brutal-shadow-orange">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-wider text-zinc-400">
                Total Monthly Retainer Cost
              </p>
              <p className="mt-1 font-mono-tabular text-3xl sm:text-4xl font-bold text-white">
                {CH08_PRICING.monthlyFeeFormatted} <span className="text-lg font-normal text-zinc-400">/ mo</span>
              </p>
              <p className="mt-1 text-xs text-zinc-300">{CH08_PRICING.paymentTerms}</p>
            </div>

            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-wider text-zinc-400">
                {CH08_PRICING.billingModelLabel}
              </p>
              <p className="mt-1 font-mono-tabular text-3xl sm:text-4xl font-bold text-[#F97316]">
                07 Disciplines
              </p>
              <p className="mt-1 text-xs text-zinc-300">{CH08_PRICING.initialCadenceNote}</p>
            </div>

            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-wider text-zinc-400">
                Ads Budget
              </p>
              <p className="mt-1 font-mono-tabular text-2xl sm:text-3xl font-bold text-white">
                {CH08_PRICING.adBudgetMinFormatted} to {CH08_PRICING.adBudgetMaxFormatted} <span className="text-base font-normal text-zinc-400">/ mo</span>
              </p>
              <p className="mt-1 text-xs text-zinc-300">Direct platform spend starting Month 2</p>
            </div>
          </div>

          {/* Standalone 3D Website Separate Quotation Block */}
          <div className="mt-8 border-2 border-white bg-[#141418] p-6 sm:p-8 brutal-shadow-orange">
            <div className="flex flex-col gap-3 border-b border-zinc-700 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
                  {CH08_STANDALONE_WEBSITE_QUOTE.label}
                </p>
                <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
                  {CH08_STANDALONE_WEBSITE_QUOTE.title}
                </h3>
              </div>
              <div className="w-fit border-2 border-[#EA580C] bg-[#EA580C] px-4 py-2.5 font-mono-tabular text-base sm:text-lg font-bold text-white whitespace-nowrap shrink-0">
                {CH08_STANDALONE_WEBSITE_QUOTE.priceRangeFormatted}
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-200">
              {CH08_STANDALONE_WEBSITE_QUOTE.summary}
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-3">
              {CH08_STANDALONE_WEBSITE_QUOTE.tiers.map((tier) => (
                <div key={tier} className="border border-zinc-700 bg-[#09090B] p-4 text-xs leading-relaxed text-zinc-200">
                  <Check className="mb-2 h-4 w-4 text-[#F97316]" />
                  <span>{tier}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bundled Monthly Deliverables (01 to 07, Total Cost Only, No Itemized Prices) */}
          <div className="mt-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-3xl font-extrabold uppercase text-white">
                Included Monthly Deliverables (Items 01 to 07)
              </h3>
              <span className="font-mono-tabular text-sm font-bold text-[#F97316]">
                TOTAL RETAINER: {CH08_PRICING.monthlyFeeFormatted} / MONTH
              </span>
            </div>

            {CH08_DELIVERABLES.map((item) => (
              <div
                key={item.index}
                className="border-2 border-zinc-700 bg-[#141418] p-5 sm:p-6 transition-colors hover:border-[#EA580C]"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#F97316]">
                      Deliverable {item.index}
                    </span>
                    <h4 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
                      {item.title}
                    </h4>
                  </div>
                  <div className="w-fit border-2 border-zinc-600 bg-[#09090B] px-3.5 py-1.5 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#F97316] whitespace-nowrap shrink-0">
                    Included
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-200">{item.summary}</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-zinc-800 pt-3 text-xs text-zinc-300">
                  {item.details.map((d) => (
                    <span key={d} className="inline-flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-[#F97316]" />
                      <span>{d}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Ads Budget + Exclusions + Responsibilities */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="border-2 border-[#F97316] bg-[#141418] p-6">
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Ads Budget
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-white">
                {CH08_PRICING.adBudgetMinFormatted} to {CH08_PRICING.adBudgetMaxFormatted} / Mo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Funded directly by One 10 Cafe to Meta, TikTok and Google. Suggested start around {CH08_PRICING.adBudgetSuggestedStart} in Month 2, scaling toward {CH08_PRICING.adBudgetMaxFormatted} when campaign results justify expansion. Reviewed after 90 days.
              </p>
            </div>

            <div className="border-2 border-zinc-700 bg-[#141418] p-6">
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Out of Scope & Separate Expenses
              </p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-300">
                {CH08_SEPARATE_EXPENSES.map((exp) => (
                  <li key={exp}>· {exp}</li>
                ))}
              </ul>
            </div>

            <div className="border-2 border-zinc-700 bg-[#141418] p-6">
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Client Responsibilities & Terms
              </p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-300">
                {CH08_CLIENT_RESPONSIBILITIES.map((resp) => (
                  <li key={resp}>· {resp}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Closing Partnership CTA Card */}
          <div className="mt-12 border-2 border-[#EA580C] bg-[#141418] p-6 sm:p-12 text-white brutal-shadow-orange">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.22em] text-[#F97316]">
              {AGENCY_CONFIG.name} × {CLIENT_CONFIG.brandName}
            </p>
            <blockquote className="mt-4 max-w-4xl font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.02] text-white balance-headline">
              “{CH08_CLOSING_STATEMENT}”
            </blockquote>
            <p className="mt-4 text-sm text-zinc-300">
              {AGENCY_CONFIG.name} · {AGENCY_CONFIG.tagline} · Complete Brand Development & Marketing Partnership for {CLIENT_CONFIG.brandName}, {CLIENT_CONFIG.cityFocus}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 border-2 border-white bg-[#EA580C] px-6 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#C2410C] whitespace-nowrap"
              >
                <span>Order Your Growth</span>
                <ArrowUpRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleDownloadClick}
                className={`inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 border-2 px-6 py-3 font-mono-tabular text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  pdfSaved
                    ? 'border-[#F97316] bg-[#141418] text-[#F97316]'
                    : 'border-white bg-white text-[#09090B] hover:bg-[#F4F4F6]'
                }`}
              >
                {pdfSaved ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
                <span>{pdfSaved ? 'Proposal PDF Downloaded' : 'Download Full Proposal PDF'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t-2 border-zinc-800 bg-[#09090B] px-4 py-10 sm:px-6 lg:px-10">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2">
              <RexMediaLogo variant="light" />
              <p className="font-mono-tabular text-xs text-zinc-400">
                {AGENCY_CONFIG.tagline} · Prepared for {CLIENT_CONFIG.brandName} ({CLIENT_CONFIG.cityFocus})
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs font-mono-tabular text-zinc-300">
              <a
                href={AGENCY_CONFIG.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 hover:text-[#F97316]"
              >
                <span>{AGENCY_CONFIG.websiteLabel}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={`mailto:${AGENCY_CONFIG.email}`}
                className="inline-flex min-h-[44px] items-center hover:text-[#F97316]"
              >
                {AGENCY_CONFIG.email}
              </a>
              <a
                href={AGENCY_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center hover:text-[#F97316]"
              >
                {AGENCY_CONFIG.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-zinc-700 bg-[#141418] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:border-[#EA580C]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Intro</span>
              </button>
            </div>
          </div>
        </footer>
      </section>
    </>
  );
}
