// The numbers behind the presentation: the market, the demand, the plan and the possible profit.
//
// Three kinds of number, kept apart on every slide:
//   source    published by someone else. The slide shows a numbered link, and the last slide lists them all.
//   pitch     from our own pitch of 23/12/2026: prices, customer targets, hours, running costs, margin.
//   estimate  our own assumption. Shown with a dashed "Our estimate" tag and listed on the last slide.
//
// Everything was read on 30 and 31 December 2026. Change a number here and rebuild; the charts, the
// calculators and the list of sources follow.

export const readOn = '30 December 2026';         // the features of the other products
export const pricesReadOn = '31 December 2026';   // their list prices

// ---------------------------------------------------------------- Sources
// `links` are [label, address]. The last slide lists them in the order the slides use them.
export const sources = {
  grandview: { who: 'Grand View Research', what: 'AI Meeting Assistant Market report', when: 'June 2026', links: [['Report', 'https://www.grandviewresearch.com/industry-analysis/ai-meeting-assistant-market-report']] },
  tbrc: { who: 'The Business Research Company', what: 'AI-Powered Meeting Assistants report', when: 'February 2026', links: [['Report', 'https://www.researchandmarkets.com/reports/6226248/ai-powered-meeting-assistants-market-report']] },
  factmr: { who: 'Fact.MR', what: 'AI Meeting Assistants Market', when: 'December 2026', links: [['Report', 'https://www.factmr.com/report/ai-meeting-assistants-market']] },
  precedence: { who: 'Precedence Research', what: 'AI in Meeting Assistants Market', when: 'September 2026', links: [['Report', 'https://www.precedenceresearch.com/ai-in-meeting-assistants-market']] },
  otter: { who: 'TechCrunch', what: 'Otter.ai: 40 million users to date, over $100M a year', when: '20 October 2026', links: [['Article', 'https://techcrunch.com/2026/10/20/otter.ai-raises-320-million-from-general-catalysts-growth-fund-for-its-meeting-tool/']] },
  fireflies: { who: 'Fireflies.ai', what: 'Valued at over $1 billion, 20 million people served', when: '2025 and 2026', links: [['News', 'https://fireflies.ai/blog/fireflies-1-billion-valuation/']] },
  granola: { who: 'Granola', what: 'Series C: $125M raised at a $1.5 billion valuation', when: '25 March 2026', links: [['News', 'https://www.granola.ai/blog/series-c']] },
  readai: { who: 'TechCrunch and Reuters', what: 'Read AI: 5 million users a month, worth $450M', when: '2024 and 2026', links: [['Article', 'https://techcrunch.com/2026/02/26/read-ai-launches-an-email-based-digital-twin-to-help-you-with-schedules-and-answers/']] },
  tldv: { who: 'tl;dv', what: 'Company website: “3M+ users”', when: `read ${readOn}`, links: [['Page', 'https://tldv.io/features/languages/']] },
  ramp: { who: 'Ramp', what: 'About 10% of its customers pay for an AI notetaker', when: 'October to December 2026', links: [['Page', 'https://ramp.com/vendors/categories/ai-meeting-notetakers']] },
  metrigy: { who: 'Metrigy, reported by TechTarget', what: 'About 1,100 companies asked', when: 'February 2026', links: [['Article', 'https://www.techtarget.com/searchunifiedcommunications/tip/AI-meeting-assistants-to-consider']] },
  atlassian: { who: 'Atlassian', what: 'Workplace Woes: Meetings. 5,000 knowledge workers on four continents', when: '2024', links: [['Report', 'https://www.atlassian.com/blog/workplace-woes-meetings']] },
  microsoft: { who: 'Microsoft', what: 'Work Trend Index: 31,000 workers in 31 markets', when: '2023', links: [['Report', 'https://www.microsoft.com/en-us/worklab/work-trend-index/will-ai-fix-work']] },
  pmi: { who: 'Project Management Institute', what: 'Pulse of the Profession: about 5,700 respondents', when: '2018', links: [['Summary', 'https://www.pmi.org/learning/library/scope-creep-rising-11308']] },
  ignition: { who: 'Ignition', what: 'Agency Pricing and Cash Flow Report: 273 US agency managers', when: '2025', links: [['Report', 'https://www.ignitionapp.com/news/2025-agency-pricing-cashflow-report']] },
  census: { who: 'US Census Bureau', what: 'IT and advertising firms with 10 to 199 people, 2023', when: 'December 2026', links: [['Data', 'https://www.census.gov/programs-surveys/susb.html']] },
  ons: { who: 'UK Office for National Statistics', what: 'IT and advertising firms with 10 to 249 people', when: '2026', links: [['Data', 'https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/datasets/ukbusinessactivitysizeandlocation']] },
  basis: { who: 'BASIS, reported by Germany Trade and Invest', what: 'About 4,500 registered firms', when: 'July 2026', links: [['Article', 'https://www.gtai.de/de/trade/bangladesch/branchen/beschaffung-it-1766026']] },
  ethnologue: { who: 'Ethnologue, as listed by Wikipedia', what: 'Bengali: 274 million speakers', when: '2026', links: [['List', 'https://en.wikipedia.org/wiki/List_of_languages_by_total_number_of_speakers']] },
  ukgov: { who: 'UK Government', what: 'AI assistant trials: 26 and 19 minutes saved a day', when: '2025 and 2026', links: [['Findings', 'https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report/microsoft-365-copilot-experiment-cross-government-findings-report-html']] },
  products: { who: 'The six products', what: 'Their own pages on prices, features and help', when: 'read 30 and 31 December 2026', links: [['Otter.ai', 'https://otter.ai/pricing'], ['Fireflies.ai', 'https://fireflies.ai/pricing'], ['Read AI', 'https://www.read.ai/plans-pricing'], ['Granola', 'https://www.granola.ai/pricing'], ['Convay', 'https://convay.com/pricing/'], ['Meetense', 'https://meetense.com/']] },
  byhand: { who: 'ClickUp', what: 'Nearly 50% write meeting notes by hand, 12% use an AI notetaker', when: 'January 2026', links: [['Article', 'https://clickup.com/blog/meeting-efficiency-statistics/']] },
  builtin: { who: 'Zoom and Google', what: 'Which paid plans include AI notes', when: `read ${pricesReadOn}`, links: [['Zoom', 'https://zoom.us/pricing'], ['Google', 'https://workspace.google.com/pricing']] },
  agencyroles: { who: 'ClickUp and Productive', what: 'Agency guides: who chooses the software', when: '2026', links: [['ClickUp', 'https://clickup.com/blog/marketing-agency-leadership/'], ['Productive', 'https://productive.io/blog/agency-operations-guide']] },
  agencysales: { who: 'SparkToro', what: 'State of Digital Agencies 2025: referrals, and leads won', when: 'February 2026', links: [['Article', 'https://sparktoro.com/blog/digital-agency-new-business-still-a-concern-referrals-still-rule-for-lead-gen-and-are-sales-pipelines-finally-recovering/']] },
  listprice: { who: 'Recall.ai and ElevenLabs', what: 'List prices per hour', when: `read ${readOn}`, links: [['Recall.ai', 'https://www.recall.ai/pricing'], ['ElevenLabs', 'https://elevenlabs.io/pricing/api']] },
  pitch: { who: 'MeetIntelli AI pitch', what: 'Our own prices, goals, hours, running costs and margin', when: '23/12/2026', links: [] },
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
    { value: '$8 to $40', text: 'per person each month: the list prices of the paid plans', src: 'products' },
  ],
};

