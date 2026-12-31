// Single source of truth for the whole package: features, architecture, problems, roles and screens.
// Every page (sitemap, SRD, architecture, wireframe board, deck, prototype bar) reads from here,
// so counts and cross-links always agree.
//
// Two words to keep apart:
//   tier  = a part of the system in the 3-Tier Architecture (presentation, application, data)
//   phase = when something is delivered (phase 1 is the internal pilot)

export const meta = {
  product: 'MeetIntelli AI',
  company: 'Echologyx',
  companyLegal: 'EchoLogyx Ltd',
  author: 'Abdoon Nur',
  authorRole: 'Senior Software Engineer',
  version: '1.0',
  status: 'Draft for top management review',
  date: '31 December 2026',
  pitchRef: 'MeetIntelli AI pitch, 23/12/2026',
  srdPdf: 'docs/MeetIntelli-AI-SRD.pdf',
  deckPdf: 'docs/MeetIntelli-AI-presentation.pdf',
  site: 'https://abdoon-elx.github.io/meet-intelli-ai-srd-demo/',   // the public demo; links in the slides PDF lead there
  promise: 'MeetIntelli AI turns every client call and team meeting into a short, tracked list of what was agreed, what changed and who does what next.',
  promise2: 'Clients confirm it in one click, commitments are tracked until done, and the team can ask the AI during or after a meeting.',
};

// ---------------------------------------------------------------- Problems (from the brief)
export const problems = [
  { id: 'P1', head: 'Important points get lost', text: 'Important points from long calls get lost.', feats: ['F-01', 'F-02', 'F-03'], fix: 'Every meeting gets a transcript and a short summary.' },
  { id: 'P2', head: 'Nobody confirms', text: 'Nobody confirms what was agreed, so a speaker may later say', quote: 'I never said that.', feats: ['F-09', 'F-15'], fix: 'The client confirms in one click, and the proof is kept.' },
  { id: 'P3', head: 'Developers build the old version', text: 'Decisions change in PM meetings, but developers are not told, so they build the old version or the wrong feature.', feats: ['F-11', 'F-06'], fix: 'Changed decisions are flagged and the people building them are told.' },
  { id: 'P4', head: 'Commitments are not done', text: 'People agree to do things in meetings, but the work often does not get done.', feats: ['F-05', 'F-06'], fix: 'Every commitment has an owner, a deadline and a ticket, and is tracked until done.' },
  { id: 'P5', head: 'Past decisions are hard to find', text: 'Past decisions are hard to find when we need them.', feats: ['F-07', 'F-12'], fix: 'Everything is filed by project and can be asked for in plain language.' },
  { id: 'P6', head: 'Recaps take time', text: 'Writing recaps, minutes and follow-ups after every meeting takes a lot of time.', feats: ['F-03', 'F-04', 'F-05'], fix: 'The AI writes the draft. A person only approves it.' },
];

// ---------------------------------------------------------------- Delivery phases
// They follow Steps 1, 2 and 3 of the pitch. The dates and the pilot gate come from the pitch too.
export const phases = [
  {
    n: 1, name: 'Capture and confirm', label: 'Internal pilot',
    goal: 'Every pilot meeting ends with a short record that the client has confirmed.',
    when: 'Pilot starts 1\u00a0February\u00a02027. Go or no-go on 15\u00a0February\u00a02027.',
  },
  {
    n: 2, name: 'Track and alert', label: 'Company roll-out, ready to sell',
    goal: 'Commitments get done, nobody builds from an old decision, and extra work is spotted while the client is still on the call.',
    when: 'Ready to sell from around 1\u00a0August\u00a02027.',
  },
  {
    n: 3, name: 'Grow and protect', label: 'After launch',
    goal: 'Proposals go out faster, and every client approval has proof behind it.',
    when: 'After launch. The date is set at the Phase 2 review.',
  },
];
export const pilotGate = {
  title: 'Gate to pass before Phase 2',
  items: [
    'About 90% of pilot meetings are captured',
    'About 80% of AI notes are kept as written',
    'About 60% of clients confirm within 3 days',
    'About 70% of pilot users keep using it',
    'At least 1 request outside the contract becomes a paid quote (spotted from the notes; automatic alerts arrive in Phase\u00a02)',
  ],
};

// The decisions management makes along the way (presentation).
export const milestones = [
  { when: 'Now', short: 'Approval', what: 'Approve building Phase 1 and running the internal pilot.' },
  { when: '1 February 2027', short: 'Pilot starts', what: '' },
  { when: '15 February 2027', short: 'Go or no-go', what: 'Go or no-go for Phase 2.' },
  { when: 'Around 1 August 2027', short: 'Ready to sell', what: 'Approve the commercial launch.' },
  { when: 'After launch', short: 'Phase 3', what: 'Set the date for Phase 3.' },
];

