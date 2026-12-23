export interface ChapterNavItem {
  id: string;
  index: string;
  navLabel: string;
  title: string;
}

export interface BenchmarkCompetitor {
  index: string;
  name: string;
  categoryType: 'Aspirational Benchmark' | 'Category Benchmark';
  corridor: string;
  instagramHandle?: string;
  instagramUrl?: string;
  positioning: string;
  whyTheyCaptureAttention: string;
  counterStrategy: string;
}

export interface GrowthStation {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  cluster: 'brand' | 'traffic' | 'conversion';
  clusterLabel: string;
  angleDeg: number;
  baseRadius: number;
  problemSolved: string;
  monthlyExecution: string;
  commercialOutcome: string;
}

export interface LaunchPhase {
  phase: string;
  title: string;
  windowLabel: string;
  objective: string;
  actions: string[];
}

export interface RoadmapQuarter {
  phase: string;
  title: string;
  window: string;
  objective: string;
  milestones: string[];
}

export interface ServiceDeliverable {
  index: string;
  title: string;
  monthlyAllocation: string;
  allocationNumeric: number;
  summary: string;
  details: string[];
}

export interface CaseStudyRef {
  brand: string;
  sector: string;
  focusAreas: string[];
  strategicTakeaway: string;
  verifiedMetricStatus: string;
}

export const AGENCY_CONFIG = {
  name: 'Rex Media',
  tagline: 'Strategy. Creativity. Digital Growth.',
  email: 'contact@rexmedia.ae',
  phoneDisplay: '+923102908090',
  phoneHref: 'tel:+923102908090',
  whatsappHref: 'https://wa.me/923102908090',
  websiteUrl: 'https://www.rexmedia.ae',
  websiteLabel: 'www.rexmedia.ae',
  instagramHandle: '@rexmedia',
  instagramUrl: 'https://www.instagram.com/rexmedia/',
} as const;

export const CLIENT_CONFIG = {
  brandName: 'One 10 Cafe',
  tagline: 'Contemporary Specialty Coffee & Hospitality Destination',
  industryAndNiche: 'Specialty Cafe & Culinary Experience',
  cityFocus: 'Karachi, Pakistan',
  addressAndHours: 'Karachi, Pakistan · Branch Address & Hours Finalized in Onboarding',
  mapsUrl: 'https://maps.google.com/?q=One+10+Cafe+Karachi+Pakistan',
  mapsLabel: 'Google Maps · Karachi Pin Setup',
  websiteStatus: 'No live website yet (Onboarding build included)',
  instagramHandle: '@one10cafe.khi',
  instagramUrl: 'https://www.instagram.com/one10cafe.khi/',
  brandThemeColors: 'Signature Orange & Crisp White',
  auditBaseline: {
    followers: 'Approx. 72 followers',
    posts: '2 posts published (Nov 14 & Nov 16, 2026)',
    created: 'Account created October 2026',
    inactivityNote: 'Over 1 month without consistent publishing activity',
    bioNote: 'Bio copy & punctuation around "special in house" require editorial refinement',
    accountHealthPolicy:
      'Rex Media never assumes an inactive profile is permanently damaged. We audit audience quality, existing engagement, account health and insights first before deciding whether to optimise @one10cafe.khi or launch fresh based on evidence.',
  },
  targetSubdomain: 'oneten.rexmedia.ae',
  proposalTitle: 'Complete Brand Development, Digital Presence & Business Growth Proposal',
} as const;

export const CHAPTERS: ChapterNavItem[] = [
  { id: 'chapter-01', index: '01', navLabel: '01 Brief', title: 'The Digital Gap & Verified Brief' },
  { id: 'chapter-02', index: '02', navLabel: '02 Audit', title: 'Brand Audit & Case Experience' },
  { id: 'chapter-03', index: '03', navLabel: '03 Market', title: 'Karachi Market & Benchmarks' },
  { id: 'chapter-04', index: '04', navLabel: '04 System', title: 'Interactive Growth Ecosystem' },
  { id: 'chapter-05', index: '05', navLabel: '05 Search', title: 'Website, Search & DM Automation' },
  { id: 'chapter-06', index: '06', navLabel: '06 Launch', title: '5 Phase Launch & Content Engine' },
  { id: 'chapter-07', index: '07', navLabel: '07 Roadmap', title: '90 Day Plan & Measurement' },
  { id: 'chapter-08', index: '08', navLabel: '08 Terms', title: 'Commercial Scope & Retainer' },
];

