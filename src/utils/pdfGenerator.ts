import { jsPDF } from 'jspdf';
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
  CHAPTERS,
  CLIENT_CONFIG,
  GROWTH_STATIONS,
} from '../data/proposalData';

export interface GeneratedPdfResult {
  doc: jsPDF;
  totalPages: number;
  chapterPages: Record<string, number>;
  extractedStrings: string[];
  chapter1To7Strings: string[];
  externalUrls: string[];
}

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 14;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_Y = 16;
const BOTTOM_LIMIT = PAGE_H - 16;

const C_BLACK: [number, number, number] = [9, 9, 11];
const C_CHARCOAL: [number, number, number] = [20, 20, 24];
const C_ORANGE: [number, number, number] = [234, 88, 12];
const C_ORANGE_DEEP: [number, number, number] = [194, 65, 12];
const C_ASH: [number, number, number] = [244, 244, 246];
const C_WHITE: [number, number, number] = [255, 255, 255];
const C_LEAK_BG: [number, number, number] = [254, 242, 242];
const C_LEAK_INK: [number, number, number] = [153, 27, 27];
const C_MUTED: [number, number, number] = [82, 82, 91];

interface CardSpec {
  eyebrow?: string;
  heading: string;
  bodyParagraphs?: string[];
  bullets?: string[];
  variant?: 'white' | 'ash' | 'dark' | 'leak' | 'charcoal';
  rightBadge?: string;
}