// ---------------------------------------------------------------- Features (numbered in the order of the brief)
export const features = [
  {
    id: 'F-01', name: 'AI meeting transcription', phase: 1, screen: 'meeting-transcript',
    short: 'Turns the meeting conversation into a written transcript.',
    reqs: [
      'The system records the meeting, with consent, and produces a written transcript.',
      'Every line shows the speaker’s name and a timestamp.',
      'The transcript appears live during the meeting and in full after it ends.',
    ],
  },
  {
    id: 'F-02', name: 'Multilingual transcription', phase: 1, screen: 'meeting-transcript',
    short: 'Understands Bengali, English and mixed-language speech.',
    reqs: [
      'The system transcribes Bengali, English and mixed Bengali and English in the same meeting.',
      'The language is detected automatically, or set before the meeting.',
      'Summaries, decisions and action items are written in English, whatever language was spoken.',
    ],
  },
  {
    id: 'F-03', name: 'AI meeting summary', phase: 1, screen: 'meeting-summary',
    short: 'A short summary of the whole meeting with the key discussion points.',
    reqs: [
      'After each meeting the system writes a short summary with the key points.',
      'Each key point links to the place in the transcript where it was said.',
      'The project manager can edit the summary before it is shared.',
    ],
  },
  {
    id: 'F-04', name: 'Decision extraction', phase: 1, screen: 'decisions',
    short: 'Finds the important decisions made in a meeting and lists them.',
    reqs: [
      'The system lists the decisions made in the meeting, such as a technology choice, a scope change or a design approval.',
      'Each decision shows who decided, the supporting quote and its timestamp.',
      'A decision stays a draft until the project manager approves it.',
    ],
    example: {
      title: 'Examples from the brief',
      rows: [
        ['Technology selection', 'The team agreed to use fullstack Next.js instead of separate frontend and backend.'],
        ['Project scope', 'The client approved adding a new payment gateway integration to the project scope.'],
        ['Design approval', 'The client approved the new checkout page design, and the team will proceed with implementation.'],
      ],
    },
  },
  {
    id: 'F-05', name: 'Action item extraction', phase: 1, screen: 'action-items',
    short: 'Finds the tasks and commitments people agreed to in a meeting.',
    reqs: [
      'The system lists each task with its assignee, deadline, source and status.',
      'A spoken deadline such as “next Thursday” becomes a calendar date.',
      'New items start as “Pending PM approval”. The project manager can edit, approve or reject them.',
      'Owners are reminded before the deadline, and an item stays open until it is done.',
    ],
    example: {
      title: 'Example from the brief',
      rows: [
        ['Task', 'Implement Design Generation Engine into CRO dashboard.'],
        ['Assignee', 'Ryan Blake'],
        ['Deadline', 'Next Thursday'],
        ['Source', 'Meeting transcript'],
        ['Status', 'Pending PM approval'],
      ],
    },
  },
  {
    id: 'F-06', name: 'Decision-to-task automation', phase: 2, screen: 'create-tickets',
    short: 'Creates tickets from final decisions in the CRO Dashboard, Trello, Jira or another project tool.',
    reqs: [
      'From an approved decision or action item, the system creates a ticket in the project’s connected tool.',
      'The ticket carries the task, assignee, deadline and a link back to the decision and the transcript.',
      'The ticket status comes back, so MeetIntelli shows whether the work is done.',
      'Tickets go to the CRO Dashboard by default. A project can use Trello or Jira instead.',
    ],
  },
  {
    id: 'F-07', name: 'Project-based organization', phase: 1, screen: 'project-overview',
    short: 'Keeps meetings, decisions and related information together by project.',
    reqs: [
      'Every meeting belongs to a project, taken from the calendar invite or chosen by the organizer.',
      'A project page shows its meetings, decisions, action items, contract and people in one place.',
      'People only see the projects they are members of.',
    ],
  },
  {
    id: 'F-08', name: 'Live in-meeting AI query', phase: 2, screen: 'live-meeting',
    short: 'Ask the AI about context you do not know, or any general question, while the meeting is running.',
    reqs: [
      'During a meeting a user can ask the AI a question and gets the answer privately.',
      'The AI answers from this meeting so far, from the project’s past meetings and decisions, or from general knowledge.',
      'An answer that comes from a meeting shows its source.',
    ],
  },
  {
    id: 'F-09', name: 'Client decision confirmation', phase: 1, screen: 'client-email',
    short: 'Clients confirm decisions with one click from an email, without logging in.',
    reqs: [
      'After the project manager approves, the system emails the client the list of decisions.',
      'The client confirms with one click from a personal, secure link. No account is needed.',
      'The client can ask for a change with a comment instead, and the project manager is notified.',
      'The system records who confirmed and when, and sends a reminder if there is no reply.',
    ],
  },
  {
    id: 'F-10', name: 'Contract scope detection', phase: 2, screen: 'scope-alert',
    short: 'Compares new client requests with the contract and alerts the PM or developer in the meeting.',
    reqs: [
      'The project manager uploads the contract, and the system reads its scope items.',
      'The system compares each client request with the contract and marks it in scope, out of scope or unclear.',
      'An out-of-scope request alerts the project manager or developer during the meeting.',
      'The project manager can turn an alert into a quote, mark it as in scope, or dismiss it.',
    ],
  },
  {
    id: 'F-11', name: 'Decision version comparison', phase: 2, screen: 'decision-changes',
    short: 'Compares previous and current decisions to show what changed in the requirements.',
    reqs: [
      'When a new decision replaces or contradicts an earlier one, the system links them as versions.',
      'Old and new are shown side by side with the changed words marked.',
      'People with open tickets on the old decision are notified, and those tickets are flagged.',
    ],
  },
  {
    id: 'F-12', name: 'AI meeting chatbot', phase: 2, screen: 'ask-ai',
    short: 'Ask about past meetings and decisions and get an answer with its transcript reference.',
    reqs: [
      'Users ask questions in plain language about past meetings and decisions.',
      'Every answer names the meeting and gives the transcript timestamp.',
      'Answers only use meetings the user is allowed to see.',
      'If the answer is not in the records, the chatbot says so and does not guess.',
    ],
    example: {
      title: 'Example from the brief',
      rows: [
        ['User asks', '“What did Paul decide about the new CRO dashboard in our last meeting?”'],
        ['Chatbot answers', '“In the December 17 meeting, Paul approved the new Client Slide Deck design. The team agreed to proceed with implementation. [Meeting transcript reference: 00:18:35]”'],
      ],
    },
  },
  {
    id: 'F-13', name: 'Proposal from a discovery call', phase: 3, screen: 'proposal-draft',
    short: 'After a sales call, the AI drafts the scope, hours and price from our rates and past projects.',
    reqs: [
      'After a discovery call the system drafts a proposal with scope, hours and price.',
      'Hours and price come from our rate card and similar past projects, and the draft shows which.',
      'A person edits and approves the draft before it is sent. It can be exported as a PDF.',
    ],
  },
  {
    id: 'F-14', name: 'New-work opportunities', phase: 2, screen: 'opportunities',
    short: 'When a client only mentions a need, such as “we are thinking about a loyalty app”, the account director is told.',
    reqs: [
      'The system notices when a client mentions a possible future need.',
      'It tells the account director, with the quote, client, meeting and timestamp.',
      'Each opportunity is tracked as New, Following up, Won or Dismissed.',
    ],
  },
  {
    id: 'F-15', name: 'Evidence-backed client approval', phase: 3, screen: 'decision-detail',
    short: 'Keeps the meeting statements, transcript references and audio with each client-approved decision.',
    reqs: [
      'Each client-approved decision keeps its evidence: statement, transcript reference and audio clip.',
      'It keeps the confirmation record: who confirmed, when, and from which email.',
      'Evidence cannot be edited after confirmation. It can be exported as an evidence pack.',
    ],
  },
];

