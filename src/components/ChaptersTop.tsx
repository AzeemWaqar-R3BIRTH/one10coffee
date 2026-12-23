import { ExternalLink, ShieldAlert, Check, ArrowRight, Sparkles } from 'lucide-react';
import {
  AGENCY_CONFIG,
  CH01_PHILOSOPHY,
  CH01_WAITING_VS_GAINS,
  CH02_AUDIT_LEAKS,
  CH02_AUDIT_STRENGTHS,
  CH02_CASE_STUDIES,
  CH02_OBJECTIVES,
  CH03_COMPETITORS,
  CH04_ECOSYSTEM_CHAIN,
  CLIENT_CONFIG,
} from '../data/proposalData';
import { GrowthSystem2D } from './GrowthSystem2D';

export function ChaptersTop() {
  return (
    <>
      {/* =================================================================== */}
      {/* CHAPTER 01 · PAIN-POINT HOOK & VERIFIED CLIENT BRIEF                */}
      {/* =================================================================== */}
      <section id="chapter-01" className="border-b-2 border-[#09090B] bg-white">
        <div className="hazard-stripe" />
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left Diagnostic Hook */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.22em] text-[#C2410C]">
                  Chapter 01 · Diagnostic Brief · {CLIENT_CONFIG.cityFocus}
                </p>
                <h1 className="mt-4 font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold uppercase leading-[0.94] text-[#09090B] balance-headline">
                  Why Does a Destination Built for Karachi Sit Quiet Behind 72 Followers?
                </h1>
                <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-700">
                  A cafe is never just a counter for coffee and food. It is a social environment, an atmosphere and a brand guests actively want to revisit. Right now, uncaptured Karachi search demand, month long Instagram silence and the absence of a standalone menu site leak footfall and leave early launch momentum weak before doors even open.
                </p>
              </div>

              {/* Typographic Engagement Snapshot Strip (Zero Stock Imagery) */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-2 border-[#09090B] bg-[#09090B] p-5 sm:grid-cols-3 sm:p-6 text-white brutal-shadow-black">
                <div className="border border-zinc-800 bg-[#141418] p-4">
                  <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F97316]">20</p>
                  <p className="mt-1 font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-300">
                    Monthly Cinema Assets
                  </p>
                </div>
                <div className="border border-zinc-800 bg-[#141418] p-4">
                  <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-white">05</p>
                  <p className="mt-1 font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-300">
                    Phase Launch Rollout
                  </p>
                </div>
                <div className="border border-zinc-800 bg-[#141418] p-4">
                  <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-white">08</p>
                  <p className="mt-1 font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-300">
                    Integrated Disciplines
                  </p>
                </div>
              </div>
            </div>

            {/* Right Subtle Micro-Tilted Verified Client Brief Card */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div className="tilted-brief-card flex h-full flex-col justify-between border-2 border-[#09090B] bg-[#F4F4F6] p-6 sm:p-8 brutal-shadow-orange">
                <div>
                  <div className="flex items-center justify-between border-b-2 border-[#09090B] pb-4">
                    <span className="font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-[#C2410C]">
                      Verified Client Brief
                    </span>
                    <span className="font-mono-tabular text-xs font-bold uppercase text-[#09090B]">
                      {CLIENT_CONFIG.brandThemeColors}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-extrabold uppercase text-[#09090B]">
                    {CLIENT_CONFIG.brandName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-zinc-700">
                    {CLIENT_CONFIG.tagline} · {CLIENT_CONFIG.industryAndNiche}
                  </p>

                  <dl className="mt-6 space-y-4 border-t border-zinc-300 pt-5 text-sm">
                    <div>
                      <dt className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                        Target City Focus
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#09090B]">{CLIENT_CONFIG.cityFocus}</dd>
                    </div>
                    <div>
                      <dt className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                        Location & Maps Pin
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={CLIENT_CONFIG.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#C2410C] underline underline-offset-4 hover:text-[#09090B]"
                        >
                          <span>{CLIENT_CONFIG.mapsLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                        Verified Social Baseline
                      </dt>
                      <dd className="mt-0.5 font-mono-tabular text-xs font-semibold text-[#09090B]">
                        {CLIENT_CONFIG.auditBaseline.followers} · {CLIENT_CONFIG.auditBaseline.posts}
                      </dd>
                      <dd className="mt-1 text-xs text-zinc-600">{CLIENT_CONFIG.auditBaseline.created}</dd>
                    </div>
                    <div>
                      <dt className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                        Instagram Handles
                      </dt>
                      <dd className="mt-1 flex flex-wrap items-center gap-4">
                        <a
                          href={CLIENT_CONFIG.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1 font-mono-tabular text-xs font-bold text-[#09090B] underline underline-offset-4 hover:text-[#C2410C]"
                        >
                          <span>{CLIENT_CONFIG.instagramHandle}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href={AGENCY_CONFIG.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1 font-mono-tabular text-xs font-bold text-[#C2410C] underline underline-offset-4 hover:text-[#09090B]"
                        >
                          <span>{AGENCY_CONFIG.instagramHandle}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                        Website & Subdomain Readiness
                      </dt>
                      <dd className="mt-0.5 text-xs font-medium text-zinc-700">
                        {CLIENT_CONFIG.websiteStatus} · Target: {CLIENT_CONFIG.targetSubdomain}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 border-t-2 border-[#09090B] pt-4">
                  <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                    Prepared Exclusively by {AGENCY_CONFIG.name} · {AGENCY_CONFIG.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Four-Pillar Philosophy Strip */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CH01_PHILOSOPHY.map((item) => (
              <div key={item.index} className="border-2 border-[#09090B] bg-[#F4F4F6] p-5">
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-widest text-[#C2410C]">
                  Pillar {item.index}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-[#09090B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">{item.summary}</p>
              </div>
            ))}
          </div>

          {/* Waiting Costs vs Immediate Gains */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="leak-surface p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-[#991B1B]" />
                <h3 className="font-display text-2xl font-extrabold uppercase text-[#991B1B]">
                  The Cost of Waiting Until Opening Day
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#7F1D1D]">
                {CH01_WAITING_VS_GAINS.waitingCosts.map((cost) => (
                  <li key={cost} className="flex items-start gap-2.5">
                    <span className="mt-1 font-mono-tabular font-bold">×</span>
                    <span>{cost}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-2 border-[#09090B] bg-[#09090B] p-6 sm:p-8 text-white brutal-shadow-orange">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#F97316]" />
                <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                  Immediate Gains Upon Activation
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-200">
                {CH01_WAITING_VS_GAINS.immediateGains.map((gain) => (
                  <li key={gain} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    <span>{gain}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 02 · DIGITAL AUDIT & CASE EXPERIENCE                        */}
      {/* =================================================================== */}
      <section id="chapter-02" className="border-b-2 border-[#09090B] bg-[#F4F4F6]">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.22em] text-[#C2410C]">
            Chapter 02 · Honest Audit & Portfolio Experience
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[0.96] text-[#09090B] balance-headline">
            Evidence Led Account Review & Food Brand Pedigree
          </h2>

          {/* Evidence-led policy callout */}
          <div className="mt-8 border-2 border-[#09090B] bg-[#141418] p-6 sm:p-8 text-white brutal-shadow-orange">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
              Audit Integrity Policy · No Assumptions
            </p>
            <p className="mt-3 max-w-4xl text-base leading-relaxed text-zinc-100">
              {CLIENT_CONFIG.auditBaseline.accountHealthPolicy}
            </p>
            <p className="mt-3 font-mono-tabular text-xs text-zinc-300">
              Bio Review Note: {CLIENT_CONFIG.auditBaseline.bioNote}
            </p>
          </div>

          {/* Strengths vs Leaks */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border-2 border-[#09090B] bg-white p-6 sm:p-8">
              <h3 className="font-display text-2xl font-extrabold uppercase text-[#09090B]">
                Verified Strengths to Protect
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-zinc-800">
                {CH02_AUDIT_STRENGTHS.map((s) => (
                  <li key={s} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="leak-surface p-6 sm:p-8">
              <h3 className="font-display text-2xl font-extrabold uppercase text-[#991B1B]">
                Specific Strategic Leaks Fixed
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#7F1D1D]">
                {CH02_AUDIT_LEAKS.map((l) => (
                  <li key={l} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono-tabular font-bold">!</span>
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 01..08 Partnership Objectives */}
          <div className="mt-12">
            <h3 className="font-display text-3xl font-extrabold uppercase text-[#09090B]">
              Eight Core Partnership Objectives
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CH02_OBJECTIVES.map((obj) => (
                <div key={obj.index} className="border-2 border-[#09090B] bg-white p-5">
                  <span className="font-mono-tabular text-xs font-bold text-[#C2410C]">{obj.index}</span>
                  <h4 className="mt-1 font-display text-xl font-bold uppercase text-[#09090B]">{obj.label}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700">{obj.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio & Relevant Hospitality Case References */}
          <div className="mt-14">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.2em] text-[#C2410C]">
                  Relevant Food & Beverage Experience
                </p>
                <h3 className="mt-1 font-display text-3xl font-extrabold uppercase text-[#09090B]">
                  Hospitality Category References
                </h3>
              </div>
              <p className="font-mono-tabular text-xs text-zinc-600">
                Qualitative case lessons · Zero fabricated figures
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {CH02_CASE_STUDIES.map((cs) => (
                <article
                  key={cs.brand}
                  className="flex flex-col justify-between border-2 border-[#09090B] bg-white p-6 brutal-shadow-black"
                >
                  <div>
                    <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                      {cs.sector}
                    </p>
                    <h4 className="mt-2 font-display text-3xl font-extrabold uppercase text-[#09090B]">
                      {cs.brand}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-700">{cs.strategicTakeaway}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-zinc-200 pt-4 text-xs font-medium text-zinc-800">
                      {cs.focusAreas.map((area) => (
                        <li key={area} className="flex items-center gap-2">
                          <span className="text-[#EA580C]">·</span>
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-5 border-t border-zinc-200 pt-3 font-mono-tabular text-[11px] text-zinc-500">
                    {cs.verifiedMetricStatus}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 03 · MARKET POSITIONING & KARACHI BENCHMARKS                */}
      {/* =================================================================== */}
      <section id="chapter-03" className="border-b-2 border-[#09090B] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.22em] text-[#C2410C]">
                Chapter 03 · Karachi Market Positioning
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[0.96] text-[#09090B] balance-headline">
                Benchmarking Established Karachi Leaders Without Copying Them
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-zinc-700 lg:col-span-4">
              Selected Karachi benchmarks highlight signature food craft, curated dining ambience and contemporary beverage storytelling without imitating competitor identities.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {CH03_COMPETITORS.map((comp) => (
              <article
                key={comp.index}
                className="flex flex-col justify-between border-2 border-[#09090B] bg-[#F4F4F6] p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#09090B] pb-3">
                    <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                      {comp.index} · {comp.categoryType}
                    </span>
                    <span className="font-mono-tabular text-[11px] font-semibold text-zinc-600">
                      {comp.corridor}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-3xl font-extrabold uppercase text-[#09090B]">
                      {comp.name}
                    </h3>
                    {comp.instagramUrl && (
                      <a
                        href={comp.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 border-2 border-[#09090B] bg-white px-3 py-1.5 font-mono-tabular text-xs font-bold text-[#09090B] hover:bg-[#EA580C] hover:text-white"
                      >
                        <span>View {comp.instagramHandle}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed">
                    <div>
                      <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                        Positioning
                      </p>
                      <p className="mt-1 text-zinc-800">{comp.positioning}</p>
                    </div>
                    <div>
                      <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                        Why Guests Choose Them
                      </p>
                      <p className="mt-1 text-zinc-800">{comp.whyTheyCaptureAttention}</p>
                    </div>
                    <div className="border-2 border-[#09090B] bg-white p-4">
                      <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                        One 10 Cafe Counter Strategy
                      </p>
                      <p className="mt-1 font-medium text-[#09090B]">{comp.counterStrategy}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* Typographic Strategic Advantage Anchor matching 6th grid slot */}
            <div className="border-2 border-[#EA580C] bg-[#09090B] p-6 sm:p-7 text-white brutal-shadow-orange flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-700 pb-3">
                  <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#F97316]">
                    04 · One 10 Cafe Strategic Edge
                  </span>
                  <span className="font-mono-tabular text-[11px] uppercase text-zinc-400">
                    Karachi Market Whitespace
                  </span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-extrabold uppercase text-white leading-none">
                  Own One 10 Cafe Signature Orange & White Recall
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Studying established Karachi cafes clarifies market whitespace without imitating their brand voice, visual palette or menu style.
                </p>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-zinc-800 pt-4 text-xs font-medium text-zinc-200">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  <span>Unmistakable orange and white visual system across every reel and menu card</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  <span>Owned website hub plus Google Maps visibility capturing local search intent</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  <span>Staggered creator wave and DM enquiry capture converting launch curiosity</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 04 · INTERACTIVE 2D GROWTH SYSTEM & INTEGRATED CHAIN        */}
      {/* =================================================================== */}
      <section id="chapter-04" className="border-b-2 border-[#09090B] bg-[#F4F4F6]">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.22em] text-[#C2410C]">
            Chapter 04 · Interactive Growth Ecosystem
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase leading-[0.96] text-[#09090B] balance-headline">
            How Eight Interconnected Stations Turn Attention Into Repeat Guests
          </h2>
          <p className="mt-3 max-w-3xl text-base text-zinc-700">
            Filter service clusters, adjust the layer spread slider or select any station to inspect the exact problem solved, monthly execution cadence and commercial outcome.
          </p>

          <div className="mt-8">
            <GrowthSystem2D />
          </div>

          {/* How All Services Work Together 10-Step Chain */}
          <div className="mt-12 border-2 border-[#09090B] bg-white p-6 sm:p-8">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.2em] text-[#C2410C]">
              Compounding Value Chain
            </p>
            <h3 className="mt-2 font-display text-3xl font-extrabold uppercase text-[#09090B]">
              How Every Service Feeds the Next
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {CH04_ECOSYSTEM_CHAIN.map((step, idx) => (
                <div
                  key={step}
                  className="flex items-center justify-between gap-2 border-2 border-[#09090B] bg-[#F4F4F6] p-3.5"
                >
                  <span className="font-mono-tabular text-xs font-bold text-[#09090B]">{step}</span>
                  {idx < CH04_ECOSYSTEM_CHAIN.length - 1 && (
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#EA580C]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
