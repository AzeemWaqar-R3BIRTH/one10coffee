import { useEffect, useState } from 'react';
import { CHAPTERS } from './data/proposalData';
import { Preloader } from './components/Preloader';
import { AdaptiveCursor } from './components/AdaptiveCursor';
import { IntroStage3D } from './components/IntroStage3D';
import { Header } from './components/Header';
import { ChaptersTop } from './components/ChaptersTop';
import { ChaptersBottom } from './components/ChaptersBottom';
import { BookingModal } from './components/BookingModal';
import { downloadProposalPdf } from './utils/pdfGenerator';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [stage, setStage] = useState<'intro' | 'proposal'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (params.get('autostart') === '1' || reduced) {
        return 'proposal';
      }
    }
    return 'intro';
  });

  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTERS[0].id);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    document.body.setAttribute('data-stage', stage);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'proposal') return;
    const onScroll = () => {
      let current = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = ch.id;
          }
        }
      }
      setActiveChapterId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [stage]);

  const handleEnterProposal = () => {
    setStage('proposal');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayIntro = () => {
    setStage('intro');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#09090B]">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}
      <AdaptiveCursor />

      {stage === 'intro' ? (
        <main>
          <IntroStage3D onEnterProposal={handleEnterProposal} />
        </main>
      ) : (
        <>
          <Header
            activeChapterId={activeChapterId}
            onDownloadPdf={downloadProposalPdf}
            onOpenBooking={() => setBookingOpen(true)}
          />
          <main>
            <ChaptersTop />
            <ChaptersBottom
              onDownloadPdf={downloadProposalPdf}
              onOpenBooking={() => setBookingOpen(true)}
              onReplayIntro={handleReplayIntro}
            />
          </main>
        </>
      )}

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