export const featureGroups = [
  { id: 'record', name: 'Record the meeting', feats: ['F-01', 'F-02', 'F-03'] },
  { id: 'agreed', name: 'What was agreed', feats: ['F-04', 'F-09', 'F-15'] },
  { id: 'changed', name: 'What changed', feats: ['F-11', 'F-10'] },
  { id: 'next', name: 'Who does what next', feats: ['F-05', 'F-06'] },
  { id: 'find', name: 'Find it later', feats: ['F-07', 'F-12', 'F-08'] },
  { id: 'grow', name: 'New business', feats: ['F-13', 'F-14'] },
];

// ---------------------------------------------------------------- Roles
export const roles = [
  { name: 'Project manager', does: 'Approves the AI draft, sends decisions for confirmation, handles scope alerts and tracks action items.', login: 'Yes' },
  { name: 'Team member', note: 'developer, designer, QA', does: 'Joins meetings, gets action items and change alerts, and asks the AI.', login: 'Yes' },
  { name: 'Account director', does: 'Is told about new-work opportunities and reviews proposal drafts.', login: 'Yes' },
  { name: 'Client', does: 'Confirms decisions or asks for a change from the email. Never needs an account.', login: 'No' },
  { name: 'Management or admin', does: 'Sees all projects and sets languages, consent rules, the rate card and roles.', login: 'Yes' },
];

// ---------------------------------------------------------------- Non-functional requirements
export const nfrs = [
  { id: 'Q-1', name: 'Consent', text: 'A meeting is recorded only after everyone has been told. The notetaker announces itself.', where: 'Step 1, before recording starts' },
  { id: 'Q-2', name: 'A person approves', text: 'Nothing the AI writes reaches a client or a project tool until a person has approved it.', where: 'Step 4, before anything leaves the system' },
  { id: 'Q-3', name: 'Access', text: 'Staff sign in with the company account. People see only their own projects. A client link opens only that client’s decisions and expires.', where: 'Every screen, and the link in the client email' },
  { id: 'Q-4', name: 'Data protection', text: 'Recordings, transcripts and contracts are encrypted in transit and at rest. AI providers are used under no-training terms.', where: 'Stored data and the AI services' },
  { id: 'Q-5', name: 'Speed', text: 'Live transcript and alerts appear within a few seconds. Summary, decisions and action items are ready about 10 minutes after the meeting ends.', where: 'Steps 2 and 3', target: true },
  { id: 'Q-6', name: 'Accuracy', text: 'About 80% of AI notes are kept as written by the project manager. Bengali accuracy is measured on our own recordings.', where: 'Steps 2 and 3, measured in the pilot', target: true },
  { id: 'Q-7', name: 'Audit trail', text: 'Every approval, confirmation and change is logged with the person and the time.', where: 'Steps 4, 5 and 6' },
  { id: 'Q-8', name: 'Retention', text: 'Audio and transcripts are kept for the period set per project and deleted on request.', where: 'Stored data' },
];

