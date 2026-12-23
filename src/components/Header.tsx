import { useState } from 'react';
import { Download, Menu, X, ArrowUpRight, Check } from 'lucide-react';
import { CHAPTERS, CLIENT_CONFIG } from '../data/proposalData';
import { RexMediaLogo } from './RexMediaLogo';

interface HeaderProps {
  activeChapterId: string;
  onDownloadPdf: () => void;
  onOpenBooking: () => void;
}

export function Header({ activeChapterId, onDownloadPdf, onOpenBooking }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);

  const handleNavClick = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadClick = () => {
    onDownloadPdf();
    setPdfSaved(true);
    window.setTimeout(() => setPdfSaved(false), 2400);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#09090B] bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-2.5 lg:gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#chapter-01"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('chapter-01');
          }}
          className="flex items-center gap-1.5 sm:gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EA580C]"
        >
          <RexMediaLogo variant="dark" compact />
          <span className="text-zinc-400 font-bold" aria-hidden="true">·</span>
          <span className="font-display text-sm sm:text-lg font-extrabold uppercase tracking-tight text-[#09090B]">
            {CLIENT_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Single-line Chapter 01..08 Nav */}
        <nav
          aria-label="Proposal Chapters"
          className="hidden xl:flex items-center gap-4"
        >
          {CHAPTERS.map((ch) => {
            const isActive = activeChapterId === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(ch.id);
                }}
                className={`border-b-2 py-1 font-mono-tabular text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#EA580C] text-[#C2410C]'
                    : 'border-transparent text-zinc-700 hover:border-[#09090B] hover:text-[#09090B]'
                }`}
              >
                {ch.navLabel}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Actions + Mobile Drawer Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownloadClick}
            aria-label="Download Full Proposal PDF"
            className={`hidden sm:inline-flex min-h-[44px] items-center gap-1.5 border-2 border-[#09090B] px-3.5 py-2 font-mono-tabular text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
              pdfSaved
                ? 'bg-[#141418] text-[#F97316]'
                : 'bg-white text-[#09090B] hover:bg-[#F4F4F6]'
            }`}
          >
            {pdfSaved ? <Check className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
            <span>{pdfSaved ? 'PDF Saved' : 'Download PDF'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex min-h-[44px] items-center gap-1 border-2 border-[#09090B] bg-[#EA580C] px-2 py-2 sm:px-3.5 font-display text-xs sm:text-base font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#C2410C] whitespace-nowrap shrink-0"
          >
            <span>Order Your Growth</span>
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close chapter menu' : 'Open chapter menu'}
            className="inline-flex xl:hidden min-h-[44px] min-w-[44px] items-center justify-center border-2 border-[#09090B] bg-[#F4F4F6] text-[#09090B]"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Slide-Down Drawer */}
      {drawerOpen && (
        <div className="xl:hidden border-t-2 border-[#09090B] bg-[#F4F4F6] px-4 py-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {CHAPTERS.map((ch) => (
              <button
                key={`mobile-${ch.id}`}
                type="button"
                onClick={() => handleNavClick(ch.id)}
                className={`min-h-[44px] border-2 px-3 py-2 text-left font-mono-tabular text-xs font-bold uppercase tracking-wider whitespace-nowrap ${
                  activeChapterId === ch.id
                    ? 'border-[#09090B] bg-[#EA580C] text-white'
                    : 'border-[#09090B] bg-white text-[#09090B]'
                }`}
              >
                {ch.navLabel}
              </button>
            ))}
          </div>
          <div className="mt-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                handleDownloadClick();
              }}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 border-2 border-[#09090B] bg-white px-4 py-2 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#09090B]"
            >
              {pdfSaved ? <Check className="h-4 w-4 text-[#EA580C]" /> : <Download className="h-4 w-4" />}
              <span>{pdfSaved ? 'Proposal PDF Downloaded' : 'Download Full Proposal PDF'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