// ---------------------------------------------------------------- Competitors: every other way to do it, and what it costs
// List prices per person each month, in US dollars. plans: [name, price when paid yearly, price when paid monthly].
// null = no such price. "By hand" and our own price per person are worked out from the model below.
export const rivals = {
  hand: { name: 'By hand', sub: 'notes, emails, spreadsheets' },
  priced: [
    { name: 'Read AI', plans: [['Pro', 15, 19.75], ['Enterprise', 22.5, 29.75], ['Enterprise+', 29.75, 39.75]] },
    { name: 'Fireflies.ai', plans: [['Pro', 10, 18], ['Business', 19, 29], ['Enterprise', 39, null]] },
    { name: 'Granola', plans: [['Business', 14, null], ['Enterprise, from', 35, null]] },
    { name: 'Otter.ai', plans: [['Pro', 8.33, 16.99], ['Business', 19.99, 30], ['Enterprise, on request', null, null]] },
    { name: 'Convay', plans: [['Pro', 9.99, 11.99], ['Business', 16.99, 19.99]] },
  ],
  unpriced: [
    { name: 'Zoom, Google Meet', sub: 'their own AI notes', text: 'Part of most paid plans, no extra price', note: 'In Zoom Workplace from $14.16 a person, and in Google Workspace from Business Standard, $14 a person.' },
    { name: 'Meetense', sub: 'early access', text: 'No public price yet', note: 'From Bangladesh, made for Bangla meetings.' },
  ],
  us: { name: 'MeetIntelli AI', sub: 'one price per company' },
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
  target: 105,   // from the pitch
  // The pitch names the COO or the Head of Delivery. Two guides to running an agency say which of them holds the budget.
  roles: [
    { who: 'COO', or: 'or the owner, in a small firm', does: 'Pays for it', why: 'Chooses the software, and is measured on billed hours and margin.', src: 'agencyroles', main: true },
    { who: 'Head of Delivery', does: 'Asks for it', why: 'Wants fewer disputes, and nobody building from an old decision.', src: 'pitch' },
    { who: 'CTO or IT lead', does: 'Checks it', why: 'Wants consent, encrypted data and no AI training on their calls.' },
    { who: 'Project managers', does: 'Use it every day', why: 'Save 10 to 15 minutes after each meeting.', src: 'pitch' },
    { who: 'Their client', or: 'a marketing manager, for example', does: 'Confirms by email', why: 'Pays nothing, and needs no login.' },
  ],
};

