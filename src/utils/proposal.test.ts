import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import * as proposalData from '../data/proposalData';
import {
  computeNodePositions,
  computeShatterVectors,
  getTimelineProgress,
  isDarkSurface,
} from './growthMap';
import {
  buildComposedMessage,
  buildExternalContactLinks,
  createDefaultBrief,
  validateBookingForm,
} from './bookingLinks';
import { buildProposalPdfDocument } from './pdfGenerator';

const DASH_REGEX = /[-–—]/;

function collectStrings(value: unknown, pathKey = '', out: { key: string; text: string }[] = []): { key: string; text: string }[] {
  if (typeof value === 'string') {
    out.push({ key: pathKey, text: value });
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => collectStrings(item, `${pathKey}[${idx}]`, out));
    return out;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      collectStrings(v, pathKey ? `${pathKey}.${k}` : k, out);
    }
  }
  return out;
}

const NON_VISIBLE_KEYS = /(id|src|url|href|mapsurl|instagramurl|websiteurl|phonehref|whatsapphref)$/i;

test('Zero hyphens or dashes in all visible proposal data strings', () => {
  const strings = collectStrings(proposalData);
  for (const entry of strings) {
    if (NON_VISIBLE_KEYS.test(entry.key)) continue;
    assert.equal(
      DASH_REGEX.test(entry.text),
      false,
      `Found forbidden dash/hyphen in ${entry.key}: "${entry.text}"`,
    );
  }
});

test('Zero hyphens or dashes in index.html title and meta descriptions', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  assert.ok(titleMatch, 'index.html must contain <title>');
  assert.equal(DASH_REGEX.test(titleMatch[1]), false, `Title contains dash: ${titleMatch[1]}`);

  const metaRegex = /<meta[^>]+(?:name|property)="(?:description|og:title|og:description)"[^>]+content="([^"]+)"/gi;
  let m: RegExpExecArray | null;
  while ((m = metaRegex.exec(html)) !== null) {
    assert.equal(DASH_REGEX.test(m[1]), false, `Meta content contains dash: ${m[1]}`);
  }
});

test('Zero hyphens or dashes in booking messages and brief templates', () => {
  for (const scope of ['full-retainer', 'launch-content', 'custom-scope'] as const) {
    const brief = createDefaultBrief(scope);
    assert.equal(DASH_REGEX.test(brief), false, `Default brief (${scope}) contains dash`);

    const msg = buildComposedMessage({
      name: 'Hamza Siddiqui',
      role: 'Founder',
      email: 'hamza@oneten.pk',
      phone: '+92 300 1234567',
      targetLaunch: 'January 2027',
      scope,
      briefNote: brief,
    });
    assert.equal(DASH_REGEX.test(msg), false, `Composed message (${scope}) contains dash`);
  }
});