export const CH01_PHILOSOPHY = [
  {
    index: '01',
    title: 'Destination Identity',
    summary: 'A cafe is not merely a counter for coffee and food. It is an atmosphere, a social ritual and a signature visual world guests remember and revisit.',
  },
  {
    index: '02',
    title: 'Pre Opening Curiosity',
    summary: 'Never wait until opening day to build visibility. Sequence intrigue, signature glimpses and soft launch proof across Karachi weeks ahead.',
  },
  {
    index: '03',
    title: 'Discovery to Table',
    summary: 'Connect Instagram storytelling, creator recommendations, Google Maps pins, website menus and instant DM enquiry capture into one clear loop.',
  },
  {
    index: '04',
    title: 'Evidence Over Vanity',
    summary: 'Prioritise genuine Karachi audience quality, real enquiries and repeat visits over inflated follower counts or unverified promises.',
  },
];

export const CH01_WAITING_VS_GAINS = {
  waitingCosts: [
    'Opening doors in Karachi to a cold room because local food audiences never saw anticipation beforehand',
    'Potential guests searching cafe options on Google Maps and landing on established rivals with full menus and photos',
    'Unanswered Instagram DMs on hours, directions and table enquiries leaking immediate local footfall',
    'Inconsistent visual posts failing to honour One 10 Cafe signature orange and white hospitality aesthetic',
  ],
  immediateGains: [
    'Cohesive orange and white brand language across Instagram, website, menu touchpoints and creator reels',
    'Five phase launch cadence turning pre launch curiosity into staggered creator social proof and grand launch turnout',
    'Always on website menu, Google Business Profile accuracy and instant DM enquiry routing with human handover',
    'Cinema grade Sony A7 and FX monthly shoots yielding 20 purposeful assets every month across 4 platforms',
  ],
};

export const CH02_AUDIT_STRENGTHS = [
  'Distinctive orange and white brand palette ready for immediate visual recognition across Karachi feeds',
  'Clean slate digital footprint allowing strategic architecture from day one without legacy brand confusion',
  'Early handle ownership (@one10cafe.khi) reserved since October 2026 in the target market',
  'Full hospitality concept positioned around experience, community and repeat social gathering',
];

export const CH02_AUDIT_LEAKS = [
  'Only 2 published posts (Nov 14 and Nov 16, 2026) and roughly 72 followers with over 30 days of silence',
  'Instagram bio phrasing ("special in house") and punctuation need editorial polish for clarity and credibility',
  'Zero standalone website, Google Business Profile, Maps pin optimisation or structured menu landing experience',
  'No automated DM enquiry capture for hours, location pins, offers or booking requests',
];

export const CH02_OBJECTIVES = [
  { index: '01', label: 'Memorable Brand Identity', detail: 'Cohesive orange and white design grammar across digital and physical collateral.' },
  { index: '02', label: 'Consistent Digital Presence', detail: '20 cinema grade monthly pieces across Instagram, Facebook, TikTok and YouTube.' },
  { index: '03', label: 'Karachi Customer Awareness', detail: 'Hyper local discovery engineered exclusively for Karachi dining audiences.' },
  { index: '04', label: 'Recognisable Visual Language', detail: 'Signature lighting, framing and menu presentation rules guests spot instantly.' },
  { index: '05', label: 'Customer Trust & Credibility', detail: 'Verified Google Maps presence, fast DM replies and authentic social proof.' },
  { index: '06', label: 'Local Community Engagement', detail: 'Creator tastings, staggered visits and conversational stories that spark shares.' },
  { index: '07', label: 'Repeat Visits & Loyalty', detail: 'Retargeting engaged guests, review loops and seasonal menu spotlights.' },
  { index: '08', label: 'Sustainable Acquisition', detail: 'Paid campaigns scaled progressively only after organic foundations are verified.' },
];

