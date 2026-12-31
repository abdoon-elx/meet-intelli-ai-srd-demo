// The numbers behind the presentation: the market, the demand and the possible profit.
//
// Three kinds of number, kept apart on every slide:
//   source    published by someone else. The slide shows a numbered link, and the last slide lists them all.
//   pitch     from our own pitch of 23/12/2026: prices, customer targets, hours, running costs, margin.
//   estimate  our own assumption. Shown with a dashed "Our estimate" tag and listed on the last slide.
//
// Everything was read on 30 December 2026. Change a number here and rebuild; the charts, the
// calculators and the list of sources follow.

export const readOn = '30 December 2026';

// ---------------------------------------------------------------- Sources
// Listed in this order on the last slide. `links` are [label, address].
export const sources = {
  grandview: { who: 'Grand View Research', what: 'AI Meeting Assistant Market report', when: 'June 2026', links: [['Report page', 'https://www.grandviewresearch.com/industry-analysis/ai-meeting-assistant-market-report']] },
  tbrc: { who: 'The Business Research Company', what: 'AI-Powered Meeting Assistants market report', when: 'February 2026', links: [['Report page', 'https://www.researchandmarkets.com/reports/6226248/ai-powered-meeting-assistants-market-report']] },
  factmr: { who: 'Fact.MR', what: 'AI Meeting Assistants Market', when: 'December 2026', links: [['Report page', 'https://www.factmr.com/report/ai-meeting-assistants-market']] },
  precedence: { who: 'Precedence Research', what: 'AI in Meeting Assistants Market', when: 'September 2026', links: [['Report page', 'https://www.precedenceresearch.com/ai-in-meeting-assistants-market']] },
  otter: { who: 'TechCrunch', what: 'Otter.ai: 40 million users to date, over $100M yearly recurring revenue in 2025', when: '20 October 2026', links: [['Article', 'https://techcrunch.com/2026/10/20/otter.ai-raises-320-million-from-general-catalysts-growth-fund-for-its-meeting-tool/']] },
  fireflies: { who: 'Fireflies.ai', what: 'Company releases: valued at over $1 billion (June 2025), 20 million people served (July 2026)', when: '2025 and 2026', links: [['Announcement', 'https://fireflies.ai/blog/fireflies-1-billion-valuation/']] },
  granola: { who: 'Granola', what: 'Series C: $125M raised at a $1.5 billion valuation', when: '25 March 2026', links: [['Announcement', 'https://www.granola.ai/blog/series-c']] },
  readai: { who: 'TechCrunch and Reuters', what: 'Read AI: over 5 million monthly users (February 2026), valued at $450M (October 2024)', when: '2024 and 2026', links: [['Article', 'https://techcrunch.com/2026/02/26/read-ai-launches-an-email-based-digital-twin-to-help-you-with-schedules-and-answers/']] },
  tldv: { who: 'tl;dv', what: 'Company website: “3M+ users”', when: `read ${readOn}`, links: [['Page', 'https://tldv.io/features/languages/']] },
  ramp: { who: 'Ramp', what: 'AI Meeting Notetakers: share of businesses buying software through Ramp that pay for one (9.9% to 10.6%)', when: 'October to December 2026', links: [['Category page', 'https://ramp.com/vendors/categories/ai-meeting-notetakers']] },
  metrigy: { who: 'Metrigy, reported by TechTarget', what: 'AI for Business Success 2025-26: about 1,100 companies asked', when: 'February 2026', links: [['Article', 'https://www.techtarget.com/searchunifiedcommunications/tip/AI-meeting-assistants-to-consider']] },
  atlassian: { who: 'Atlassian', what: 'Workplace Woes: Meetings. 5,000 knowledge workers on four continents', when: '2024', links: [['Report', 'https://www.atlassian.com/blog/workplace-woes-meetings']] },
  microsoft: { who: 'Microsoft', what: 'Work Trend Index: 31,000 workers in 31 markets', when: '2023', links: [['Report', 'https://www.microsoft.com/en-us/worklab/work-trend-index/will-ai-fix-work']] },
  pmi: { who: 'Project Management Institute', what: 'Pulse of the Profession: about 5,700 respondents', when: '2018', links: [['Summary', 'https://www.pmi.org/learning/library/scope-creep-rising-11308']] },
  ignition: { who: 'Ignition', what: 'Agency Pricing and Cash Flow Report: 273 managers and executives of US agencies', when: '2025', links: [['Report', 'https://www.ignitionapp.com/news/2025-agency-pricing-cashflow-report']] },
  census: { who: 'US Census Bureau', what: 'Statistics of US Businesses, data for 2023: firms with 10 to 199 people in computer systems design (17,149) and in advertising and public relations (4,919)', when: 'December 2026', links: [['Data', 'https://www.census.gov/programs-surveys/susb.html']] },
  ons: { who: 'UK Office for National Statistics', what: 'UK business: activity, size and location. Firms with 10 to 249 people in computer programming and consultancy (9,360) and in advertising and market research (2,300)', when: '2026', links: [['Data', 'https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/datasets/ukbusinessactivitysizeandlocation']] },
  basis: { who: 'BASIS, reported by Germany Trade and Invest', what: 'About 4,500 registered software and IT-service firms in Bangladesh', when: 'July 2026', links: [['Article', 'https://www.gtai.de/de/trade/bangladesch/branchen/beschaffung-it-1766026']] },
  ethnologue: { who: 'Ethnologue 2026, as listed by Wikipedia', what: 'Bengali: 274 million speakers, the 7th most spoken language', when: '2026', links: [['List', 'https://en.wikipedia.org/wiki/List_of_languages_by_total_number_of_speakers']] },
  ukgov: { who: 'UK Government', what: 'Trials of an AI assistant at work: 26 minutes saved a day (Government Digital Service, 2025) and 19 minutes (Department for Work and Pensions, 2026)', when: '2025 and 2026', links: [['Findings', 'https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report/microsoft-365-copilot-experiment-cross-government-findings-report-html']] },
  products: { who: 'The six products', what: 'Their own pricing, feature and help pages', when: `read ${readOn}`, links: [['Otter.ai', 'https://otter.ai/pricing'], ['Fireflies.ai', 'https://fireflies.ai/pricing'], ['Read AI', 'https://www.read.ai/plans-pricing'], ['Granola', 'https://www.granola.ai/pricing'], ['Convay', 'https://convay.com/pricing/'], ['Meetense', 'https://meetense.com/']] },
  listprice: { who: 'Recall.ai and ElevenLabs', what: 'List prices: a meeting bot at $0.50 per recorded hour, speech-to-text at $0.20 per hour', when: `read ${readOn}`, links: [['Recall.ai', 'https://www.recall.ai/pricing'], ['ElevenLabs', 'https://elevenlabs.io/pricing/api']] },
  pitch: { who: 'MeetIntelli AI pitch', what: 'Our own document: prices, customer targets, hours, running costs and margin', when: '23/12/2026', links: [] },
};