export const integrations = [
  { kind: 'Calendar', tools: 'Google Calendar, Outlook Calendar', why: 'Knows which meetings to join and which project each belongs to.' },
  { kind: 'Meeting platforms', tools: 'Google Meet, Zoom, Microsoft Teams', why: 'The AI notetaker joins the call. In-room meetings are recorded from a laptop or phone, or a recording is uploaded.' },
  { kind: 'Project tools', tools: 'CRO Dashboard, Trello, Jira, others later', why: 'Tickets are created from approved decisions, and their status comes back.' },
  { kind: 'Email', tools: 'Company email service', why: 'Sends the confirmation email to clients and alerts to staff.' },
];

// ---------------------------------------------------------------- How it works: one meeting in six steps
// `sees`, `does` and `keeps` say what happens in each tier of the system during that step.
export const flow = [
  { n: 1, name: 'Record', who: 'System', out: 'Audio', screen: 'new-meeting',
    text: 'The AI notetaker joins the online call, or the meeting is recorded in the room, or a recording is uploaded. Everyone is told that it is recorded.',
    sees: 'The AI notetaker in the call, or a recorder in the room', does: 'Tells everyone, then records the audio', keeps: 'The recording' },
  { n: 2, name: 'Transcribe', who: 'AI', out: 'Transcript', screen: 'meeting-transcript',
    text: 'Speech becomes text with the speaker’s name and a timestamp on every line, in Bengali, English or both.',
    sees: 'The transcript, with names and times', does: 'Turns speech into text', keeps: 'The transcript' },
  { n: 3, name: 'Understand', who: 'AI', out: 'AI draft', screen: 'live-meeting',
    text: 'The AI writes the summary and finds the decisions, the action items, what changed, requests outside the contract and hints of new work.',
    sees: 'Private alerts for our team during the call', does: 'Finds decisions, action items, changes and extra work', keeps: 'The AI draft' },
  { n: 4, name: 'Approve', who: 'Project manager', out: 'Approved record', screen: 'review',
    text: 'The project manager checks the draft, corrects it and approves it. Nothing is shared before that.',
    sees: 'The draft, ready to correct and approve', does: 'Holds everything back until a person approves', keeps: 'The approved record' },
  { n: 5, name: 'Confirm', who: 'Client', out: 'Confirmed decisions', screen: 'client-email',
    text: 'The client gets an email and confirms the decisions with one click, or asks for a change. The proof is kept.',
    sees: 'An email with one button. No login', does: 'Sends the email and records the answer', keeps: 'The confirmation and its proof' },
  { n: 6, name: 'Track', who: 'System', out: 'Tickets and reminders', screen: 'action-items',
    text: 'Tickets are created in the project tool, owners are reminded, and everything can be asked for later.',
    sees: 'Action items, alerts and Ask AI', does: 'Creates tickets, sends reminders and answers questions', keeps: 'Action items and their status' },
];