export const CH02_CASE_STUDIES: CaseStudyRef[] = [
  {
    brand: 'Kreemzy',
    sector: 'Dessert & Consumer Indulgence',
    focusAreas: ['Signature Product Close Ups', 'Vibrant Feed Direction', 'Promotional Reels', 'Local Impulse Reach'],
    strategicTakeaway:
      'Demonstrates how tactile food videography, texture driven lighting and punchy flavour storytelling trigger cravings and shareable local discovery across Karachi.',
    verifiedMetricStatus: 'Qualitative reference · Verified performance metrics slot reserved for client approved figures',
  },
  {
    brand: "Burger O'Clock",
    sector: 'High Volume Hospitality & QSR',
    focusAreas: ['Performance Campaigns', 'Launch & Offer Creatives', 'Local Audience Targeting', 'Multi Platform Consistency'],
    strategicTakeaway:
      'Proves how disciplined offer framing, crisp menu photography and location targeted paid media convert digital attention into consistent branch traffic and orders.',
    verifiedMetricStatus: 'Qualitative reference · Verified performance metrics slot reserved for client approved figures',
  },
  {
    brand: 'Delizia',
    sector: 'Bakery, Patisserie & Cafe Culture',
    focusAreas: ['Luxury Product Presentation', 'Lifestyle Ambience', 'Occasion & Seasonal Campaigns', 'Brand Trust'],
    strategicTakeaway:
      'Highlights how refined visual craft, consistent brand tone and celebration storytelling build enduring household recognition and repeat cafe patronage.',
    verifiedMetricStatus: 'Qualitative reference · Verified performance metrics slot reserved for client approved figures',
  },
];

export const CH03_COMPETITORS: BenchmarkCompetitor[] = [
  {
    index: '01',
    name: "Xander's",
    categoryType: 'Aspirational Benchmark',
    corridor: 'Karachi · Established All Day Dining & Cafe Standard',
    positioning:
      'Positions around polished everyday dining, reliable menu presentation and a recognisable urban lifestyle cadence built over years in Karachi.',
    whyTheyCaptureAttention:
      'Consistent visual identity, clean editorial food imagery and strong brand trust make them a default choice when guests want assured quality.',
    counterStrategy:
      'One 10 Cafe differentiates through tighter signature beverage storytelling, agile creator tastings and a fresh orange and white visual identity engineered for modern discovery.',
  },
  {
    index: '02',
    name: 'Aristo',
    categoryType: 'Aspirational Benchmark',
    corridor: 'Karachi · Upscale Hospitality & Ambience Benchmark',
    positioning:
      'Leads with curated interior atmosphere, elevated plating presentation and experiential dining appeal tailored to social gatherings.',
    whyTheyCaptureAttention:
      'Ambience driven photography and lifestyle framing turn every table visit into a desirable social occasion guests actively photograph.',
    counterStrategy:
      'Pair atmospheric storytelling with cinema grade Sony FX reels, structured pre launch intrigue and immediate Instagram DM enquiry routing.',
  },
  {
    index: '03',
    name: 'BLANQs (@blanqs.pk)',
    categoryType: 'Aspirational Benchmark',
    corridor: 'Karachi · Specialty Coffee & Contemporary Beverage Benchmark',
    instagramHandle: '@blanqs.pk',
    instagramUrl: 'https://www.instagram.com/blanqs.pk/',
    positioning:
      'An essential Karachi reference for specialty coffee craft, signature drinks, contemporary food presentation and sleek social media communication.',
    whyTheyCaptureAttention:
      'Focused aesthetic discipline, drink pour reels and modern visual restraint resonate strongly with specialty coffee enthusiasts.',
    counterStrategy:
      'Adopt high craft beverage cinematography without imitating BLANQs palette: anchor One 10 Cafe in unmistakable orange and white minimalism plus Google Search and website depth.',
  },
  {
    index: '04',
    name: 'Espresso',
    categoryType: 'Category Benchmark',
    corridor: 'Karachi · Established Multi Branch Coffeehouse Presence',
    positioning:
      'Commands habitual coffee and workspace traffic across Karachi through long standing familiarity and accessible all day menu awareness.',
    whyTheyCaptureAttention:
      'Deep top of mind recall and strong Google Maps search presence capture spontaneous nearby coffee searches.',
    counterStrategy:
      'Close the search gap early with complete Google Business Profile metadata, structured website SEO, GEO, AIO and location targeted launch campaigns.',
  },
  {
    index: '05',
    name: 'Mocca',
    categoryType: 'Category Benchmark',
    corridor: 'Karachi · Specialty Coffee & Social Lounge Experience',
    positioning:
      'Blends specialty espresso culture with comfortable social seating and recognisable coffeehouse heritage across Karachi.',
    whyTheyCaptureAttention:
      'Clear product positioning around specialty brews and welcoming third place culture sustains loyal repeat visits.',
    counterStrategy:
      'Build One 10 Cafe loyalty from opening week via staggered micro creator storytelling, interactive polls and automated review generation loops.',
  },
];