// ---------------------------------------------------------------- Market: four published forecasts
// Each firm publishes a value for 2025 and 2026, a value for its last forecast year, and a yearly growth rate.
// The chart stops at 2030, the last year that all four cover. Values between published years are
// calculated from the firm's own start and end values.
export const market = {
  firms: [
    { id: 'grandview', name: 'Grand View Research', y2025: 3.5, y2026: 4.3, end: [2033, 21.5], growth: 25.8 },
    { id: 'tbrc', name: 'Business Research Company', y2025: 3.14, y2026: 3.91, end: [2030, 9.33], growth: 24.3 },
    { id: 'factmr', name: 'Fact.MR', y2025: 2.79, y2026: 3.4, end: [2036, 24.84], growth: 22.0 },
    { id: 'precedence', name: 'Precedence Research', y2025: 1.2, y2026: 1.42, end: [2035, 6.28], growth: 18.0 },
  ],
  from: 2025,
  to: 2030,
};
/** Value in billions of US dollars for one firm and one year. */
export const marketValue = (firm, year) => {
  if (year === 2025) return firm.y2025;
  const [endYear, endValue] = firm.end;
  return firm.y2026 * Math.pow(endValue / firm.y2026, (year - 2026) / (endYear - 2026));
};

// ---------------------------------------------------------------- Proof that businesses pay
export const traction = {
  users: [
    { name: 'Otter.ai', value: 40, label: '40 million', note: 'People who have used it so far. October 2026.', src: 'otter' },
    { name: 'Fireflies.ai', value: 20, label: '20 million', note: 'People served, in over 1 million organisations. July 2026.', src: 'fireflies' },
    { name: 'Read AI', value: 5, label: '5 million', note: 'People using it each month. February 2026.', src: 'readai' },
    { name: 'tl;dv', value: 3, label: '3 million', note: 'Users, as stated on its website.', src: 'tldv' },
  ],
  value: [
    { name: 'Granola', value: 1.5, label: '$1.5 bn', note: 'Valuation in its funding round of March 2026.', src: 'granola' },
    { name: 'Fireflies.ai', value: 1.0, label: '$1 bn', note: 'Valued at over $1 billion in June 2025.', src: 'fireflies' },
    { name: 'Read AI', value: 0.45, label: '$0.45 bn', note: 'Valuation in its funding round of October 2024.', src: 'readai' },
  ],
  facts: [
    { value: '$100M', text: 'a year: what customers pay Otter.ai alone, since 2025', src: 'otter' },
    { value: '1 in 10', text: 'businesses that buy software through Ramp pay for an AI notetaker', src: 'ramp' },
    { value: '40%', text: 'of companies already use an AI meeting assistant. Another 42% plan to within a year', src: 'metrigy' },
    { value: '$8 to $30', text: 'per user each month: the list prices of the paid plans', src: 'products' },
  ],
};

