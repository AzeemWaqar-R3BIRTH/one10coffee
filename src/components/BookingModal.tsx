import { useEffect, useState, type FormEvent } from 'react';
import { X, MessageCircle, Phone, Mail, Send, CheckCircle2, Copy, Check } from 'lucide-react';
import { AGENCY_CONFIG, CH08_PRICING, CLIENT_CONFIG } from '../data/proposalData';
import {
  buildComposedMessage,
  buildExternalContactLinks,
  createDefaultBrief,
  SCOPE_LABELS,
  validateBookingForm,
  type BookingFormState,
  type ScopeOption,
} from '../utils/bookingLinks';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [form, setForm] = useState<BookingFormState>({
    name: '',
    role: '',
    email: '',
    phone: '',
    targetLaunch: '',
    scope: 'full-retainer',
    briefNote: createDefaultBrief('full-retainer'),
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validatedReady, setValidatedReady] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const links = buildExternalContactLinks(form);

  const handleScopeChange = (nextScope: ScopeOption) => {
    setForm((prev) => ({
      ...prev,
      scope: nextScope,
      briefNote: createDefaultBrief(nextScope),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateBookingForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setValidatedReady(true);
    } else {
      setValidatedReady(false);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildComposedMessage(form));
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/85 px-3 py-4 sm:px-4 sm:py-10 overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl border-2 border-[#09090B] bg-white text-[#09090B] brutal-shadow-orange">
        <div className="hazard-stripe" />

        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b-2 border-[#09090B] bg-[#09090B] px-4 py-4 sm:px-6 sm:py-5 text-white">
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#F97316]">
              {AGENCY_CONFIG.name} ({AGENCY_CONFIG.instagramHandle}) · {CLIENT_CONFIG.brandName} ({CLIENT_CONFIG.instagramHandle})
            </p>
            <h2 id="booking-modal-title" className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase leading-none">
              Confirm Partnership & Kickoff Brief
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border-2 border-zinc-600 bg-[#141418] text-white transition-colors hover:border-[#EA580C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-4 sm:p-6 space-y-5 sm:space-y-6">
          {/* Commercial Summary inside Modal */}
          <div className="grid grid-cols-1 gap-3 border-2 border-[#09090B] bg-[#F4F4F6] p-4 sm:grid-cols-3">
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-600">Monthly Service Fee</p>
              <p className="font-mono-tabular text-lg font-bold text-[#09090B]">{CH08_PRICING.monthlyFeeFormatted} / mo</p>
            </div>
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-600">Bundled Monthly Scope</p>
              <p className="font-mono-tabular text-lg font-bold text-[#09090B]">08 Core Disciplines</p>
            </div>
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-600">Separate Paid Media</p>
              <p className="font-mono-tabular text-sm font-bold text-[#C2410C]">PKR 70,000 to 150,000 / mo</p>
            </div>
          </div>

          {/* Scope Selector */}
          <div>
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#09090B]">
              01. Select Partnership Scope
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {(Object.keys(SCOPE_LABELS) as ScopeOption[]).map((key) => {
                const active = form.scope === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleScopeChange(key)}
                    className={`min-h-[44px] border-2 p-3 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#09090B] bg-[#EA580C] text-white'
                        : 'border-[#09090B] bg-white text-[#09090B] hover:bg-[#F4F4F6]'
                    }`}
                  >
                    {SCOPE_LABELS[key]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contact Fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-name" className="block font-mono-tabular text-xs font-bold uppercase tracking-wider">
                Your Name *
              </label>
              <input
                id="booking-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Hamza Siddiqui"
                className="mt-1.5 w-full min-h-[44px] border-2 border-[#09090B] bg-white px-3 py-2 text-sm focus:border-[#EA580C] focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs font-semibold text-[#991B1B]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="booking-role" className="block font-mono-tabular text-xs font-bold uppercase tracking-wider">
                Role or Title
              </label>
              <input
                id="booking-role"
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="e.g. Founder or Managing Partner"
                className="mt-1.5 w-full min-h-[44px] border-2 border-[#09090B] bg-white px-3 py-2 text-sm focus:border-[#EA580C] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="booking-email" className="block font-mono-tabular text-xs font-bold uppercase tracking-wider">
                Email Address *
              </label>
              <input
                id="booking-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="founder@oneten.pk"
                className="mt-1.5 w-full min-h-[44px] border-2 border-[#09090B] bg-white px-3 py-2 text-sm focus:border-[#EA580C] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs font-semibold text-[#991B1B]">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="booking-phone" className="block font-mono-tabular text-xs font-bold uppercase tracking-wider">
                Phone or WhatsApp *
              </label>
              <input
                id="booking-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+92 300 0000000"
                className="mt-1.5 w-full min-h-[44px] border-2 border-[#09090B] bg-white px-3 py-2 text-sm focus:border-[#EA580C] focus:outline-none"
              />
              {errors.phone && <p className="mt-1 text-xs font-semibold text-[#991B1B]">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="booking-launch" className="block font-mono-tabular text-xs font-bold uppercase tracking-wider">
              Target Opening or Relaunch Date
            </label>
            <input
              id="booking-launch"
              type="text"
              value={form.targetLaunch}
              onChange={(e) => setForm({ ...form, targetLaunch: e.target.value })}
              placeholder="e.g. Late January 2027 · Karachi"
              className="mt-1.5 w-full min-h-[44px] border-2 border-[#09090B] bg-white px-3 py-2 text-sm focus:border-[#EA580C] focus:outline-none"
            />
          </div>

          {/* Live Editable Kickoff Brief */}
          <div>
            <label htmlFor="booking-brief" className="block font-mono-tabular text-xs font-bold uppercase tracking-wider">
              Editable Kickoff Brief (Synced to WhatsApp & Email) *
            </label>
            <textarea
              id="booking-brief"
              rows={4}
              value={form.briefNote}
              onChange={(e) => setForm({ ...form, briefNote: e.target.value })}
              className="mt-1.5 w-full border-2 border-[#09090B] bg-[#F4F4F6] p-3 text-sm leading-relaxed focus:border-[#EA580C] focus:bg-white focus:outline-none"
            />
            {errors.briefNote && <p className="mt-1 text-xs font-semibold text-[#991B1B]">{errors.briefNote}</p>}
          </div>

          {validatedReady && (
            <div className="flex items-start gap-3 border-2 border-[#EA580C] bg-[#141418] p-4 text-white">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F97316]" />
              <div className="text-xs leading-relaxed">
                <p className="font-bold uppercase tracking-wider text-[#F97316]">Kickoff Brief Verified</p>
                <p className="mt-1 text-zinc-200">
                  Send directly via WhatsApp (+923102908090) or any email channel below to schedule the Month 1 audit with Rex Media.
                </p>
              </div>
            </div>
          )}

          {/* Action Channels */}
          <div className="space-y-3 border-t-2 border-[#09090B] pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 border-2 border-[#09090B] bg-[#09090B] px-5 py-2.5 font-display text-base font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#EA580C]"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>Validate Kickoff Brief</span>
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 border-2 border-[#09090B] bg-[#F4F4F6] px-4 py-2.5 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white"
              >
                {copiedBrief ? <Check className="h-4 w-4 shrink-0 text-[#EA580C]" /> : <Copy className="h-4 w-4 shrink-0" />}
                <span>{copiedBrief ? 'Brief Copied' : 'Copy Brief'}</span>
              </button>

              <a
                href={links.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 border-2 border-[#09090B] bg-[#EA580C] px-5 py-2.5 font-display text-base font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#C2410C]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Send on WhatsApp ({AGENCY_CONFIG.phoneDisplay})</span>
              </a>

              <a
                href={AGENCY_CONFIG.phoneHref}
                className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 border-2 border-[#09090B] bg-white px-4 py-2.5 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#09090B] hover:bg-[#F4F4F6]"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>Call {AGENCY_CONFIG.phoneDisplay}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                Email Compose:
              </span>
              <a
                href={links.mailtoUrl}
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#09090B] bg-[#F4F4F6] px-3 py-1.5 font-mono-tabular text-xs font-bold text-[#09090B] hover:bg-[#09090B] hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Default Mail ({AGENCY_CONFIG.email})</span>
              </a>
              <a
                href={links.gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center border border-[#09090B] bg-white px-3 py-1.5 font-mono-tabular text-xs font-bold text-[#09090B] hover:bg-[#F4F4F6]"
              >
                Gmail Web
              </a>
              <a
                href={links.outlookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center border border-[#09090B] bg-white px-3 py-1.5 font-mono-tabular text-xs font-bold text-[#09090B] hover:bg-[#F4F4F6]"
              >
                Outlook Web
              </a>
              <a
                href={links.yahooUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center border border-[#09090B] bg-white px-3 py-1.5 font-mono-tabular text-xs font-bold text-[#09090B] hover:bg-[#F4F4F6]"
              >
                Yahoo Mail
              </a>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