export const GROWTH_STATIONS: GrowthStation[] = [
  {
    id: 'content-production',
    index: '01',
    title: 'Cinema Content Production',
    shortLabel: '01 Content',
    cluster: 'brand',
    clusterLabel: 'Brand & Content',
    angleDeg: -90,
    baseRadius: 155,
    problemSolved: 'Replaces sporadic phone snapshots and month long feed silence with unmistakable hospitality craft.',
    monthlyExecution: '12 Reels + 8 Static Posts monthly shot on Sony A7 & FX Cinema Line with pre, on location and post production.',
    commercialOutcome: 'Stops feed scrolling across Karachi and establishes immediate craveable credibility before guests step inside.',
  },
  {
    id: 'brand-identity',
    index: '02',
    title: 'Brand Identity & Design',
    shortLabel: '02 Identity',
    cluster: 'brand',
    clusterLabel: 'Brand & Content',
    angleDeg: -45,
    baseRadius: 155,
    problemSolved: 'Eliminates fragmented visual presentation by uniting orange and white hospitality touchpoints under one system.',
    monthlyExecution: 'Logo refinement, brand guidelines, typography, social templates, menu layouts, packaging and campaign creatives.',
    commercialOutcome: 'Every cup, menu, story and ad looks unmistakably One 10 Cafe, compounding recall on every impression.',
  },
  {
    id: 'social-management',
    index: '03',
    title: 'Multi Platform Publishing',
    shortLabel: '03 Social',
    cluster: 'brand',
    clusterLabel: 'Brand & Content',
    angleDeg: 0,
    baseRadius: 155,
    problemSolved: 'Prevents dead profiles and lazy cross posting by tailoring edits natively to each social ecosystem.',
    monthlyExecution: 'Structured calendar, copywriting, hashtag research, Stories and community monitoring across Instagram, Facebook, TikTok & YouTube.',
    commercialOutcome: 'Extracts maximum organic reach from every monthly shoot and builds steady momentum across Karachi.',
  },
  {
    id: 'influencer-activation',
    index: '04',
    title: 'Creator & Staggered Activation',
    shortLabel: '04 Creators',
    cluster: 'traffic',
    clusterLabel: 'Traffic & Search',
    angleDeg: 45,
    baseRadius: 155,
    problemSolved: 'Avoids single day influencer spikes that vanish overnight by engineering sustained multi week Karachi word of mouth.',
    monthlyExecution: 'Curated Karachi food and lifestyle micro creator outreach, staggered 7 to 14 day visit scheduling and UGC reposting.',
    commercialOutcome: 'Surrounds target neighbourhoods with authentic third party social proof across launch and seasonal drops.',
  },
  {
    id: 'search-maps',
    index: '05',
    title: 'SEO, GEO, AIO & Google Maps',
    shortLabel: '05 Search',
    cluster: 'traffic',
    clusterLabel: 'Traffic & Search',
    angleDeg: 90,
    baseRadius: 155,
    problemSolved: 'Fixes total invisibility when Karachi diners search nearby specialty coffee or answer AI discovery prompts.',
    monthlyExecution: 'Google Business Profile setup, Maps pin accuracy, review workflow, local keyword structure and AI readable brand data.',
    commercialOutcome: 'Captures high intent local discovery from guests actively deciding where to sit down today.',
  },
  {
    id: 'paid-performance',
    index: '06',
    title: 'Performance Paid Media',
    shortLabel: '06 Paid Ads',
    cluster: 'traffic',
    clusterLabel: 'Traffic & Search',
    angleDeg: 135,
    baseRadius: 155,
    problemSolved: 'Moves beyond vanity likes to target nearby Karachi diners and retarget engaged video viewers.',
    monthlyExecution: 'Meta (Instagram & Facebook), TikTok and Google campaigns structured around Awareness to Visit and scaled from Month 2.',
    commercialOutcome: 'Turns verified high performing reels and signature menu winners into predictable enquiry and profile traffic.',
  },
  {
    id: 'web-infrastructure',
    index: '07',
    title: 'Website & Menu Hub',
    shortLabel: '07 Website',
    cluster: 'conversion',
    clusterLabel: 'Conversion & Retention',
    angleDeg: 180,
    baseRadius: 155,
    problemSolved: 'Solves the lack of a central digital home where guests browse menus, hours, gallery and directions effortlessly.',
    monthlyExecution: 'Onboarding custom responsive website build with menu, gallery, Maps embed, WhatsApp enquiry routing and ongoing maintenance.',
    commercialOutcome: 'Converts social and search clicks into informed, confident guests ready to visit or enquire.',
  },
  {
    id: 'dm-automation',
    index: '08',
    title: 'DM Automation & Strategy',
    shortLabel: '08 DM Flow',
    cluster: 'conversion',
    clusterLabel: 'Conversion & Retention',
    angleDeg: -135,
    baseRadius: 155,
    problemSolved: 'Stops slow manual replies from losing hungry diners asking for menus, hours, directions or table bookings.',
    monthlyExecution: 'Structured Instagram DM flows with instant menu, Maps pin, hours, FAQs, booking intake and clean human handover.',
    commercialOutcome: 'Delivers fast hospitality online while routing real reservation requests safely to the cafe floor team.',
  },
];