// ---------------------------------------------------------------- The gap: what the products on sale do and do not do
// y = yes, p = partly, n = not found. Read from each product's public pages; "not found" is not proof.
export const gap = {
  products: [
    { id: 'otter', name: 'Otter.ai', from: 'USA' },
    { id: 'fireflies', name: 'Fireflies.ai', from: 'USA' },
    { id: 'readai', name: 'Read AI', from: 'USA' },
    { id: 'granola', name: 'Granola', from: 'UK' },
    { id: 'convay', name: 'Convay', from: 'Bangladesh' },
    { id: 'meetense', name: 'Meetense', from: 'Bangladesh' },
  ],
  rows: [
    { need: 'Notes, summary and action items', feats: ['F-03', 'F-05'],
      cells: ['y', 'y', 'y', 'y', 'y', 'y'],
      notes: ['', '', '', '', '', 'Writes the minutes when you ask. Still in early access.'] },
    { need: 'Bangla and English in one meeting', feats: ['F-02'],
      cells: ['n', 'p', 'n', 'n', 'y', 'y'],
      notes: ['Bengali is not in its list of languages.', 'Bengali is listed. Its mixed-language mode is in beta, on the Business plan and above.', 'Bengali is not in its list of languages.', 'Bengali is not in its list of languages.', 'Bangla is supported, and it switches language during the conversation.', 'Handles people who switch language in the middle of a sentence.'] },
    { need: 'Tickets in Jira, Trello or similar tools', feats: ['F-06'],
      cells: ['y', 'y', 'p', 'p', 'n', 'n'],
      notes: ['Turns action items into Jira issues.', 'Creates tasks in Jira, Trello and Asana by itself.', 'Has a Jira app that receives action items.', 'Only through Zapier.', 'Tasks stay inside Convay.', 'Tasks stay inside Meetense.'] },
    { need: 'The client confirms the decisions in one click', feats: ['F-09'], only: true,
      cells: ['n', 'n', 'n', 'n', 'n', 'n'],
      notes: ['', '', '', '', '', 'Guests can get the minutes by email, but cannot confirm them.'] },
    { need: 'Flags a decision that has changed', feats: ['F-11'],
      cells: ['n', 'n', 'n', 'n', 'n', 'p'],
      notes: ['', '', '', '', '', 'Compares new minutes with earlier decisions, for you to review.'] },
    { need: 'Checks each request against the contract', feats: ['F-10'], only: true,
      cells: ['n', 'n', 'n', 'n', 'n', 'n'],
      notes: ['', '', '', '', '', ''] },
    { need: 'Spots new work that a client only mentions', feats: ['F-14'], only: true,
      cells: ['n', 'n', 'n', 'n', 'n', 'n'],
      notes: ['', '', '', '', '', ''] },
    { need: 'Proposal with hours and price after a sales call', feats: ['F-13'],
      cells: ['p', 'p', 'n', 'n', 'n', 'n'],
      notes: ['Its chat can draft a proposal, without hours or prices.', 'Has a proposal generator, without hours or prices.', '', '', '', ''] },
  ],
  // What the three marks mean, in words, for the tooltip and for screen readers.
  words: { y: 'Yes', p: 'Partly', n: 'Not found' },
};