// ---------------------------------------------------------------- Why switch: three sentences from the prototype's sample call
// `today` is what happens to the sentence by hand or with a notetaker, `steps` is what MeetIntelli AI does with it.
// `feats` names every feature behind the steps. The first one makes the difference, and the slide shows its phase.
// The build stops if another step, or the screen, arrives later than that.
export const offer = [
  { quote: 'Approved. Please go ahead with implementation.', who: 'Paul', time: '00:18:35',
    today: 'It stays in the notes. Nobody asks Paul to confirm it.',
    steps: ['Kept as a decision, with the exact words', 'Paul confirms it in one click', 'We keep who said yes, and when'],
    result: 'Nobody can later say “I never said that.”', screen: 'decisions', feats: ['F-09', 'F-04'] },
  { quote: 'Could you also add Klarna as a payment option at checkout?', who: 'Sarah Bennett', time: '00:21:05',
    today: 'The team just does it. Nobody looks at the contract.',
    steps: ['Checked against the contract: not in it', 'Our team is alerted during the call', 'A quote goes to the client'],
    result: 'Extra work is paid.', screen: 'scope-alert', feats: ['F-10'] },
  { quote: 'Next year we’re also thinking about a loyalty app for our regular customers.', who: 'Sarah Bennett', time: '00:18:20',
    today: 'It is forgotten when the call ends.',
    steps: ['Noticed as possible new work', 'The account director is told', 'Followed up until it is won or closed'],
    result: 'New work is not lost.', screen: 'opportunities', feats: ['F-14'] },
];
export const reasons = [
  { head: 'Bangla and English together', text: '274 million people speak Bangla.', src: 'ethnologue' },
  { head: 'One price per company', text: 'No fee per person.' },
  { head: 'A person approves first', text: 'Nothing goes out before that.' },
  { head: 'We use it ourselves first', text: 'The pilot tests it on our own work.' },
];