export const CH04_ECOSYSTEM_CHAIN = [
  '01. Brand Identity',
  '02. Professional Content',
  '03. Social Media Visibility',
  '04. Pre Launch Awareness',
  '05. Influencer & Community Engagement',
  '06. Performance Marketing',
  '07. Customer Enquiries',
  '08. Cafe Visits',
  '09. Customer Experience & Reviews',
  '10. Repeat Visits & Brand Loyalty',
];

export const CH05_WEBSITE_FEATURES = [
  'Custom mobile responsive homepage built around One 10 Cafe visual identity',
  'About One 10 Cafe hospitality story and brand positioning',
  'Structured food and specialty beverage menu section for fast mobile browsing',
  'Curated food, beverage and ambience photography gallery',
  'Karachi location details, opening hours and embedded Google Maps pin',
  'Direct WhatsApp and enquiry routing plus social media integration',
  'Technical SEO, schema clarity, GEO and AIO foundational markup',
  'Ongoing monthly maintenance included (initial build delivered at onboarding)',
];

export const CH05_DM_FLOWS = [
  { trigger: 'Welcome Greeting', action: 'Instant branded welcome with quick reply buttons for Menu, Location and Reservations' },
  { trigger: 'Menu & Specials', action: 'Delivers structured beverage and food highlights plus direct website menu link' },
  { trigger: 'Location & Hours', action: 'Sends verified Karachi Google Maps pin, landmark directions and daily opening hours' },
  { trigger: 'Booking Intake', action: 'Collects party size, preferred time and phone, then routes to staff without false confirmation' },
  { trigger: 'Human Handover', action: 'Flags custom group, event or allergy enquiries directly to the cafe team for personal follow up' },
];

export const CH05_SEARCH_PILLARS = [
  {
    code: 'SEO',
    title: 'Search Engine Optimisation',
    plainMeaning:
      'Improves One 10 Cafe visibility when guests in Karachi search Google for specialty coffee, signature drinks and dining destinations.',
    activities: ['Local Karachi keyword research', 'Clean website URL and heading hierarchy', 'Metadata and image alt structuring'],
  },
  {
    code: 'GEO',
    title: 'Generative Engine Optimisation',
    plainMeaning:
      'Strengthens brand presence and citation readiness across AI powered search summaries and conversational local recommendations.',
    activities: ['Consistent NAP (Name, Address, Phone) signals', 'Structured specialty menu descriptions', 'Authoritative local brand context'],
  },
  {
    code: 'AIO',
    title: 'AI Optimisation',
    plainMeaning:
      'Organises core cafe facts, opening hours, signature offerings and location cues so AI assistants read and surface accurate information.',
    activities: ['Structured FAQ and venue clarity', 'Machine readable schema foundations', 'Cross platform bio and Maps alignment'],
  },
];