// ---------------------------------------------------------------- The need: what surveys say
export const need = {
  stats: [
    { pct: 54, text: 'of workers often leave a meeting without clear next steps or owners', who: 'Atlassian, 2024', base: '5,000 knowledge workers', src: 'atlassian', fix: 'Every task gets an owner, a deadline and a ticket.' },
    { pct: 56, text: 'of workers find it hard to sum up what happened in a meeting', who: 'Microsoft, 2023', base: '31,000 workers', src: 'microsoft', fix: 'The AI writes the summary. A person approves it.' },
    { pct: 52, text: 'of projects grow beyond what was agreed', who: 'PMI, 2018', base: 'about 5,700 respondents', src: 'pmi', fix: 'Each request is checked against the contract.' },
    { pct: 78, text: 'of agencies rarely or only sometimes charge for extra work', who: 'Ignition, 2025', base: '273 US agencies', src: 'ignition', fix: 'Extra work becomes a quote.' },
  ],
  // What agencies say they lose each month in work they do not bill (Ignition, 2025).
  lost: [
    { share: 57, label: '$1,000 to $5,000 a month' },
    { share: 30, label: 'More than $5,000 a month' },
    { share: 13, label: 'Less, or no answer' },
  ],
};

// ---------------------------------------------------------------- Buyers: how many firms of the right size exist
export const buyers = {
  markets: [
    { name: 'United States', value: 22070, label: '22,070', note: 'Firms with 10 to 199 people: 17,149 in computer systems design and 4,919 in advertising and public relations. Data for 2023.', src: 'census' },
    { name: 'United Kingdom', value: 11660, label: '11,660', note: 'Firms with 10 to 249 people: 9,360 in computer programming and consultancy and 2,300 in advertising and market research. 2026.', src: 'ons' },
    { name: 'Bangladesh', value: 4500, label: '4,500', note: 'All registered software and IT-service firms, of any size. 2025.', src: 'basis' },
  ],
  // From the pitch.
  target: 105,
  firstTen: [
    'Our own pilot as the case study, and the partner agencies we already work with',
    'A free audit of 5 past calls: decisions nobody confirmed, extra work nobody billed',
    'Outsourcing communities in Bangladesh and India',
    '“Sent with MeetIntelli” on every confirmation email',
  ],
  bengali: { speakers: '274 million', rank: '7th', src: 'ethnologue' },
};