// ---------------------------------------------------------------- Architecture: the initial decision is a 3-Tier Architecture
export const architecture = {
  name: '3-Tier Architecture',
  rule: 'The system is built in three tiers. Each tier has one job and only talks to the tier next to it.',
  why: [
    ['Safer', 'Recordings and decisions sit in the data tier. No browser, phone or client link can reach them directly.'],
    ['Easier to change', 'We can change a screen, or add a phone app, without touching the rules or the stored records.'],
    ['Easier to grow', 'When more meetings are recorded at once, we enlarge the tier that does the work and leave the others as they are.'],
  ],
  // What happens between the tiers, from top to bottom.
  links: ['Every request is checked: who is asking, and what may they see', 'Only the application tier can read or change the records'],
  // The last line of every architecture section. One sentence on purpose, without details.
  later: 'If needed, we can scale the system to a microservice architecture later.',
};
export const tiers = [
  { id: 'presentation', name: 'Presentation tier', plain: 'What people see', blocks: [
    { name: 'Web app for staff', text: 'Meetings, decisions, action items, Ask AI and setup, in the browser.', feats: [] },
    { name: 'Client email and confirmation page', text: 'One click from an email. No account.', feats: ['F-09'] },
    { name: 'AI notetaker and room recorder', text: 'Joins the online call, or records the room from a laptop or phone.', feats: ['F-01'] },
    { name: 'Alerts', text: 'In the app and by email, sent to the right role.', feats: [] },
  ] },
  { id: 'application', name: 'Application tier', plain: 'What the system does', blocks: [
    { name: 'Capture', text: 'Joins or records the meeting and checks consent first.', feats: ['F-01'] },
    { name: 'Transcription', text: 'Speech to text in Bengali, English or both, with names and timestamps.', feats: ['F-02'] },
    { name: 'Understanding', text: 'Writes the summary and finds the decisions and action items.', feats: ['F-03', 'F-04', 'F-05'] },
    { name: 'Approval and confirmation', text: 'Holds every AI draft until the project manager approves, then asks the client to confirm.', feats: ['F-09'] },
    { name: 'Checks and alerts', text: 'Compares requests with the contract, links changed decisions and spots new work.', feats: ['F-10', 'F-11', 'F-14'] },
    { name: 'Ticket sync', text: 'Creates tickets in the project tool and reads their status back.', feats: ['F-06'] },
    { name: 'Questions and answers', text: 'Answers from the records a user may see, and shows the source.', feats: ['F-08', 'F-12'] },
    { name: 'Proposal drafting', text: 'Drafts scope, hours and price from the rate card and past projects.', feats: ['F-13'] },
  ] },
  { id: 'data', name: 'Data tier', plain: 'What is kept', blocks: [
    { name: 'Recordings', text: 'The audio of each meeting, kept for the period set per project.', feats: [] },
    { name: 'Transcripts', text: 'Every line with its speaker and timestamp.', feats: [] },
    { name: 'Projects, decisions and action items', text: 'Filed by project, with every version of a decision.', feats: ['F-07'] },
    { name: 'Approvals and audit log', text: 'Who approved, who confirmed, and when.', feats: [] },
    { name: 'Contracts and rate card', text: 'The scope items read from each contract, and our rates.', feats: [] },
    { name: 'Evidence packs', text: 'Statement, transcript reference and audio clip, locked after confirmation.', feats: ['F-15'] },
  ] },
];
// Only the application tier talks to these.
export const services = [
  { name: 'Calendars', tools: 'Google Calendar, Outlook Calendar' },
  { name: 'Meeting platforms', tools: 'Google Meet, Zoom, Microsoft Teams' },
  { name: 'Speech-to-text service', tools: 'To be chosen' },
  { name: 'AI language model', tools: 'Used under no-training terms' },
  { name: 'Project tools', tools: 'CRO Dashboard, Trello, Jira' },
  { name: 'Email service', tools: 'Company email service' },
];
// Technology choices that are still open. Kept vendor-neutral on purpose.
export const choices = [
  ['Speech-to-text service', 'A service that handles Bengali, English and both mixed in one sentence.', 'Chosen by an accuracy test on our own recordings, before Phase 1 is built.'],
  ['AI language model', 'A large language model used through an API, for example Claude, under no-training terms.', 'Chosen with the same test recordings, on quality and cost.'],
  ['AI notetaker', 'A meeting bot that joins Google Meet, Zoom and Microsoft Teams calls.', 'Build it, or use a licensed service. Decided before Phase 1 is built.'],
  ['Hosting and storage', 'A managed database and encrypted file storage.', 'The hosting region needs a decision from management and a check against client contracts.'],
];

// The slides of the presentation, in order. Other pages link to a slide by its name through slideNo().
export const deckOrder = ['title', 'market', 'traction', 'rivals', 'gap', 'need', 'buyers', 'offer', 'scope', 'pricing', 'firstten', 'savings', 'earn', 'payback', 'risks', 'decision', 'sources'];
export const slideNo = id => {
  const i = deckOrder.indexOf(id);
  if (i < 0) throw new Error(`Unknown slide ${id}`);
  return i + 1;
};

// The story to follow when presenting the prototype.
export const demoPath = ['home', 'live-meeting', 'review', 'client-email', 'client-confirmed', 'decision-detail', 'decision-changes', 'action-items', 'create-tickets', 'ask-ai'];