export const CH06_LAUNCH_PHASES: LaunchPhase[] = [
  {
    phase: 'Phase 01',
    title: 'Pre Launch Hype Campaign',
    windowLabel: 'Weeks 1 to 3 · Before Opening',
    objective: 'Build curiosity, brand recognition and local anticipation across Karachi before doors open.',
    actions: [
      'Mysterious visual teasers and "Something is coming to Karachi" countdown stories',
      'Behind the scenes setup, interior textures and signature cup close ups',
      'Menu sneak peeks, staff craft moments and interactive Instagram polls',
    ],
  },
  {
    phase: 'Phase 02',
    title: 'Exclusive Soft Launch',
    windowLabel: 'Controlled Preview Window',
    objective: 'Test hospitality flow with curated guests while capturing authentic first reactions and social proof.',
    actions: [
      'Invite selected Karachi food enthusiasts, lifestyle creators and community tastemakers',
      'Produce professional reaction reels and collect genuine operational feedback',
      'Build initial user generated content library ahead of public opening',
    ],
  },
  {
    phase: 'Phase 03',
    title: 'Staggered Influencer Activation',
    windowLabel: '7 to 14 Days · Continuous Wave',
    objective: 'Never invite every creator on one day. Sustain repeated Karachi visibility across two full weeks.',
    actions: [
      'Shortlist micro creators based on Karachi audience fit, engagement quality and visual craft',
      'Schedule individual visits staggered across 7 to 14 days with coordinated posting dates',
      'Repost approved creator stories and reels to multiply social trust continuously',
    ],
  },
  {
    phase: 'Phase 04',
    title: 'Official Grand Launch',
    windowLabel: 'Public Opening Push',
    objective: 'Convert pre built Karachi awareness into real table visits, menu explorations and DM enquiries.',
    actions: [
      'Publish flagship grand opening cinema reels and coordinated launch offers',
      'Activate location targeted Meta and TikTok campaigns around Karachi dining zones',
      'Synchronise Google Business Profile updates and amplify guest story shares',
    ],
  },
  {
    phase: 'Phase 05',
    title: 'Post Launch Growth Loop',
    windowLabel: 'Ongoing · Adaptable to Relaunch',
    objective: 'Compound momentum into repeat patronage, reviews and seasonal signature drops.',
    actions: [
      'Retarget audiences who watched launch reels or engaged with Instagram and website',
      'Run customer review drives, seasonal menus and ongoing micro creator visits',
      'If already operational, adapt phases smoothly into a high impact brand relaunch',
    ],
  },
];

export const CH06_PRODUCTION_SPEC = {
  monthlyReels: 12,
  monthlyStatic: 8,
  monthlyTotal: 20,
  equipment: [
    'Sony A7 Series Mirrorless Cameras',
    'Sony FX Cinema Line Cameras',
    'Fast Prime & Macro Culinary Lenses',
    'Studio Key, Fill & Rim Lighting',
    'Motorised Gimbal Stabilisation',
    'Dedicated Field Audio Capture',
  ],
  workflow: [
    {
      stage: '01. Pre Production',
      steps: ['Creative direction & concepting', 'Reel hooks & shot list scripting', 'Monthly content calendar lock'],
    },
    {
      stage: '02. On Location Shoot',
      steps: ['Cinema videography & food styling', 'Controlled lighting & framing', 'Ambience, team & signature pour capture'],
    },
    {
      stage: '03. Post Production',
      steps: ['Editorial pacing & colour grading', 'Sound design & clean motion titles', 'Platform specific ratios & captions'],
    },
  ],
  platforms: [
    { name: 'Instagram', role: 'Flagship visual portfolio, Reels discovery, Stories & DM enquiry funnel' },
    { name: 'TikTok', role: 'High velocity short form drink pours, trends & local Karachi reach' },
    { name: 'Facebook', role: 'Community sharing, local event reach & Meta Ads retargeting depth' },
    { name: 'YouTube', role: 'YouTube Shorts distribution & evergreen brand search footprint' },
  ],
  funnelStages: [
    { stage: '01. Awareness', metricFocus: 'Karachi Reach, Video Views & Creator Exposure' },
    { stage: '02. Interest & Engagement', metricFocus: 'Profile Visits, Saves, Shares & Website Clicks' },
    { stage: '03. Enquiry', metricFocus: 'DM Menu Requests, WhatsApp Chats & Maps Direction Taps' },
    { stage: '04. Visit & Repeat', metricFocus: 'Table Traffic, Google Reviews & Retargeted Return Visits' },
  ],
};

