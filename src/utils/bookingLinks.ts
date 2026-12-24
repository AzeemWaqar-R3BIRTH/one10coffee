import { AGENCY_CONFIG, CLIENT_CONFIG } from '../data/proposalData';

export type ScopeOption = 'full-retainer' | 'launch-content' | 'custom-scope';

export interface BookingFormState {
  name: string;
  role: string;
  email: string;
  phone: string;
  targetLaunch: string;
  scope: ScopeOption;
  briefNote: string;
}

export const SCOPE_LABELS: Record<ScopeOption, string> = {
  'full-retainer': 'Full Growth Retainer (PKR 310,000 / Month)',
  'launch-content': 'Pre Launch & Staggered Creator Rollout Focus',
  'custom-scope': 'Retainer + Separate 3D Website (60,000 PKR to 250,000 PKR)',
};

export function createDefaultBrief(scope: ScopeOption): string {
  return [
    `Hello ${AGENCY_CONFIG.name} team (@rexmedia),`,
    `We are ready to proceed with the Commercial Growth Proposal for ${CLIENT_CONFIG.brandName} (${CLIENT_CONFIG.instagramHandle}) in ${CLIENT_CONFIG.cityFocus}.`,
    `Selected Scope: ${SCOPE_LABELS[scope]}`,
    `Requested kickoff steps: IG audit for ${CLIENT_CONFIG.instagramHandle}, Month 1 shoot scheduling, Ads Budget planning and 5 phase launch alignment.`,
  ].join('\n');
}

export function validateBookingForm(form: BookingFormState): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.name.trim()) {
    errors.name = 'Please enter your full name.';
  }
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please provide a valid phone or WhatsApp number.';
  }
  if (!form.briefNote.trim()) {
    errors.briefNote = 'Please include a short kickoff brief.';
  }
  return errors;
}

export function buildComposedMessage(form: BookingFormState): string {
  const lines = [
    `Client: ${CLIENT_CONFIG.brandName} (${CLIENT_CONFIG.instagramHandle})`,
    `Agency: ${AGENCY_CONFIG.name} (${AGENCY_CONFIG.instagramHandle})`,
    `Contact: ${form.name || 'Management Team'} ${form.role ? `(${form.role})` : ''}`.trim(),
    `Email: ${form.email || 'Pending'}`,
    `Phone: ${form.phone || 'Pending'}`,
    `Target Launch Window: ${form.targetLaunch || 'To be confirmed'}`,
    `Scope: ${SCOPE_LABELS[form.scope]}`,
    '',
    form.briefNote.trim(),
  ];
  return lines.join('\n');
}

export function buildExternalContactLinks(form: BookingFormState) {
  const subject = `${CLIENT_CONFIG.brandName} x ${AGENCY_CONFIG.name} · Growth Partnership Kickoff`;
  const body = buildComposedMessage(form);
  const encSubject = encodeURIComponent(subject);
  const encBody = encodeURIComponent(body);
  const encTo = encodeURIComponent(AGENCY_CONFIG.email);

  return {
    whatsappUrl: `${AGENCY_CONFIG.whatsappHref}?text=${encBody}`,
    mailtoUrl: `mailto:${AGENCY_CONFIG.email}?subject=${encSubject}&body=${encBody}`,
    gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encTo}&su=${encSubject}&body=${encBody}`,
    outlookUrl: `https://outlook.live.com/mail/0/deeplink/compose?to=${encTo}&subject=${encSubject}&body=${encBody}`,
    yahooUrl: `https://compose.mail.yahoo.com/?to=${encTo}&subject=${encSubject}&body=${encBody}`,
  };
}