// ---------------------------------------------------------------- Assumptions, open questions, out of scope, glossary (SRD)
export const assumptions = [
  'Clients agree to recording. Consent is collected for each client before the first recorded meeting.',
  'Meetings take place on Google Meet, Zoom or Microsoft Teams, or can be recorded in the room.',
  'Each project has one project manager who approves the AI draft.',
  'Contracts can be uploaded as PDF or Word documents.',
  'The CRO Dashboard, Trello and Jira let another system create and read tickets.',
];
export const openQuestions = [
  ['Which speech-to-text service do we use?', 'Chosen by an accuracy test on our own Bengali and English recordings.'],
  ['Where is the data hosted, and how long is audio kept?', 'Needs a decision from management and a check against client contracts.'],
  ['Which clients take part in the pilot?', 'The pitch plans 3 to 4 clients who agree to recording.'],
  ['What wording do we use to ask clients for consent?', 'To be written with legal advice before the pilot.'],
  ['Who owns the rate card?', 'Proposal drafts and quotes are only as good as the rates behind them.'],
];
export const outOfScope = [
  'Video recording and screen capture. Only audio is recorded.',
  'Languages other than Bengali and English.',
  'Sending anything to a client without a person approving it first.',
  'Replacing the project tools. Tickets stay in the CRO Dashboard, Trello or Jira.',
  'Invoicing and time tracking for client projects.',
  'Accounts and billing for outside customers. They come with Phase 2, before we sell.',
];
export const glossary = [
  ['Decision', 'Something the meeting agreed on, such as a technology choice, a scope change or a design approval.'],
  ['Action item', 'A task someone agreed to do, with an assignee and a deadline. It becomes a ticket when it is sent to a project tool.'],
  ['AI draft', 'What the AI wrote after a meeting, before the project manager has approved it.'],
  ['Confirmation', 'The client’s one-click “yes” to the decisions in the email. No login is needed.'],
  ['Evidence pack', 'The statement, the transcript reference, the audio clip and the confirmation record of one decision.'],
  ['Scope alert', 'A warning that a client request is not covered by the contract.'],
  ['Opportunity', 'Possible new work that a client mentioned without asking for it.'],
  ['Phase', 'One of the three delivery phases of the product. Phase 1 is the internal pilot.'],
  ['3-Tier Architecture', 'A system built in three separate tiers: what people see, what the system does, and what is kept.'],
];

// ---------------------------------------------------------------- Screens
export const groups = [
  { id: 'start', name: 'Start' },
  { id: 'meeting', name: 'Run a meeting' },
  { id: 'client', name: 'Client side, no login' },
  { id: 'record', name: 'Meeting record' },
  { id: 'decisions', name: 'Decisions' },
  { id: 'actions', name: 'Action items' },
  { id: 'ask', name: 'Ask AI' },
  { id: 'projects', name: 'Projects and scope' },
  { id: 'growth', name: 'New business' },
  { id: 'admin', name: 'Alerts and setup' },
];

const S = (id, title, group, phase, feats, purpose, notes, next = []) => ({ id, title, group, phase, feats, purpose, notes, next });