// ---------------------------------------------------------------- Phase 1: only what the pilot needs. Everything else waits.
// The steps cover the features of Phase 1, each one once. The lists of what waits follow Steps 2 and 3 of the pitch.
export const scope = {
  steps: [
    { name: 'Record', text: 'The notetaker joins the call, after everyone has agreed.', screen: 'new-meeting', feats: ['F-01'] },
    { name: 'Write', text: 'Transcript and summary, from Bangla, English or both.', screen: 'meeting-summary', feats: ['F-02', 'F-03'] },
    { name: 'Approve', text: 'The project manager corrects the AI draft.', screen: 'review', feats: ['F-04', 'F-05'] },
    { name: 'Confirm', text: 'The client says yes in one click, from an email.', screen: 'client-email', feats: ['F-09'] },
    { name: 'Follow up', text: 'All of it is filed by project. Tasks stay open until done.', screen: 'action-items', feats: ['F-07'] },
  ],
  waits: [
    { phase: 2, when: 'ready to sell, around August 2027', items: ['Billing and customer accounts', 'Contract check and quotes', 'Tickets in the CRO Dashboard, Trello, Jira', 'Ask AI, about any past meeting', 'Alerts for new work and changed decisions', 'Client page, weekly reports, phone app'] },
    { phase: 3, when: 'after launch', items: ['Live board and project health dashboards', 'Proposals with hours and price', 'Evidence packs', 'Open connection for other software'] },
  ],
};

// ---------------------------------------------------------------- Pricing model: which ways to charge, and why
// Plans and prices are in the model below. `own` marks our proposal; it is not in the pitch.
export const pricing = {
  ways: [
    { name: 'Monthly subscription', verdict: 'Chosen', yes: true, why: 'We can plan our income, and the customer knows the bill in advance.' },
    { name: 'Add-on for our current clients', verdict: 'Our start', yes: true, own: true, why: 'It goes on the invoice they already get, so we can start without a billing system.' },
    { name: 'Price per person', verdict: 'Not chosen', why: 'Most of the others do this. Teams may then leave people out to save money.' },
    { name: 'Price per use', verdict: 'Not chosen', why: 'The bill changes every month. Each plan includes recorded hours instead.' },
  ],
};

// ---------------------------------------------------------------- The first ten customers: who, how we reach them, when
// The ways to reach them come from the pitch. How many come from each one is our estimate.
export const firstTen = {
  groups: [
    { seats: 2, who: 'Our pilot clients', how: 'The project manager asks in the weekly call. They have seen it work on their own project.', when: 'From February 2027' },
    { seats: 5, who: 'Clients and partner agencies we work with today', how: 'The account director calls, and offers a free audit of 5 past calls: what nobody confirmed, what nobody billed.', when: 'March to July 2027' },
    { seats: 2, who: 'People who got a confirmation email from us', how: 'Each email says “Sent with MeetIntelli” and leads to the free plan.', when: 'From August 2027' },
    { seats: 1, who: 'Outsourcing communities in Bangladesh and India', how: 'A live demo, in Bangla and English.', when: 'From August 2027' },
  ],
  // "Which of these is your top source for referrals?" Share of agencies, in per cent (SparkToro, February 2026).
  channels: [
    { name: 'Past and present clients', value: 58, known: true },
    { name: 'Partner companies', value: 15.2, known: true },
    { name: 'Articles and other content', value: 9 },
    { name: 'Talks at events', value: 5.6 },
    { name: 'Outbound sales', value: 4.8 },
    { name: 'Social media', value: 4.5 },
    { name: 'Other events and awards', value: 3 },
  ],
  winQuarter: 83,   // per cent of agencies that win a quarter or more of their good leads: 39 + 32 + 12
};

// ---------------------------------------------------------------- The model behind the prices and the three profit slides
// The comments say where each number comes from. The calculators in the presentation start from these values.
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
  phase1Hours: 385,      // step 1: development 295, design 35, testing 40, marketing 15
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
  auditGoal: 5,          // customers to win with free audits: the second group in firstTen
  auditCalls: 5,         // past calls in one audit; from the pitch
  win: 25,               // free audits that end in a customer, in per cent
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
  ['Zoom and Google Meet already include AI notes.', 'We do what they leave out: the client’s confirmation, the contract check, alerts for new work. We join their calls. We do not replace them.'],
  ['Bangla and mixed speech are not accurate enough.', 'We test speech services on our own recordings before Phase 1 is built. Gate: about 80% of AI notes are kept as written.'],
  ['Clients do not agree to be recorded.', 'Nothing is recorded without consent. The pilot runs with 3 to 4 clients who agree.'],
  ['Our own people do not use it.', 'Gate: about 70% of pilot users keep using it.'],
  ['It costs more than it brings.', 'We decide phase by phase, on measured results. Today’s decision covers about 10% of the hours.'],
];