// ---------------------------------------------------------------- The offer: three sentences from the prototype's sample call
export const offer = [
  { quote: 'Approved. Please go ahead with implementation.', who: 'Tom', time: '00:18:35',
    steps: ['Kept as a decision, with the exact words', 'Tom confirms it in one click', 'A ticket is created in the CRO Dashboard'],
    result: 'Nobody can later say “I never said that.”', screen: 'decision-detail', feats: ['F-04', 'F-09', 'F-06', 'F-15'] },
  { quote: 'Could you also add Klarna as a payment option at checkout?', who: 'Sarah Bennett', time: '00:21:05',
    steps: ['Checked against the contract: not in it', 'Our team is alerted during the call', 'A quote goes to the client'],
    result: 'Extra work is paid.', screen: 'scope-alert', feats: ['F-10'] },
  { quote: 'Next year we’re also thinking about a loyalty app for our regular customers.', who: 'Sarah Bennett', time: '00:18:20',
    steps: ['Noticed as possible new work', 'The account director is told', 'A proposal is drafted from our rates'],
    result: 'New work is not lost.', screen: 'opportunities', feats: ['F-14', 'F-13'] },
];

// ---------------------------------------------------------------- The model behind the three profit slides
// `kind` says where each number comes from. The calculators in the presentation start from these values.
export const model = {
  // --- pitch
  plans: [
    { id: 'starter', name: 'Starter', price: 149, projects: 5, hours: 40 },
    { id: 'agency', name: 'Agency', price: 599, projects: 20, hours: 150 },
    { id: 'scale', name: 'Scale', price: 1499, projects: 60, hours: 450 },
  ],
  mix: { starter: 60, agency: 40, scale: 5 },   // the pitch's larger target: 105 customers, about $485k a year
  firstTarget: { plan: 'agency', count: 25 },    // the pitch's first target: about $180k a year
  margin: 0.62,          // the pitch says 55 to 70%
  marginRange: [55, 70],
  runHour: 1.33,         // running cost per recorded hour; the pitch says $1.20 to $1.45
  runHourRange: [1.2, 1.45],
  runBase: 295,          // running cost per month before any meeting is recorded; the pitch's lower pilot figure
  runPilotRange: [295, 625],
  buildHours: 3900,      // all three steps
  stage1Hours: 385,      // step 1: development 295, design 35, testing 40, marketing 15
  minutesRange: [10, 15],
  pilotPeople: 15,
  companyPeople: 170,
  // --- our estimates
  hour: 20,              // value of one hour of our own time, in US dollars
  people: 170,
  meetings: 3,           // meetings per person each week
  minutes: 12,           // minutes saved per meeting
  extra: 1000,           // extra work billed each month, in US dollars
  meetLen: 0.75,         // one meeting lasts 45 minutes
  perMeeting: 3,         // three of our people sit in one meeting
  personHours: 1920,     // one person works 160 hours a month
  teamBase: 3,           // people in the product team after launch
  teamPer: 50,           // one more person for every 50 customers
  customers: 105,
  ramps: [2, 4, 6],      // new customers each month: careful, expected, strong
  rampNames: ['Careful', 'Expected', 'Strong'],
  // --- calendar (pitch): the build runs from January to July 2027, selling starts in August 2027
  startYear: 2027,
  buildMonths: 7,
  months: 60,
  own: 0,                // 1 = also count our own savings in the payback chart
};

// ---------------------------------------------------------------- Risks, and what limits each one
export const risks = [
  ['Zoom, Teams and Google Meet add notes for free.', 'We do what they leave out: the client’s confirmation, the contract check, Bangla with English. We join their calls. We do not replace them.'],
  ['Bangla and mixed speech are not accurate enough.', 'We test speech services on our own recordings before Stage 1 is built. Gate: about 80% of AI notes are kept as written.'],
  ['Clients do not agree to be recorded.', 'Nothing is recorded without consent. The pilot runs with 3 to 4 clients who agree.'],
  ['Our own people do not use it.', 'Gate: about 70% of pilot users keep using it.'],
  ['It costs more than it brings.', 'We decide stage by stage, on measured results. Today’s decision covers about 10% of the hours.'],
];