export function buildProposalPdfDocument(): GeneratedPdfResult {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const extractedStrings: string[] = [];
  const chapter1To7Strings: string[] = [];
  const externalUrls: string[] = [];
  const chapterPages: Record<string, number> = {};

  let currentChapterNum = 0;
  let y = TOP_Y;

  const recordText = (text: string) => {
    extractedStrings.push(text);
    if (currentChapterNum >= 1 && currentChapterNum <= 7) {
      chapter1To7Strings.push(text);
    }
  };

  const drawText = (
    text: string,
    x: number,
    baselineY: number,
    options?: { font?: 'helvetica' | 'courier'; style?: 'normal' | 'bold'; size?: number; color?: [number, number, number] },
  ) => {
    const font = options?.font ?? 'helvetica';
    const style = options?.style ?? 'normal';
    const size = options?.size ?? 9.5;
    const color = options?.color ?? C_BLACK;
    doc.setFont(font, style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    doc.text(text, x, baselineY);
    recordText(text);
  };

  const drawLinkLine = (
    label: string,
    url: string,
    x: number,
    baselineY: number,
    size = 9,
    color: [number, number, number] = C_ORANGE,
  ) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const wrapped = doc.splitTextToSize(label, CONTENT_W - 10) as string[];
    const lineH = size * 0.44 + 1.0;
    wrapped.forEach((line, idx) => {
      const ly = baselineY + idx * lineH;
      doc.text(line, x, ly);
      const w = doc.getTextWidth(line);
      doc.link(x, ly - size * 0.35, Math.max(w, 20), lineH, { url });
      recordText(line);
    });
    externalUrls.push(url);
    return wrapped.length * lineH;
  };

  const drawButtonLink = (
    label: string,
    target: { url: string } | { pageNumber: number },
    x: number,
    topY: number,
    w: number,
    h: number,
    style: 'orange' | 'white' | 'dark' | 'outlineWhite',
  ) => {
    const fill =
      style === 'orange'
        ? C_ORANGE
        : style === 'white'
          ? C_WHITE
          : style === 'outlineWhite'
            ? C_CHARCOAL
            : C_BLACK;
    const border = style === 'outlineWhite' ? C_WHITE : style === 'orange' ? C_WHITE : C_BLACK;
    const textCol = style === 'white' ? C_BLACK : C_WHITE;

    doc.setFillColor(...fill);
    doc.setDrawColor(...border);
    doc.setLineWidth(0.5);
    doc.rect(x, topY, w, h, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...textCol);
    const tw = doc.getTextWidth(label);
    const tx = x + Math.max(2, (w - tw) / 2);
    const ty = topY + h / 2 + 1.3;
    doc.text(label, tx, ty);
    recordText(label);

    doc.link(x, topY, w, h, target);
    if ('url' in target) {
      externalUrls.push(target.url);
    }
  };

  const addNewPage = () => {
    doc.addPage();
    y = TOP_Y;
  };

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > BOTTOM_LIMIT) {
      addNewPage();
    }
  };

  const drawChapterHeader = (chapterNum: number, eyebrow: string, title: string) => {
    currentChapterNum = chapterNum;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    const titleLines = doc.splitTextToSize(title.toUpperCase(), CONTENT_W - 10) as string[];
    const titleBlockH = titleLines.length * 6.4;
    const headerBoxH = 14 + titleBlockH + 5;

    // Prevent orphaned chapter headers near page bottom (ensure room for header + first card row)
    ensureSpace(headerBoxH + 74);
    chapterPages[String(chapterNum).padStart(2, '0')] = doc.getNumberOfPages();

    doc.setFillColor(...C_BLACK);
    doc.rect(MARGIN_X, y, CONTENT_W, headerBoxH, 'F');
    doc.setFillColor(...C_ORANGE);
    doc.rect(MARGIN_X, y, CONTENT_W, 2.2, 'F');

    // Clear capHeight top offset + >= 7mm gap between eyebrow and display heading
    drawText(eyebrow.toUpperCase(), MARGIN_X + 5, y + 8.5, {
      font: 'courier',
      style: 'bold',
      size: 8.5,
      color: [249, 115, 22],
    });

    titleLines.forEach((line, idx) => {
      drawText(line, MARGIN_X + 5, y + 16 + idx * 6.4, {
        font: 'helvetica',
        style: 'bold',
        size: 15,
        color: C_WHITE,
      });
    });

    y += headerBoxH + 4;
  };

  const measureCard = (params: CardSpec, cardW: number) => {
    const padX = 5;
    const padTop = 5;
    const padBottom = 4.5;
    const innerW = cardW - padX * 2;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    const headingLines = doc.splitTextToSize(params.heading, params.rightBadge ? innerW - 34 : innerW) as string[];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    const paraBlocks = (params.bodyParagraphs ?? []).map((p) => doc.splitTextToSize(p, innerW) as string[]);
    const bulletBlocks = (params.bullets ?? []).map((b) => doc.splitTextToSize(`· ${b}`, innerW - 1.5) as string[]);

    const eyebrowOffset = params.eyebrow ? 6.8 : 0;
    const headingHeight = headingLines.length * 4.8;
    const paraHeight = paraBlocks.reduce((acc, lines) => acc + lines.length * 4.0 + 1.5, 0);
    const bulletHeight = bulletBlocks.reduce((acc, lines) => acc + lines.length * 4.0 + 1.2, 0);
    const bodyGap = paraHeight > 0 || bulletHeight > 0 ? 2.5 : 0;

    const totalH = padTop + 3.0 + eyebrowOffset + headingHeight + bodyGap + paraHeight + bulletHeight + padBottom;
    return {
      totalH,
      padX,
      padTop,
      headingLines,
      paraBlocks,
      bulletBlocks,
      headingHeight,
    };
  };

  const renderCardAt = (params: CardSpec, x: number, topY: number, cardW: number, fixedHeight?: number) => {
    const m = measureCard(params, cardW);
    const boxH = fixedHeight ?? m.totalH;
    const variant = params.variant ?? 'white';

    const bgColor =
      variant === 'dark'
        ? C_BLACK
        : variant === 'ash'
          ? C_ASH
          : variant === 'leak'
            ? C_LEAK_BG
            : variant === 'charcoal'
              ? C_CHARCOAL
              : C_WHITE;
    const borderColor = variant === 'leak' ? [254, 202, 202] : variant === 'charcoal' ? C_ORANGE : C_BLACK;
    const textPrimary = variant === 'dark' || variant === 'charcoal' ? C_WHITE : variant === 'leak' ? C_LEAK_INK : C_BLACK;
    const textBody = variant === 'dark' || variant === 'charcoal' ? [228, 228, 231] : variant === 'leak' ? [127, 29, 29] : [39, 39, 42];
    const eyebrowColor: [number, number, number] =
      variant === 'dark' || variant === 'charcoal' ? [249, 115, 22] : variant === 'leak' ? C_LEAK_INK : C_ORANGE_DEEP;

    doc.setFillColor(...bgColor);
    doc.setDrawColor(borderColor[0], borderColor[1], borderColor[2]);
    doc.setLineWidth(0.45);
    doc.rect(x, topY, cardW, boxH, 'FD');

    let cursorY = topY + m.padTop + 3.0;

    if (params.eyebrow) {
      drawText(params.eyebrow.toUpperCase(), x + m.padX, cursorY, {
        font: 'courier',
        style: 'bold',
        size: 8,
        color: eyebrowColor,
      });
      cursorY += 6.8;
    }

    if (params.rightBadge) {
      doc.setFont('courier', 'bold');
      doc.setFontSize(9.5);
      const bw = doc.getTextWidth(params.rightBadge);
      drawText(params.rightBadge, x + cardW - m.padX - bw, cursorY, {
        font: 'courier',
        style: 'bold',
        size: 9.5,
        color: eyebrowColor,
      });
    }

    m.headingLines.forEach((line, idx) => {
      drawText(line, x + m.padX, cursorY + idx * 4.8, {
        font: 'helvetica',
        style: 'bold',
        size: 10.5,
        color: textPrimary,
      });
    });
    cursorY += m.headingHeight + 2.5;

    m.paraBlocks.forEach((lines) => {
      lines.forEach((line) => {
        drawText(line, x + m.padX, cursorY, {
          font: 'helvetica',
          style: 'normal',
          size: 8.8,
          color: textBody as [number, number, number],
        });
        cursorY += 4.0;
      });
      cursorY += 1.5;
    });

    m.bulletBlocks.forEach((lines) => {
      lines.forEach((line) => {
        drawText(line, x + m.padX + 1, cursorY, {
          font: 'helvetica',
          style: 'normal',
          size: 8.8,
          color: textBody as [number, number, number],
        });
        cursorY += 4.0;
      });
      cursorY += 1.2;
    });

    return boxH;
  };

  const drawCard = (params: CardSpec) => {
    const m = measureCard(params, CONTENT_W);
    ensureSpace(m.totalH + 3.2);
    renderCardAt(params, MARGIN_X, y, CONTENT_W);
    y += m.totalH + 3.2;
  };

  const drawCardRow = (left: CardSpec, right: CardSpec) => {
    const colGap = 4;
    const colW = (CONTENT_W - colGap) / 2;
    const ml = measureCard(left, colW);
    const mr = measureCard(right, colW);
    const rowH = Math.max(ml.totalH, mr.totalH);
    ensureSpace(rowH + 3.2);
    renderCardAt(left, MARGIN_X, y, colW, rowH);
    renderCardAt(right, MARGIN_X + colW + colGap, y, colW, rowH);
    y += rowH + 3.2;
  };

  // =========================================================================
  // PAGE 1 · COVER PAGE (NO PRICING ON COVER PER STRICT CHAPTER 08 RULE)
  // =========================================================================
  doc.setFillColor(...C_BLACK);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');
  doc.setFillColor(...C_ORANGE);
  doc.rect(0, 0, PAGE_W, 8, 'F');
  doc.setFillColor(...C_CHARCOAL);
  doc.setDrawColor(...C_ORANGE);
  doc.setLineWidth(0.7);
  doc.rect(MARGIN_X, 24, 58, 18, 'FD');
  drawText('REX MEDIA', MARGIN_X + 6, 35, { font: 'helvetica', style: 'bold', size: 15, color: C_WHITE });
  drawText('STRATEGY. CREATIVITY. DIGITAL GROWTH.', MARGIN_X + 68, 35, {
    font: 'courier',
    style: 'bold',
    size: 9,
    color: [249, 115, 22],
  });

  drawText('COMMERCIAL BRAND & GROWTH PROPOSAL', MARGIN_X, 82, {
    font: 'courier',
    style: 'bold',
    size: 10,
    color: [249, 115, 22],
  });
  drawText(CLIENT_CONFIG.brandName.toUpperCase(), MARGIN_X, 108, {
    font: 'helvetica',
    style: 'bold',
    size: 38,
    color: C_WHITE,
  });

  const subLines = doc.splitTextToSize(CLIENT_CONFIG.proposalTitle, CONTENT_W) as string[];
  subLines.forEach((line, i) => {
    drawText(line, MARGIN_X, 126 + i * 8, {
      font: 'helvetica',
      style: 'normal',
      size: 15,
      color: [212, 212, 216],
    });
  });

  doc.setFillColor(20, 20, 24);
  doc.setDrawColor(...C_ORANGE);
  doc.setLineWidth(0.8);
  doc.rect(MARGIN_X, 168, CONTENT_W, 70, 'FD');

  drawText('CLIENT PROFILE & DEPLOYMENT TARGET', MARGIN_X + 8, 180, {
    font: 'courier',
    style: 'bold',
    size: 9,
    color: [249, 115, 22],
  });
  drawLinkLine(
    `Client Brand: ${CLIENT_CONFIG.brandName} (${CLIENT_CONFIG.instagramHandle})`,
    CLIENT_CONFIG.instagramUrl,
    MARGIN_X + 8,
    192,
    10.5,
    C_WHITE,
  );
  drawText(`Market Focus: ${CLIENT_CONFIG.cityFocus} · Theme: ${CLIENT_CONFIG.brandThemeColors}`, MARGIN_X + 8, 201, {
    size: 10,
    color: [228, 228, 231],
  });
  drawLinkLine(
    `Prepared By: ${AGENCY_CONFIG.name} (${AGENCY_CONFIG.instagramHandle}) · ${AGENCY_CONFIG.email}`,
    `mailto:${AGENCY_CONFIG.email}`,
    MARGIN_X + 8,
    210,
    10,
    [228, 228, 231],
  );
  drawLinkLine(
    `Direct WhatsApp & Phone: ${AGENCY_CONFIG.phoneDisplay} · ${AGENCY_CONFIG.websiteLabel}`,
    AGENCY_CONFIG.whatsappHref,
    MARGIN_X + 8,
    219,
    10,
    [228, 228, 231],
  );
  drawText(`Canonical Proposal Subdomain: ${CLIENT_CONFIG.targetSubdomain}`, MARGIN_X + 8, 228, {
    font: 'courier',
    size: 9,
    color: [161, 161, 170],
  });

  // Cover Quick Action Buttons (Page jump + External links, zero pricing)
  const coverBtnW = (CONTENT_W - 8) / 3;
  drawButtonLink('OPEN TABLE OF CONTENTS >>', { pageNumber: 2 }, MARGIN_X, 248, coverBtnW, 12, 'orange');
  drawButtonLink('VISIT WWW.REXMEDIA.AE', { url: AGENCY_CONFIG.websiteUrl }, MARGIN_X + coverBtnW + 4, 248, coverBtnW, 12, 'outlineWhite');
  drawButtonLink('INSTAGRAM @ONE10CAFE.KHI', { url: CLIENT_CONFIG.instagramUrl }, MARGIN_X + (coverBtnW + 4) * 2, 248, coverBtnW, 12, 'outlineWhite');

  // =========================================================================
  // PAGE 2 · INDEX / TABLE OF CONTENTS (DYNAMIC BACK-FILL PASS AT END)
  // =========================================================================
  addNewPage();
  const tocPageNum = doc.getNumberOfPages();
  drawText('INDEX · PROPOSAL CHAPTERS', MARGIN_X, 28, {
    font: 'courier',
    style: 'bold',
    size: 10,
    color: C_ORANGE,
  });
  drawText('TABLE OF CONTENTS', MARGIN_X, 40, {
    font: 'helvetica',
    style: 'bold',
    size: 22,
    color: C_BLACK,
  });

  const tocRowTops: number[] = [];
  CHAPTERS.forEach((ch, idx) => {
    const rowY = 52 + idx * 19;
    tocRowTops.push(rowY);
    doc.setFillColor(...(idx % 2 === 0 ? C_ASH : C_WHITE));
    doc.setDrawColor(...C_BLACK);
    doc.setLineWidth(0.5);
    doc.rect(MARGIN_X, rowY, CONTENT_W, 15, 'FD');
    drawText(`CHAPTER ${ch.index}`, MARGIN_X + 5, rowY + 9.8, {
      font: 'courier',
      style: 'bold',
      size: 9.5,
      color: C_ORANGE,
    });
    drawText(ch.title, MARGIN_X + 36, rowY + 9.8, {
      font: 'helvetica',
      style: 'bold',
      size: 10.5,
      color: C_BLACK,
    });
  });

  const linksBoxY = 212;
  doc.setFillColor(...C_BLACK);
  doc.rect(MARGIN_X, linksBoxY, CONTENT_W, 62, 'F');
  drawText('VERIFIED REFERENCE & DIRECT CONTACT BUTTONS', MARGIN_X + 6, linksBoxY + 9.5, {
    font: 'courier',
    style: 'bold',
    size: 8.5,
    color: [249, 115, 22],
  });
  drawLinkLine(`One 10 Cafe Instagram: ${CLIENT_CONFIG.instagramUrl}`, CLIENT_CONFIG.instagramUrl, MARGIN_X + 6, linksBoxY + 17.5, 8.8, C_WHITE);
  drawLinkLine(`Rex Media Instagram: ${AGENCY_CONFIG.instagramUrl}`, AGENCY_CONFIG.instagramUrl, MARGIN_X + 6, linksBoxY + 24, 8.8, C_WHITE);
  drawLinkLine(`Rex Media Website: ${AGENCY_CONFIG.websiteUrl}`, AGENCY_CONFIG.websiteUrl, MARGIN_X + 6, linksBoxY + 30.5, 8.8, C_WHITE);
  drawLinkLine(`Google Maps Karachi Pin: ${CLIENT_CONFIG.mapsUrl}`, CLIENT_CONFIG.mapsUrl, MARGIN_X + 6, linksBoxY + 37, 8.8, C_WHITE);

  const tocBtnW = (CONTENT_W - 20) / 3;
  drawButtonLink('WHATSAPP +923102908090', { url: AGENCY_CONFIG.whatsappHref }, MARGIN_X + 6, linksBoxY + 44, tocBtnW, 11, 'orange');
  drawButtonLink('EMAIL REX MEDIA', { url: `mailto:${AGENCY_CONFIG.email}` }, MARGIN_X + 6 + tocBtnW + 4, linksBoxY + 44, tocBtnW, 11, 'white');
  drawButtonLink('CALL DIRECT', { url: AGENCY_CONFIG.phoneHref }, MARGIN_X + 6 + (tocBtnW + 4) * 2, linksBoxY + 44, tocBtnW, 11, 'outlineWhite');

  // =========================================================================
  // CHAPTER 01 · DIGITAL GAP & VERIFIED BRIEF
  // =========================================================================
  addNewPage();
  drawChapterHeader(1, 'Chapter 01 · Diagnostic Brief', 'Why Does a Destination Built for Karachi Sit Quiet Behind 72 Followers?');

  drawCardRow(
    {
      eyebrow: 'Understanding One 10 Cafe',
      heading: 'A Recognisable Karachi Social Destination',
      bodyParagraphs: [
        'A cafe is an experience, a social environment and a hospitality brand customers actively want to revisit.',
        `Rex Media positions ${CLIENT_CONFIG.brandName} in ${CLIENT_CONFIG.cityFocus} using cohesive orange and white brand craft and measurable local discovery.`,
      ],
      variant: 'ash',
    },
    {
      eyebrow: 'Verified Baseline Brief',
      heading: `${CLIENT_CONFIG.brandName} (${CLIENT_CONFIG.instagramHandle})`,
      bullets: [
        `Target City: ${CLIENT_CONFIG.cityFocus}`,
        `${CLIENT_CONFIG.auditBaseline.created} · ${CLIENT_CONFIG.auditBaseline.followers}`,
        CLIENT_CONFIG.auditBaseline.posts,
        CLIENT_CONFIG.websiteStatus,
      ],
      variant: 'white',
    },
  );

  ensureSpace(14);
  const ch1BtnW = (CONTENT_W - 8) / 3;
  drawButtonLink('OPEN @ONE10CAFE.KHI >>', { url: CLIENT_CONFIG.instagramUrl }, MARGIN_X, y, ch1BtnW, 10, 'dark');
  drawButtonLink('GOOGLE MAPS KARACHI PIN >>', { url: CLIENT_CONFIG.mapsUrl }, MARGIN_X + ch1BtnW + 4, y, ch1BtnW, 10, 'orange');
  drawButtonLink('REX MEDIA @REXMEDIA >>', { url: AGENCY_CONFIG.instagramUrl }, MARGIN_X + (ch1BtnW + 4) * 2, y, ch1BtnW, 10, 'white');
  y += 14;

  drawCardRow(
    { eyebrow: `Pillar ${CH01_PHILOSOPHY[0].index}`, heading: CH01_PHILOSOPHY[0].title, bodyParagraphs: [CH01_PHILOSOPHY[0].summary] },
    { eyebrow: `Pillar ${CH01_PHILOSOPHY[1].index}`, heading: CH01_PHILOSOPHY[1].title, bodyParagraphs: [CH01_PHILOSOPHY[1].summary] },
  );
  drawCardRow(
    { eyebrow: `Pillar ${CH01_PHILOSOPHY[2].index}`, heading: CH01_PHILOSOPHY[2].title, bodyParagraphs: [CH01_PHILOSOPHY[2].summary] },
    { eyebrow: `Pillar ${CH01_PHILOSOPHY[3].index}`, heading: CH01_PHILOSOPHY[3].title, bodyParagraphs: [CH01_PHILOSOPHY[3].summary] },
  );

  drawCardRow(
    { eyebrow: 'The Cost of Waiting', heading: 'Digital Leaks Draining Momentum', bullets: CH01_WAITING_VS_GAINS.waitingCosts, variant: 'leak' },
    { eyebrow: 'Immediate Gains', heading: 'What Changes Upon Activation', bullets: CH01_WAITING_VS_GAINS.immediateGains, variant: 'dark' },
  );

  // =========================================================================
  // CHAPTER 02 · BRAND AUDIT & CASE EXPERIENCE
  // =========================================================================
  drawChapterHeader(2, 'Chapter 02 · Brand Audit & Portfolio', 'Honest Baseline Review & Culinary Experience');

  drawCard({
    eyebrow: 'Evidence Led Account Policy · Bio Refinement',
    heading: 'Instagram Account Audit Without Assumptions',
    bodyParagraphs: [CLIENT_CONFIG.auditBaseline.accountHealthPolicy, CLIENT_CONFIG.auditBaseline.bioNote],
    variant: 'charcoal',
  });

  drawCardRow(
    { eyebrow: 'Strengths to Protect', heading: 'Assets Ready to Amplify', bullets: CH02_AUDIT_STRENGTHS, variant: 'white' },
    { eyebrow: 'Leaks Resolved', heading: 'Immediate Month 1 Fixes', bullets: CH02_AUDIT_LEAKS, variant: 'leak' },
  );

  drawCard({
    eyebrow: 'Partnership Objectives 01 to 08',
    heading: 'Eight Outcomes Guiding Every Deliverable',
    bullets: CH02_OBJECTIVES.map((o) => `${o.index}. ${o.label}: ${o.detail}`),
    variant: 'ash',
  });

  drawCardRow(
    {
      eyebrow: `Portfolio · ${CH02_CASE_STUDIES[0].sector}`,
      heading: CH02_CASE_STUDIES[0].brand,
      bodyParagraphs: [CH02_CASE_STUDIES[0].strategicTakeaway, CH02_CASE_STUDIES[0].verifiedMetricStatus],
      bullets: CH02_CASE_STUDIES[0].focusAreas,
    },
    {
      eyebrow: `Portfolio · ${CH02_CASE_STUDIES[1].sector}`,
      heading: CH02_CASE_STUDIES[1].brand,
      bodyParagraphs: [CH02_CASE_STUDIES[1].strategicTakeaway, CH02_CASE_STUDIES[1].verifiedMetricStatus],
      bullets: CH02_CASE_STUDIES[1].focusAreas,
    },
  );
  drawCard({
    eyebrow: `Portfolio · ${CH02_CASE_STUDIES[2].sector}`,
    heading: CH02_CASE_STUDIES[2].brand,
    bodyParagraphs: [CH02_CASE_STUDIES[2].strategicTakeaway, CH02_CASE_STUDIES[2].verifiedMetricStatus],
    bullets: CH02_CASE_STUDIES[2].focusAreas,
    variant: 'white',
  });

  // =========================================================================
  // CHAPTER 03 · MARKET POSITIONING & BENCHMARKS
  // =========================================================================
  drawChapterHeader(3, 'Chapter 03 · Karachi Competitive Landscape', 'Aspirational Karachi Hospitality & Dining Benchmarks');

  for (let i = 0; i < CH03_COMPETITORS.length; i += 2) {
    const a = CH03_COMPETITORS[i];
    const b = CH03_COMPETITORS[i + 1];
    const toSpec = (c: typeof a): CardSpec => ({
      eyebrow: `${c.index} · ${c.categoryType}`,
      heading: c.name,
      bodyParagraphs: [`Positioning: ${c.positioning}`, `Counter Strategy: ${c.counterStrategy}`],
      variant: c.index === '03' ? 'ash' : 'white',
    });
    if (b) {
      drawCardRow(toSpec(a), toSpec(b));
    } else {
      drawCard(toSpec(a));
    }
  }

  ensureSpace(14);
  drawButtonLink('VIEW BENCHMARK PROFILE @BLANQS.PK >>', { url: 'https://www.instagram.com/blanqs.pk/' }, MARGIN_X, y, 88, 10, 'orange');
  y += 14;

  // =========================================================================
  // CHAPTER 04 · GROWTH ECOSYSTEM
  // =========================================================================
  drawChapterHeader(4, 'Chapter 04 · Integrated Growth System', 'Eight Interconnected Growth Stations');

  for (let i = 0; i < GROWTH_STATIONS.length; i += 2) {
    const a = GROWTH_STATIONS[i];
    const b = GROWTH_STATIONS[i + 1];
    drawCardRow(
      {
        eyebrow: `Station ${a.index} · ${a.clusterLabel}`,
        heading: a.title,
        bodyParagraphs: [`Solves: ${a.problemSolved}`, `Execution: ${a.monthlyExecution}`],
      },
      {
        eyebrow: `Station ${b.index} · ${b.clusterLabel}`,
        heading: b.title,
        bodyParagraphs: [`Solves: ${b.problemSolved}`, `Execution: ${b.monthlyExecution}`],
      },
    );
  }

  drawCard({
    eyebrow: 'How All Services Work Together',
    heading: 'End to End Value Chain From Identity to Repeat Loyalty',
    bullets: CH04_ECOSYSTEM_CHAIN,
    variant: 'dark',
  });

  // =========================================================================
  // CHAPTER 05 · SEARCH, MAPS, DM AUTOMATION & OPTIONAL 3D WEBSITE
  // =========================================================================
  drawChapterHeader(5, 'Chapter 05 · Search, Web & Enquiry Capture', 'Search Clarity, Maps, DM Flows & Standalone 3D Website');

  drawCardRow(
    {
      eyebrow: 'Standalone Option · Excluded From Retainer',
      heading: 'Bespoke 3D Interactive Cafe Website',
      bullets: CH05_WEBSITE_FEATURES,
      variant: 'white',
    },
    {
      eyebrow: 'Zero Lost Enquiries · Human Handover',
      heading: 'Structured Instagram DM Automation',
      bodyParagraphs: ['Collects and routes menu requests, hours, Maps pins and booking intake without falsely confirming tables.'],
      bullets: CH05_DM_FLOWS.map((f) => `${f.trigger}: ${f.action}`),
      variant: 'charcoal',
    },
  );

  drawCardRow(
    { eyebrow: CH05_SEARCH_PILLARS[0].code, heading: CH05_SEARCH_PILLARS[0].title, bodyParagraphs: [CH05_SEARCH_PILLARS[0].plainMeaning], bullets: CH05_SEARCH_PILLARS[0].activities, variant: 'ash' },
    { eyebrow: CH05_SEARCH_PILLARS[1].code, heading: CH05_SEARCH_PILLARS[1].title, bodyParagraphs: [CH05_SEARCH_PILLARS[1].plainMeaning], bullets: CH05_SEARCH_PILLARS[1].activities, variant: 'ash' },
  );
  drawCardRow(
    { eyebrow: CH05_SEARCH_PILLARS[2].code, heading: CH05_SEARCH_PILLARS[2].title, bodyParagraphs: [CH05_SEARCH_PILLARS[2].plainMeaning], bullets: CH05_SEARCH_PILLARS[2].activities, variant: 'white' },
    {
      eyebrow: 'Google Business Profile & Maps',
      heading: 'Local Karachi Discovery Architecture',
      bodyParagraphs: ['Setup, accurate hours, menu links, categories, photography and review workflow. No specific Maps ranking guaranteed.'],
      variant: 'white',
    },
  );

  ensureSpace(14);
  drawButtonLink('OPEN GOOGLE MAPS KARACHI PIN >>', { url: CLIENT_CONFIG.mapsUrl }, MARGIN_X, y, 82, 10, 'dark');
  y += 14;

  // =========================================================================
  // CHAPTER 06 · 5 PHASE LAUNCH & CONTENT PRODUCTION
  // =========================================================================
  drawChapterHeader(6, 'Chapter 06 · Launch Engine & Production', 'Five Phase Launch Strategy & Visual Production');

  for (let i = 0; i < CH06_LAUNCH_PHASES.length; i += 2) {
    const a = CH06_LAUNCH_PHASES[i];
    const b = CH06_LAUNCH_PHASES[i + 1];
    const toSpec = (lp: typeof a): CardSpec => ({
      eyebrow: `${lp.phase} · ${lp.windowLabel}`,
      heading: lp.title,
      bodyParagraphs: [lp.objective],
      bullets: lp.actions,
      variant: lp.phase === 'Phase 03' ? 'ash' : 'white',
    });
    if (b) {
      drawCardRow(toSpec(a), toSpec(b));
    } else {
      drawCard(toSpec(a));
    }
  }

  drawCardRow(
    {
      eyebrow: `Monthly Volume · ${CH06_PRODUCTION_SPEC.monthlyTotal} Assets`,
      heading: `${CH06_PRODUCTION_SPEC.monthlyReels} Reels + ${CH06_PRODUCTION_SPEC.monthlyStatic} Static Posts`,
      bullets: CH06_PRODUCTION_SPEC.equipment,
      variant: 'dark',
    },
    {
      eyebrow: 'Four Platforms · Four Funnel Stages',
      heading: 'Distribution & Customer Journey',
      bullets: [
        ...CH06_PRODUCTION_SPEC.platforms.map((p) => `${p.name}: ${p.role}`),
        ...CH06_PRODUCTION_SPEC.funnelStages.map((f) => `${f.stage}: ${f.metricFocus}`),
      ],
      variant: 'white',
    },
  );

  // =========================================================================
  // CHAPTER 07 · 90 DAY ROADMAP & MEASUREMENT
  // =========================================================================
  drawChapterHeader(7, 'Chapter 07 · Roadmap & Accountability', '90 Day Launch Sequence, KPIs & Transparency');

  drawCardRow(
    { eyebrow: `${CH07_ROADMAP_90_DAY[0].phase} · ${CH07_ROADMAP_90_DAY[0].window}`, heading: CH07_ROADMAP_90_DAY[0].title, bullets: CH07_ROADMAP_90_DAY[0].milestones },
    { eyebrow: `${CH07_ROADMAP_90_DAY[1].phase} · ${CH07_ROADMAP_90_DAY[1].window}`, heading: CH07_ROADMAP_90_DAY[1].title, bullets: CH07_ROADMAP_90_DAY[1].milestones },
  );
  drawCardRow(
    { eyebrow: `${CH07_ROADMAP_90_DAY[2].phase} · ${CH07_ROADMAP_90_DAY[2].window}`, heading: CH07_ROADMAP_90_DAY[2].title, bullets: CH07_ROADMAP_90_DAY[2].milestones },
    {
      eyebrow: 'Months 04 to 12 Horizon',
      heading: 'Long Term Compounding Trajectory',
      bullets: CH07_LONG_TERM_PHASES.map((l) => `${l.window}: ${l.focus}`),
      variant: 'ash',
    },
  );

  drawCardRow(
    { eyebrow: 'Governance', heading: CH07_ACCOUNTABILITY_PILLARS[0].title, bodyParagraphs: [CH07_ACCOUNTABILITY_PILLARS[0].body] },
    { eyebrow: 'Measurement', heading: CH07_ACCOUNTABILITY_PILLARS[1].title, bodyParagraphs: [CH07_ACCOUNTABILITY_PILLARS[1].body] },
  );
  drawCardRow(
    { eyebrow: 'Reporting Loop', heading: CH07_ACCOUNTABILITY_PILLARS[2].title, bodyParagraphs: [CH07_ACCOUNTABILITY_PILLARS[2].body] },
    { eyebrow: 'Expectation Clarity', heading: 'Transparent Performance Notice', bodyParagraphs: [CH07_DISCLAIMER], variant: 'leak' },
  );

  // =========================================================================
  // CHAPTER 08 · COMMERCIAL INVESTMENT & TERMS (PRICING REVEALED HERE ONLY)
  // =========================================================================
  drawChapterHeader(8, 'Chapter 08 · Commercial Proposal', 'Retainer Total, Standalone 3D Website Quote & Ads Budget');

  drawCard({
    eyebrow: `${CH08_PRICING.billingModelLabel} · ${CH08_PRICING.paymentTerms}`,
    heading: `Total Monthly Retainer Cost: ${CH08_PRICING.monthlyFeeFormatted} / Month`,
    bodyParagraphs: [
      'Includes all 7 integrated monthly marketing deliverables (Items 01 to 07) under one flat monthly fee, with no itemized breakdown required.',
      `Ads Budget: ${CH08_PRICING.adBudgetRangeText}`,
    ],
    variant: 'dark',
  });

  drawCard({
    eyebrow: CH08_STANDALONE_WEBSITE_QUOTE.label,
    heading: CH08_STANDALONE_WEBSITE_QUOTE.title,
    rightBadge: CH08_STANDALONE_WEBSITE_QUOTE.priceRangeFormatted,
    bodyParagraphs: [CH08_STANDALONE_WEBSITE_QUOTE.summary],
    bullets: CH08_STANDALONE_WEBSITE_QUOTE.tiers,
    variant: 'charcoal',
  });

  CH08_DELIVERABLES.forEach((item) => {
    drawCard({
      eyebrow: `Deliverable ${item.index}`,
      heading: item.title,
      rightBadge: 'INCLUDED',
      bodyParagraphs: [item.summary],
      bullets: item.details,
      variant: 'white',
    });
  });

  drawCardRow(
    {
      eyebrow: 'Ads Budget',
      heading: `${CH08_PRICING.adBudgetMinFormatted} to ${CH08_PRICING.adBudgetMaxFormatted} / Mo`,
      bodyParagraphs: [`Funded directly by client from Month 2. Suggested start ${CH08_PRICING.adBudgetSuggestedStart}, scaling only when justified by validated performance.`],
      variant: 'ash',
    },
    {
      eyebrow: 'Separate Expenses & Third Party Tools',
      heading: 'Direct Client Pass Through Items',
      bullets: CH08_SEPARATE_EXPENSES,
      variant: 'white',
    },
  );

  drawCard({
    eyebrow: 'Onboarding & Access Readiness',
    heading: 'Client Responsibilities For Smooth Week 1 Kickoff',
    bullets: CH08_CLIENT_RESPONSIBILITIES,
    variant: 'ash',
  });

  drawCard({
    eyebrow: `${AGENCY_CONFIG.name} · ${AGENCY_CONFIG.tagline}`,
    heading: 'Closing Vision',
    bodyParagraphs: [
      CH08_CLOSING_STATEMENT,
      `Contact: ${AGENCY_CONFIG.email} · WhatsApp & Phone: ${AGENCY_CONFIG.phoneDisplay} · ${AGENCY_CONFIG.websiteLabel}`,
    ],
    variant: 'charcoal',
  });

  const waKickoffMsg = encodeURIComponent(
    `Hello ${AGENCY_CONFIG.name} team, we would like to proceed with the Commercial Growth Proposal for ${CLIENT_CONFIG.brandName} in ${CLIENT_CONFIG.cityFocus}.`,
  );
  const mailSubject = encodeURIComponent(`${CLIENT_CONFIG.brandName} x ${AGENCY_CONFIG.name} · Growth Partnership Kickoff`);
  const mailBody = encodeURIComponent(
    `Hello ${AGENCY_CONFIG.name},\n\nWe are ready to schedule the Month 1 kickoff audit for ${CLIENT_CONFIG.brandName}.\n\nTarget City: ${CLIENT_CONFIG.cityFocus}`,
  );

  ensureSpace(52);
  doc.setFillColor(...C_BLACK);
  doc.setDrawColor(...C_ORANGE);
  doc.setLineWidth(0.7);
  doc.rect(MARGIN_X, y, CONTENT_W, 48, 'FD');
  drawText('DIRECT KICKOFF & PROPOSAL ACCEPTANCE BUTTONS', MARGIN_X + 6, y + 8, {
    font: 'courier',
    style: 'bold',
    size: 8.5,
    color: [249, 115, 22],
  });

  const ch8HalfW = (CONTENT_W - 16) / 2;
  drawButtonLink(
    `ORDER GROWTH VIA WHATSAPP (${AGENCY_CONFIG.phoneDisplay})`,
    { url: `${AGENCY_CONFIG.whatsappHref}?text=${waKickoffMsg}` },
    MARGIN_X + 6,
    y + 12,
    ch8HalfW,
    11,
    'orange',
  );
  drawButtonLink(
    `EMAIL KICKOFF (${AGENCY_CONFIG.email.toUpperCase()})`,
    { url: `mailto:${AGENCY_CONFIG.email}?subject=${mailSubject}&body=${mailBody}` },
    MARGIN_X + 10 + ch8HalfW,
    y + 12,
    ch8HalfW,
    11,
    'white',
  );

  const ch8ThirdW = (CONTENT_W - 20) / 3;
  drawButtonLink(
    `CALL ${AGENCY_CONFIG.phoneDisplay}`,
    { url: AGENCY_CONFIG.phoneHref },
    MARGIN_X + 6,
    y + 27,
    ch8ThirdW,
    10.5,
    'outlineWhite',
  );
  drawButtonLink(
    `VISIT ${AGENCY_CONFIG.websiteLabel.toUpperCase()}`,
    { url: AGENCY_CONFIG.websiteUrl },
    MARGIN_X + 6 + ch8ThirdW + 4,
    y + 27,
    ch8ThirdW,
    10.5,
    'outlineWhite',
  );
  drawButtonLink(
    'BACK TO INDEX (PAGE 02)',
    { pageNumber: 2 },
    MARGIN_X + 6 + (ch8ThirdW + 4) * 2,
    y + 27,
    ch8ThirdW,
    10.5,
    'outlineWhite',
  );
  externalUrls.push(AGENCY_CONFIG.whatsappHref);
  y += 52;

  // =========================================================================
  // BACK-FILL TOC TARGET PAGE NUMBERS + CLICKABLE INTERNAL JUMP LINKS
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  doc.setPage(tocPageNum);
  CHAPTERS.forEach((ch, idx) => {
    const targetPage = chapterPages[ch.index] ?? 3;
    const rowY = tocRowTops[idx];
    const label = `PAGE ${String(targetPage).padStart(2, '0')}`;
    drawText(label, MARGIN_X + CONTENT_W - 22, rowY + 9.8, {
      font: 'courier',
      style: 'bold',
      size: 9.5,
      color: C_BLACK,
    });
    doc.link(MARGIN_X, rowY, CONTENT_W, 15, { pageNumber: targetPage });
  });

  for (let p = 2; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...C_MUTED);
    const footerLabel = `${CLIENT_CONFIG.brandName} · ${AGENCY_CONFIG.name} Commercial Proposal`;
    const pageLabel = `Page ${p} of ${totalPages}`;
    doc.text(footerLabel, MARGIN_X, PAGE_H - 8);
    const pageLabelW = doc.getTextWidth(pageLabel);
    doc.text(pageLabel, PAGE_W - MARGIN_X - pageLabelW, PAGE_H - 8);
    recordText(footerLabel);
    recordText(pageLabel);

    if (p >= 3) {
      const idxLabel = 'INDEX P.02';
      doc.setFont('courier', 'bold');
      doc.setTextColor(...C_ORANGE_DEEP);
      const idxW = doc.getTextWidth(idxLabel);
      const idxX = PAGE_W - MARGIN_X - pageLabelW - idxW - 8;
      doc.text(idxLabel, idxX, PAGE_H - 8);
      doc.link(idxX - 1, PAGE_H - 12, idxW + 2, 6, { pageNumber: 2 });
      recordText(idxLabel);
    }
  }

  return {
    doc,
    totalPages,
    chapterPages,
    extractedStrings,
    chapter1To7Strings,
    externalUrls,
  };
}

export function downloadProposalPdf(): void {
  const { doc } = buildProposalPdfDocument();
  doc.save('One_10_Cafe_Rex_Media_Growth_Proposal.pdf');
}