export const screens = [
  S('sign-in', 'Sign in', 'start', 1, [],
    'Staff sign in with the company account.',
    ['Single sign-on with the company account. There is no separate password to remember.',
     'Clients never sign in. They act from the email we send them.'],
    ['home', 'client-email']),

  S('home', 'Home', 'start', 1, ['F-05', 'F-09', 'F-10', 'F-14'],
    'What needs the project manager today.',
    ['Today’s meetings and where each one stands. The notetaker joins by itself.',
     'One list of everything waiting for the project manager: approvals, scope alerts and proposal drafts.',
     'The figures show whether decisions get confirmed and commitments get done.',
     'A need the client mentioned in passing goes to the account director the same day.'],
    ['live-meeting', 'scope-alert', 'action-items', 'proposal-draft']),

  S('meetings', 'Meetings', 'meeting', 1, ['F-01', 'F-07'],
    'Every recorded meeting in one list.',
    ['All meeting types in one place: client calls, sprint meetings, one-to-ones, onboarding and interviews.',
     'Each meeting is filed under a project.',
     'The spoken language is detected for each meeting.',
     'Status shows where the record stands, from Live to Confirmed.'],
    ['live-meeting', 'meeting-summary', 'new-meeting']),

  S('new-meeting', 'New meeting', 'meeting', 1, ['F-01', 'F-02', 'F-07'],
    'Start recording a meeting, or upload one.',
    ['Three ways to capture: an online call, a meeting in the room, or an uploaded recording.',
     'Choosing the project files every decision and action item in the right place.',
     'The language can be detected or set. Mixed Bengali and English is supported.',
     'Recording needs consent, and everyone in the meeting is told.'],
    ['live-meeting']),

  S('live-meeting', 'Live meeting', 'meeting', 1, ['F-01', 'F-02', 'F-08', 'F-10', 'F-14'],
    'What the project manager sees while the call is running.',
    ['Live transcript with the speaker’s name and a timestamp on every line.',
     'A request outside the contract raises an alert during the meeting. Only our team sees it.',
     'Ask the AI privately: about this project’s past meetings, or any general question.',
     'A hint about future work is passed to the account director.',
     'Ending the meeting starts the review step.'],
    ['review', 'scope-alert']),

  S('review', 'Review and approve', 'meeting', 1, ['F-03', 'F-04', 'F-05', 'F-09', 'F-11'],
    'The project manager checks the AI draft before anything is shared.',
    ['The AI writes the draft. Nothing is shared until the project manager approves.',
     'Each decision carries the words that were said and their timestamp.',
     'A decision that replaces an earlier one is flagged as changed.',
     'Action items start as “Pending PM approval”, each with an assignee and a deadline.',
     'One button sends the client email and creates the tickets.'],
    ['client-email', 'decision-changes', 'create-tickets']),

  S('client-email', 'Confirmation email', 'client', 1, ['F-09'],
    'The email the client receives after the project manager approves.',
    ['Sent only after the project manager has approved.',
     'Each decision shows the client’s own words and the time they were said.',
     'One click confirms everything. No account and no password.',
     'A client who disagrees can ask for a change instead.'],
    ['client-confirmed', 'client-change']),

  S('client-confirmed', 'Confirmation page', 'client', 1, ['F-09', 'F-15'],
    'What the client sees after clicking Confirm.',
    ['Opens straight from the email link, without login.',
     'The confirmation is stored with the date, time, email address and the matching part of the recording.'],
    ['decision-detail', 'client-change']),

  S('client-change', 'Request a change', 'client', 1, ['F-09'],
    'The client disagrees with one decision.',
    ['The client can dispute one decision and still confirm the others.',
     'The project manager is told at once, and the decision shows “Change requested”.'],
    ['decisions']),

  S('meeting-summary', 'Meeting summary', 'record', 1, ['F-03', 'F-04', 'F-05'],
    'The finished record of one meeting.',
    ['A short summary of the whole meeting.',
     'Each key point jumps to that moment in the transcript.',
     'Decisions found by the AI, each with its evidence.',
     'Action items with assignee, deadline, source and status. “Next Thursday” has become a date.'],
    ['meeting-transcript', 'decision-detail']),

  S('meeting-transcript', 'Transcript', 'record', 1, ['F-01', 'F-02', 'F-04', 'F-05'],
    'Who said what, and when.',
    ['The speaker’s name and a timestamp on every line.',
     'Bengali, English and mixed sentences in the same transcript.',
     'Highlighted words are the evidence behind a decision or an action item.',
     'Margin notes show what was captured from each line, written in English.'],
    ['meeting-summary', 'decision-detail']),

  S('decisions', 'Decisions', 'decisions', 1, ['F-04', 'F-07', 'F-09', 'F-11'],
    'One log of every decision, across all projects.',
    ['Every decision from every meeting, filtered by project.',
     'Status shows whether the client has confirmed, not replied yet, or asked for a change.',
     'A changed decision links its old and new versions.',
     'Every row opens the evidence behind it.'],
    ['decision-detail', 'decision-changes']),

  S('decision-detail', 'Decision and evidence', 'decisions', 3, ['F-15', 'F-09', 'F-06'],
    'One decision with the proof behind it.',
    ['The statement, the transcript reference and the audio clip are kept with the decision.',
     'The confirmation record shows who confirmed, when and how.',
     'After confirmation the evidence is locked and can be exported.',
     'The ticket created from this decision.'],
    ['meeting-transcript', 'decisions']),

  S('decision-changes', 'Decision changes', 'decisions', 2, ['F-11'],
    'An earlier decision compared with the one that replaced it.',
    ['Old and new decision side by side, with the changed words marked.',
     'Each version keeps its own evidence.',
     'People still building the old version are told at once, and their tickets are flagged.'],
    ['create-tickets', 'decisions']),

  S('action-items', 'Action items', 'actions', 1, ['F-05', 'F-06'],
    'Commitments from meetings, tracked until done.',
    ['Each item has a task, an assignee, a deadline, a source and a status.',
     'A new item waits for the project manager’s approval.',
     'An approved item becomes a ticket in the project’s own tool, and its status comes back.',
     'An overdue item is flagged and its owner is reminded.'],
    ['create-tickets', 'meeting-summary']),

  S('create-tickets', 'Create tickets', 'actions', 2, ['F-06'],
    'Turn approved decisions into tickets without retyping.',
    ['Tickets go to the CRO Dashboard by default. A project can use Trello or Jira instead.',
     'Each ticket carries the assignee, the deadline and a link back to the evidence.',
     'Existing tickets built on an old decision are flagged for an update.'],
    ['action-items']),

  S('ask-ai', 'Ask AI', 'ask', 2, ['F-12'],
    'Ask about any past meeting or decision.',
    ['Questions in plain language about past meetings and decisions.',
     'Every answer names the meeting and gives the transcript time.',
     'If something is not in the records, the AI says so.',
     'Answers only use projects the user is allowed to see.'],
    ['decision-detail', 'meeting-transcript']),

  S('projects', 'Projects', 'projects', 1, ['F-07'],
    'All projects, each with its meetings and decisions.',
    ['Meetings, decisions and action items are grouped by project.',
     'Each project shows which tool its tickets go to.',
     'People see only their projects. Private ones, such as hiring, are restricted.'],
    ['project-overview']),

  S('project-overview', 'Project overview', 'projects', 1, ['F-07'],
    'Everything about one project on one page.',
    ['One page per project, with everything from its meetings.',
     'Tabs lead to this project’s meetings, decisions, action items and contract.',
     'Scope alerts and opportunities for this project are shown here.'],
    ['contract-scope', 'decisions', 'scope-alert']),

  S('contract-scope', 'Contract and scope', 'projects', 2, ['F-10'],
    'The contract, and every client request checked against it.',
    ['The project manager uploads the contract, and the system reads its scope items.',
     'Each client request is checked against the contract.',
     'Out-of-scope requests become quotes, not free work.'],
    ['scope-alert']),

  S('scope-alert', 'Scope alert', 'projects', 2, ['F-10'],
    'A client request that is outside the contract.',
    ['The client’s request and the contract clause, side by side.',
     'The alert reached the project manager and the developer during the meeting.',
     'A suggested quote turns extra work into paid work.',
     'The project manager stays in control: quote it, mark it as in scope, or dismiss it.'],
    ['contract-scope', 'action-items']),

  S('opportunities', 'Opportunities', 'growth', 2, ['F-14'],
    'Possible new work that clients mentioned in meetings.',
    ['A passing remark becomes a tracked opportunity.',
     'The account director is told the same day, with the exact words.',
     'Status follows each opportunity from New to Won.'],
    ['proposals']),

  S('proposals', 'Proposals', 'growth', 3, ['F-13'],
    'Proposal drafts made from discovery calls.',
    ['Every discovery call can become a proposal draft.',
     'Hours and price come from our rate card and past projects.',
     'A person reviews and sends. The AI never sends anything by itself.'],
    ['proposal-draft']),

  S('proposal-draft', 'Proposal draft', 'growth', 3, ['F-13'],
    'Scope, hours and price drafted from one discovery call.',
    ['The client’s needs come from the call, each with its timestamp.',
     'Each line shows where its hours and price come from: the rate card or a similar past project.',
     'A person edits and approves before anything is sent.'],
    ['proposals', 'settings']),

  S('alerts', 'Alerts', 'admin', 2, ['F-05', 'F-10', 'F-11', 'F-14'],
    'Everything that needs attention, in one place.',
    ['One list for confirmations, changed decisions, scope alerts, opportunities and overdue items.',
     'Each alert goes to the right role automatically.',
     'Every alert links to its evidence.'],
    ['scope-alert', 'decision-changes', 'opportunities']),

  S('integrations', 'Integrations', 'admin', 1, ['F-01', 'F-06'],
    'The calendars, meeting platforms and project tools MeetIntelli connects to.',
    ['The calendar tells MeetIntelli which meetings to join.',
     'The notetaker joins Google Meet, Zoom or Microsoft Teams.',
     'Tickets go to the CRO Dashboard, Trello or Jira.'],
    ['settings']),

  S('settings', 'Settings', 'admin', 1, ['F-02', 'F-13', 'F-14'],
    'Languages, consent, approvals, alerts and the rate card.',
    ['The languages MeetIntelli listens for.',
     'Consent rules for recording.',
     'Who is told about each kind of alert.',
     'The rate card that proposal drafts and quotes are priced from.'],
    ['integrations']),
].map((s, i) => ({ ...s, n: i + 1, file: `prototype/${s.id}.html` }));