test('Booking form validation rejects empty required fields and accepts valid input', () => {
  const invalid = validateBookingForm({
    name: '',
    role: '',
    email: 'not-an-email',
    phone: '123',
    targetLaunch: '',
    scope: 'full-retainer',
    briefNote: '',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.briefNote);

  const valid = validateBookingForm({
    name: 'Hamza Siddiqui',
    role: 'Founder',
    email: 'hamza@oneten.pk',
    phone: '+923001234567',
    targetLaunch: 'Jan 2027',
    scope: 'full-retainer',
    briefNote: 'Ready to begin Month 1 audit.',
  });
  assert.equal(Object.keys(valid).length, 0);

  const links = buildExternalContactLinks({
    name: 'Hamza Siddiqui',
    role: 'Founder',
    email: 'hamza@oneten.pk',
    phone: '+923001234567',
    targetLaunch: 'Jan 2027',
    scope: 'full-retainer',
    briefNote: 'Ready to begin.',
  });
  assert.ok(links.whatsappUrl.startsWith('https://wa.me/923102908090?text='));
  assert.ok(links.mailtoUrl.startsWith('mailto:contact@rexmedia.ae?'));
});

test('Zero forbidden competitors appear anywhere in proposal data', () => {
  const allText = collectStrings(proposalData)
    .map((s) => s.text)
    .join(' ')
    .toLowerCase();
  const forbidden = ['floc', 'drop coffee', 'ideas cafe', 'routine', 'specialty coffee & dining', 'karachi brasserie', 'espresso', 'mocca'];
  for (const name of forbidden) {
    assert.equal(allText.includes(name), false, `Forbidden competitor found: ${name}`);
  }
});

test('Zero pricing appears in Chapters 01 to 07 data exports', () => {
  const ch1To7Exports = [
    proposalData.CHAPTERS,
    proposalData.CH01_PHILOSOPHY,
    proposalData.CH01_WAITING_VS_GAINS,
    proposalData.CH02_AUDIT_STRENGTHS,
    proposalData.CH02_AUDIT_LEAKS,
    proposalData.CH02_OBJECTIVES,
    proposalData.CH02_CASE_STUDIES,
    proposalData.CH03_COMPETITORS,
    proposalData.GROWTH_STATIONS,
    proposalData.CH04_ECOSYSTEM_CHAIN,
    proposalData.CH05_WEBSITE_FEATURES,
    proposalData.CH05_DM_FLOWS,
    proposalData.CH05_SEARCH_PILLARS,
    proposalData.CH06_LAUNCH_PHASES,
    proposalData.CH06_PRODUCTION_SPEC,
    proposalData.CH07_ROADMAP_90_DAY,
    proposalData.CH07_LONG_TERM_PHASES,
    proposalData.CH07_ACCOUNTABILITY_PILLARS,
    proposalData.CH07_DISCLAIMER,
  ];
  const combined = collectStrings(ch1To7Exports)
    .map((s) => s.text)
    .join(' ');
  assert.equal(/PKR|375,000|310,000|1,125,000|445,000|525,000|70,000|150,000|60,000|250,000/i.test(combined), false);
});

test('Chapter 08 monthly retainer totals PKR 310,000 across 7 deliverables with no itemized pricing and separate 3D website quote', () => {
  assert.equal(proposalData.CH08_PRICING.monthlyFeeNumeric, 310000);
  assert.equal(proposalData.CH08_PRICING.monthlyFeeFormatted, 'PKR 310,000');
  assert.equal(proposalData.CH08_DELIVERABLES.length, 7);
  for (const item of proposalData.CH08_DELIVERABLES) {
    assert.equal(
      /website development|digital infrastructure/i.test(item.title),
      false,
      `Website Development must not appear inside monthly retainer: ${item.title}`,
    );
    assert.equal(
      /PKR|\d{2,3},000/i.test(`${item.title} ${item.summary} ${item.details.join(' ')}`),
      false,
      `Itemized pricing must not appear inside retainer deliverable ${item.index}`,
    );
  }
  assert.equal(proposalData.CH08_STANDALONE_WEBSITE_QUOTE.minPriceNumeric, 60000);
  assert.equal(proposalData.CH08_STANDALONE_WEBSITE_QUOTE.maxPriceNumeric, 250000);
  assert.equal(proposalData.CH08_STANDALONE_WEBSITE_QUOTE.priceRangeFormatted, '60,000 PKR to 250,000 PKR');
});

test('Zero cinema/FX camera terms and zero Paid Media label remain anywhere', () => {
  const allDataText = collectStrings(proposalData)
    .map((s) => s.text)
    .join(' ');
  assert.equal(/cinema|fx\s?line|fx30|sony fx/i.test(allDataText), false, 'Found forbidden cinema/FX term in proposalData');
  assert.equal(/paid media/i.test(allDataText), false, 'Found forbidden "Paid Media" term in proposalData');

  const uiAndPdfFiles = [
    'src/components/ChaptersTop.tsx',
    'src/components/ChaptersBottom.tsx',
    'src/components/BookingModal.tsx',
    'src/utils/bookingLinks.ts',
    'src/utils/pdfGenerator.ts',
  ];
  for (const rel of uiAndPdfFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.equal(/cinema|fx\s?line|fx30|sony fx/i.test(content), false, `Found cinema/FX term in ${rel}`);
    assert.equal(/paid media/i.test(content), false, `Found "Paid Media" term in ${rel}`);
  }
});

test('2D coordinate spread, 3D timeline bounds, and cursor luminance work deterministically', () => {
  const spreadLow = computeNodePositions(proposalData.GROWTH_STATIONS, 0.7);
  const spreadHigh = computeNodePositions(proposalData.GROWTH_STATIONS, 1.25);
  const distLow = Math.hypot(spreadLow[0].x - 300, spreadLow[0].y - 240);
  const distHigh = Math.hypot(spreadHigh[0].x - 300, spreadHigh[0].y - 240);
  assert.ok(distHigh > distLow);

  assert.equal(getTimelineProgress(-1, 2), 0);
  assert.equal(getTimelineProgress(1, 2), 0.5);
  assert.equal(getTimelineProgress(5, 2), 1);

  const vectors = computeShatterVectors(18);
  assert.equal(vectors.length, 18);
  assert.ok(vectors.every((v) => Math.hypot(v.vx, v.vz) > 1));

  assert.equal(isDarkSurface('rgb(9, 9, 11)'), true);
  assert.equal(isDarkSurface('rgb(20, 20, 24)'), true);
  assert.equal(isDarkSurface('rgb(255, 255, 255)'), false);
});

test('Zero sea green (#004643) remains anywhere in app UI or PDF generator', () => {
  const srcFiles = [
    'src/index.css',
    'src/components/RexMediaLogo.tsx',
    'src/components/Preloader.tsx',
    'src/components/IntroStage3D.tsx',
    'src/components/ChaptersTop.tsx',
    'src/components/GrowthSystem2D.tsx',
    'src/components/ChaptersBottom.tsx',
    'src/components/BookingModal.tsx',
    'src/utils/pdfGenerator.ts',
  ];
  for (const rel of srcFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.equal(/#004643|\[\s*0\s*,\s*70\s*,\s*67\s*\]/i.test(content), false, `Found sea green in ${rel}`);
  }
});

test('Zero stock images or One Ten Cafe legacy naming remain in proposal UI or PDF', () => {
  const componentFiles = [
    'src/components/ChaptersTop.tsx',
    'src/components/ChaptersBottom.tsx',
    'src/components/GrowthSystem2D.tsx',
    'src/components/BookingModal.tsx',
    'src/components/IntroStage3D.tsx',
  ];
  for (const rel of componentFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.equal(/<img\b/i.test(content), false, `Found <img> element in ${rel}`);
  }

  const brandCheckFiles = [
    'index.html',
    'src/data/proposalData.ts',
    'src/utils/pdfGenerator.ts',
    ...componentFiles,
  ];
  for (const rel of brandCheckFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.equal(/One Ten Cafe/i.test(content), false, `Found legacy "One Ten Cafe" in ${rel}`);
  }
});

test('PDF generator produces 9 to 16 pages, zero dashes, zero Ch 1..7 pricing, and full links', () => {
  const pdf = buildProposalPdfDocument();
  assert.ok(
    pdf.totalPages >= 9 && pdf.totalPages <= 16,
    `Expected PDF page count 9..16, got ${pdf.totalPages}`,
  );

  for (const ch of proposalData.CHAPTERS) {
    assert.ok(pdf.chapterPages[ch.index] >= 3, `Missing TOC page mapping for Chapter ${ch.index}`);
  }

  for (const text of pdf.extractedStrings) {
    assert.equal(DASH_REGEX.test(text), false, `PDF string contains dash/hyphen: "${text}"`);
  }

  const ch1To7PdfText = pdf.chapter1To7Strings.join(' ');
  assert.equal(
    /PKR|375,000|310,000|1,125,000|445,000|525,000|60,000|250,000/i.test(ch1To7PdfText),
    false,
    'Found pricing in PDF Chapters 01 to 07',
  );
  const fullPdfText = pdf.extractedStrings.join(' ');
  assert.equal(/cinema|fx\s?line|sony fx/i.test(fullPdfText), false, 'Found cinema/FX term in PDF');
  assert.equal(/paid media/i.test(fullPdfText), false, 'Found "Paid Media" term in PDF');
  assert.ok(fullPdfText.includes('PKR 310,000'), 'PDF must contain PKR 310,000 monthly total');
  assert.ok(fullPdfText.includes('60,000 PKR to 250,000 PKR'), 'PDF must contain standalone 3D website quote');

  assert.ok(pdf.externalUrls.includes(proposalData.CLIENT_CONFIG.instagramUrl));
  assert.ok(pdf.externalUrls.includes(proposalData.AGENCY_CONFIG.instagramUrl));
  assert.ok(pdf.externalUrls.includes(proposalData.AGENCY_CONFIG.websiteUrl));
  assert.ok(pdf.externalUrls.includes(proposalData.AGENCY_CONFIG.whatsappHref));
  assert.ok(pdf.externalUrls.includes(proposalData.AGENCY_CONFIG.phoneHref));
  assert.ok(pdf.externalUrls.some((u) => u.startsWith(`mailto:${proposalData.AGENCY_CONFIG.email}`)));
  assert.ok(pdf.externalUrls.includes(proposalData.CLIENT_CONFIG.mapsUrl));
  assert.ok(pdf.externalUrls.includes('https://www.instagram.com/blanqs.pk/'));

  const rawPdf = pdf.doc.output();
  const uriAnnots = rawPdf.match(/\/S \/URI/g) ?? [];
  const internalDests = rawPdf.match(/\/Dest \[/g) ?? [];
  assert.ok(uriAnnots.length >= 16, `Expected >= 16 external URI link annotations in PDF, got ${uriAnnots.length}`);
  assert.ok(internalDests.length >= 16, `Expected >= 16 internal page jump annotations in PDF, got ${internalDests.length}`);
});

test('Only monthly costs appear everywhere with zero cumulative or combined totals', () => {
  const cumulativeRegex = /1,125,000|445,000|525,000|Three Month Professional Service Investment/i;
  const pdf = buildProposalPdfDocument();
  assert.equal(cumulativeRegex.test(pdf.extractedStrings.join(' ')), false, 'Found cumulative cost inside PDF');

  const filesToCheck = [
    'src/data/proposalData.ts',
    'src/utils/bookingLinks.ts',
    'src/components/ChaptersBottom.tsx',
    'src/components/BookingModal.tsx',
    'src/utils/pdfGenerator.ts',
  ];
  for (const rel of filesToCheck) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.equal(cumulativeRegex.test(content), false, `Found cumulative cost in ${rel}`);
  }
});