export const CH07_ROADMAP_90_DAY: RoadmapQuarter[] = [
  {
    phase: 'Month 01',
    title: 'Foundation, Brand & Pre Launch',
    window: 'Days 01 to 30 · Organic Setup',
    objective: 'Establish the digital foundation, audit @one10cafe.khi, build core assets and ignite pre launch intrigue.',
    milestones: [
      'Complete Instagram account health audit, bio rewrite and visual guidelines',
      'Shoot and publish Month 1 slate: 12 Cinema Reels & 8 Static Posts',
      'Build custom One 10 Cafe website, Google Business Profile and DM automation',
      'Start SEO, GEO and AIO foundations plus pre launch teaser stories',
      'Curate soft launch guest list and execute preview when operationally ready',
    ],
  },
  {
    phase: 'Month 02',
    title: 'Official Launch & Acquisition',
    window: 'Days 31 to 60 · Public Rollout',
    objective: 'Convert pre built Karachi awareness into enquiries, Maps direction taps and initial table visits.',
    milestones: [
      'Publish Month 2 slate (12 Reels & 8 Static Posts) around signature menu highlights',
      'Execute 7 to 14 day staggered Karachi micro creator activation wave',
      'Launch official Grand Opening campaign and activate location targeted Paid Ads',
      'Monitor DM enquiry routing, Maps visibility and cost per result closely',
    ],
  },
  {
    phase: 'Month 03',
    title: 'Optimisation, Scaling & Retention',
    window: 'Days 61 to 90 · Compounding Loop',
    objective: 'Scale winning ad creatives, build Google review momentum and establish repeat visit habits.',
    milestones: [
      'Continue monthly 20 piece production refined by real audience watch data',
      'Retarget engaged video viewers and website visitors with signature promos',
      'Roll out customer review campaigns and seasonal menu storytelling',
      'Evaluate 90 day performance to set the Month 4 to 12 growth roadmap',
    ],
  },
];

export const CH07_LONG_TERM_PHASES = [
  { window: 'Months 04 to 06', focus: 'Seasonal Menu Drops, Loyalty Retargeting & Neighbourhood Saturation' },
  { window: 'Months 07 to 09', focus: 'Occasion Campaigns, Corporate & Group Hospitality Storytelling' },
  { window: 'Months 10 to 12', focus: 'Flagship Brand Authority, Repeat Community Rituals & Scaled Performance' },
];

export const CH07_ACCOUNTABILITY_PILLARS = [
  {
    title: 'Pillar 01 · Audience Relevance Over Vanity',
    body: 'Initial aspirational milestone targets 7,000 to 8,000 relevant Karachi followers, with a 12 month planning ambition up to 20,000 followers. Quality local diners always outrank inflated numbers.',
  },
  {
    title: 'Pillar 02 · Measurable Commercial Signals',
    body: 'Track Reach, Impressions, Video Views, Engagement, CTR, Cost Per Result, DM Enquiries, Website Visits, Google Business Profile Insights and Customer Review velocity.',
  },
  {
    title: 'Pillar 03 · Monthly Strategy Recalibration',
    body: 'Every monthly report pairs real metrics with creative observations, campaign refinements and next month action steps so effort compounds instead of repeating blindly.',
  },
];

export const CH07_DISCLAIMER =
  'Planning Ambition & Transparency Notice: Aspirational follower benchmarks (7,000 to 8,000 initial milestone; up to 20,000 within 12 months) are strategic planning targets, not contractual guarantees. Rex Media does not guarantee specific Google Search rankings, Google Maps positions, AI recommendations or footfall volumes, and never claims every online impression equals a walk in visit. Performance is evaluated transparently through campaign analytics and cafe team feedback.';

export const CH08_PRICING = {
  currency: 'PKR',
  monthlyFeeFormatted: 'PKR 375,000',
  monthlyFeeNumeric: 375000,
  billingModelLabel: 'Monthly Retainer Engagement',
  initialCadenceNote: 'All 8 core disciplines bundled monthly',
  paymentTerms: 'Payable monthly in advance',
  adBudgetMinFormatted: 'PKR 70,000',
  adBudgetMaxFormatted: 'PKR 150,000',
  adBudgetSuggestedStart: 'PKR 70,000 to PKR 80,000',
  adBudgetRangeText: 'PKR 70,000 to PKR 150,000 per month (funded directly by client from Month 2)',
};