export const screenById = Object.fromEntries(screens.map(s => [s.id, s]));
export const featureById = Object.fromEntries(features.map(f => [f.id, f]));
export const screensFor = fid => screens.filter(s => s.feats.includes(fid));

// Integrity checks: fail the build early if the registry is inconsistent.
for (const f of features) {
  if (!screenById[f.screen]) throw new Error(`Feature ${f.id}: unknown screen ${f.screen}`);
  if (!screensFor(f.id).length) throw new Error(`Feature ${f.id} is not shown on any screen`);
}
for (const s of screens) {
  for (const f of s.feats) if (!featureById[f]) throw new Error(`Screen ${s.id}: unknown feature ${f}`);
  for (const nx of s.next) if (!screenById[nx]) throw new Error(`Screen ${s.id}: unknown next ${nx}`);
  if (!groups.find(g => g.id === s.group)) throw new Error(`Screen ${s.id}: unknown group ${s.group}`);
}
for (const st of flow) {
  if (!screenById[st.screen]) throw new Error(`Flow step ${st.n}: unknown screen ${st.screen}`);
  for (const k of ['sees', 'does', 'keeps']) if (!st[k]) throw new Error(`Flow step ${st.n}: "${k}" is missing`);
}
for (const p of problems) for (const f of p.feats) if (!featureById[f]) throw new Error(`Problem ${p.id}: unknown feature ${f}`);
for (const g of featureGroups) for (const f of g.feats) if (!featureById[f]) throw new Error(`Group ${g.id}: unknown feature ${f}`);
if (featureGroups.flatMap(g => g.feats).length !== features.length) throw new Error('featureGroups must cover each feature exactly once');
{
  const placed = tiers.flatMap(x => x.blocks.flatMap(b => b.feats));
  for (const f of placed) if (!featureById[f]) throw new Error(`Architecture: unknown feature ${f}`);
  for (const f of features) if (!placed.includes(f.id)) throw new Error(`Architecture: feature ${f.id} is not placed in any tier`);
  if (architecture.links.length !== tiers.length - 1) throw new Error('Architecture: one link text is needed between each pair of tiers');
}
for (const id of demoPath) if (!screenById[id]) throw new Error(`Demo path: unknown screen ${id}`);