export const CH08_DELIVERABLES: ServiceDeliverable[] = [
  {
    index: '01',
    title: 'Professional Video Production & Photography',
    monthlyAllocation: 'PKR 115,000',
    allocationNumeric: 115000,
    summary: '12 professionally produced Reels + 8 Static Posts monthly (20 planned pieces) captured on Sony A7 & FX Cinema Line.',
    details: ['Pre production concepting & shot lists', 'On location monthly production shoot', 'Colour grading, sound design & platform exports'],
  },
  {
    index: '02',
    title: 'Website Development & Digital Infrastructure',
    monthlyAllocation: 'PKR 65,000',
    allocationNumeric: 65000,
    summary: 'Complete responsive onboarding website build (homepage, menu, gallery, Maps, WhatsApp) plus ongoing monthly maintenance.',
    details: ['Delivered once at onboarding (not a monthly rebuild)', 'Mobile responsive menu & visual showcase', 'Technical health, security & menu updates'],
  },
  {
    index: '03',
    title: 'Social Media Management & Publishing',
    monthlyAllocation: 'PKR 45,000',
    allocationNumeric: 45000,
    summary: 'Platform specific management, scheduling, copywriting and community monitoring across Instagram, Facebook, TikTok & YouTube.',
    details: ['Monthly editorial calendar & Stories planning', 'Tailored captions, hooks & hashtag architecture', 'Basic comment & message monitoring'],
  },
  {
    index: '04',
    title: 'Performance Marketing Management',
    monthlyAllocation: 'PKR 40,000',
    allocationNumeric: 40000,
    summary: 'Full funnel paid media strategy, audience setup, creative testing and optimisation across Meta Ads, TikTok & Google Ads.',
    details: ['Karachi geo targeted customer acquisition', 'Engaged viewer & website retargeting', 'Starts Month 2 once organic assets are ready'],
  },
  {
    index: '05',
    title: 'SEO, GEO, AIO & Google Maps',
    monthlyAllocation: 'PKR 35,000',
    allocationNumeric: 35000,
    summary: 'Local Karachi search optimisation, Google Business Profile management, review guidance and AI discovery clarity.',
    details: ['Google Business Profile & Maps pin accuracy', 'Local search keywords & structured metadata', 'GEO & AIO business clarity across answer engines'],
  },
  {
    index: '06',
    title: 'Branding & Graphic Design Consultancy',
    monthlyAllocation: 'PKR 35,000',
    allocationNumeric: 35000,
    summary: 'Cohesive orange and white brand identity guidelines, social templates, menu design, brochures, packaging concepts & campaign art.',
    details: ['Logo refinement & brand visual system', 'Print & digital collateral within agreed scope', 'Reasonable revision rounds per deliverable'],
  },
  {
    index: '07',
    title: 'Influencer Marketing Coordination',
    monthlyAllocation: 'PKR 25,000',
    allocationNumeric: 25000,
    summary: 'Karachi food and lifestyle micro creator research, shortlisting, outreach, staggered 7 to 14 day visit scheduling & repost strategy.',
    details: ['Vetted on local audience fit & engagement', 'Coordinated soft launch & launch wave calendar', 'UGC amplification & performance tracking'],
  },
  {
    index: '08',
    title: 'Strategy, Planning, DM Flow & Reporting',
    monthlyAllocation: 'PKR 15,000',
    allocationNumeric: 15000,
    summary: 'Launch sequencing, Instagram DM enquiry automation architecture (with human handover) and monthly analytics review.',
    details: ['5 phase launch orchestration & monthly pivots', 'Menu, hours & booking intake routing (no false confirmations)', 'Executive monthly report & next month plan'],
  },
];

export const CH08_SEPARATE_EXPENSES = [
  'Paid advertising spend (proposed PKR 70,000 to PKR 150,000 monthly paid directly to ad platforms)',
  'Domain registration, website hosting, premium plugins & paid third party DM automation subscriptions',
  'Major influencer or celebrity fees, paid talent, event production and venue setup expenses',
  'Complimentary meals or hospitality costs during soft launch and creator visits',
  'Additional out of scope shoots, print production or applicable government taxes (all pre approved before incurring)',
];

export const CH08_CLIENT_RESPONSIBILITIES = [
  'Provide timely access to @one10cafe.khi, Meta Business Suite, domain registrar and brand feedback',
  'Confirm branch readiness, menu pricing updates, launch dates and complimentary tasting logistics',
  'Assign cafe floor staff to confirm table availability when DM booking enquiries are handed over',
  'Fund approved paid ad budgets and external third party tools directly upon mutual sign off',
];

export const CH08_CLOSING_STATEMENT =
  'We do not want One 10 Cafe to simply open its doors. We want people to already know about it, recognise it, talk about it and have a reason to visit.';
