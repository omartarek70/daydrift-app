const site = {
  name: 'Daydrift',
  mark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M4 16.5c3.5 0 3.5-9 7-9s3.5 9 7 9"/><circle cx="18" cy="7" r="1.6"/></svg>',
  meta: {
    title: 'Daydrift — A calmer daily planner',
    description: 'Daydrift is a daily planner that plans three things, not thirty. Available on iOS, Android and the web, with a free tier that stays free.',
    home: 'Daily planner',
    about: 'About Daydrift',
    services: 'Features',
    work: 'How it works',
    pricing: 'Pricing',
    journal: 'Journal',
    faq: 'Help',
    contact: 'Contact',
    careers: 'Careers',
  },
  nav: [
    { label: 'Features', href: '/services' },
    { label: 'How it works', href: '/work' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Journal', href: '/journal' },
  ],
  headerCta: { label: 'Get Daydrift free', href: '/contact' },
  contact: { email: 'hello@daydrift.example', phone: '', address: 'Remote · Cairo', hours: 'Replies within two working days' },
  footer: {
    blurb: 'A daily planner for people who are tired of planners. Three priorities, a short list, and a day that ends.',
    columns: [
      { title: 'Product', links: [ { label: 'Features', href: '/services' }, { label: 'How it works', href: '/work' }, { label: 'Pricing', href: '/pricing' }, { label: 'Help', href: '/faq' } ] },
      { title: 'Company', links: [ { label: 'About', href: '/about' }, { label: 'Careers', href: '/careers' }, { label: 'Journal', href: '/journal' }, { label: 'Contact', href: '/contact' } ] },
      { title: 'Get the app', links: [ { label: 'iOS', href: '/contact' }, { label: 'Android', href: '/contact' }, { label: 'Web app', href: '/contact' } ] },
    ],
    legal: '© 2026 Daydrift. Demonstration website.',
    note: 'A fictional product built as a frontend showcase.',
  },
  pages: {
    home: [
      { type: 'hero', scene: 'planner', variant: 'split', eyebrow: 'A daily planner that ends', title: 'Plan three things. Do them. Stop.', sub: 'Daydrift is a planner with a hard limit: three priorities a day, a short list, and a finish line. Free on iOS, Android and the web.', image: '/images/daydrift-hero.jpg', imageAlt: 'Desk with a notebook and a phone', actions: [ { label: 'Get it free', href: '/pricing' }, { label: 'See how it works', href: '/work', style: 'ghost' } ], meta: ['iOS · Android · Web', 'Free tier', 'No ads'] },
      { type: 'stats', items: [ { value: '3', label: 'Priorities a day' }, { value: '18 min', label: 'Average planning time' }, { value: '4.8', label: 'App Store rating' }, { value: '61k', label: 'Daily users' } ] },
      { type: 'cards', eyebrow: 'Features', title: 'Four things, done properly.', text: 'Daydrift does not try to be a project manager, a note app and a calendar. It is a planner, and it is good at one thing.', action: { label: 'All features', href: '/services' }, cols: 4, items: [
        { num: '01', title: 'Three priorities', text: 'You cannot add a fourth. The limit is the feature.', href: '/services/three-priorities' },
        { num: '02', title: 'A short list', text: 'Everything else goes in a list that resets each morning, not a backlog that grows.', href: '/services/short-list' },
        { num: '03', title: 'A day that ends', text: 'A closing ritual at a time you choose, with a note on how the day went.', href: '/services/closing' },
        { num: '04', title: 'A weekly look back', text: 'Five minutes on Sunday: what got done, what drifted, what to drop.', href: '/services/weekly-review' },
      ] },
      { type: 'split', eyebrow: 'Why it exists', title: 'Most planners are a second job.', body: ['We built Daydrift after trying every productivity system and spending more time maintaining the system than doing the work.', 'So there is no tagging, no nesting, no custom fields. Three priorities, one list, one closing note. If you want to plan a quarter, this is not the app.'], bullets: ['No tags, no nesting, no custom fields', 'Works offline', 'No ads, no data selling', 'Export everything, any time'], image: '/images/daydrift-phone.jpg', imageAlt: 'Phone showing the planner', reverse: true },
      { type: 'gallery', eyebrow: 'In use', title: 'Small screens, quiet design.', items: [ { src: '/images/daydrift-phone.jpg', alt: 'Planner on a phone', span: 6 }, { src: '/images/daydrift-still.jpg', alt: 'Notebook and a cup', span: 6 } ] },
      { type: 'steps', eyebrow: 'A day with Daydrift', title: 'Morning, middle, evening.', items: [
        { title: 'Morning: three lines', text: 'Open the app, write three things that would make the day count. It takes about ninety seconds.' },
        { title: 'Middle: one thing at a time', text: 'The app shows one priority at a time, with a timer if you want it. No dashboard to fiddle with.' },
        { title: 'Evening: close the day', text: 'A short prompt: what got done, what moved to tomorrow, one line about how it felt.' },
        { title: 'Sunday: five minutes back', text: 'A weekly view of what you actually did, not what you planned. It is usually more than you think.' },
      ] },
      { type: 'statement', quote: 'The plan is not the work.', cite: 'Daydrift, on the first screen' },
      { type: 'cta', title: 'Try it for a week.', text: 'The free tier is not a trial. Three priorities, one list, unlimited days.', actions: [ { label: 'Get Daydrift free', href: '/pricing' } ] },
    ],
    about: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'About' } ], title: 'Two people and a very small app.', text: 'Daydrift is made by a designer and an engineer who kept rebuilding their own planners and decided to stop.' },
      { type: 'split', eyebrow: 'The story', title: 'Built to be finished.', body: ['The first version was a spreadsheet with three rows and a date. It worked better than the six apps it replaced, which told us something about the category.', 'We launched in 2023 with one screen. It still has one screen.'], bullets: ['Founded 2023', 'Two full-time people', '61,000 daily users', 'Profitable, no funding'], image: '/images/daydrift-studio.jpg', imageAlt: 'Two people working at a table' },
      { type: 'cards', eyebrow: 'Principles', title: 'What we will not add.', cols: 2, items: [
        { num: '01', title: 'No collaboration.', text: 'Daydrift is for one person planning their own day. Shared boards are a different product.' },
        { num: '02', title: 'No streaks.', text: 'A streak punishes you for taking a Sunday off. We do not keep them.' },
        { num: '03', title: 'No AI suggestions.', text: 'Your day is not a prompt. The app does not guess what you should do.' },
        { num: '04', title: 'No ads, ever.', text: 'The paid tier funds the free one. That is the whole business model.' },
      ] },
      { type: 'index', eyebrow: 'Timeline', title: 'Three years.', items: [
        { title: '2023 — First version', meta: 'One screen, iOS only', href: '/about' },
        { title: '2024 — Web app', meta: 'Same app, any browser', href: '/about' },
        { title: '2025 — Weekly review', meta: 'The feature users asked for most', href: '/services/weekly-review' },
        { title: '2026 — 61,000 daily users', meta: 'Still two people', href: '/about' },
      ] },
      { type: 'cta', title: 'Questions about how it works?', text: 'We answer email ourselves, usually within two days.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ],
    services: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Features' } ], title: 'Features', text: 'Four features, each with its own page. There are no others, and there will not be many more.' },
      { type: 'faq', eyebrow: 'Common questions', title: 'Before you download.', items: [
        { q: 'Does it sync between devices?', a: 'Yes, on the paid tier. The free tier is per device, with export.' },
        { q: 'Can I use it offline?', a: 'Yes. Everything is local-first and syncs when you are back online.' },
        { q: 'What happens to my data if I stop paying?', a: 'It stays readable and exportable. You lose sync and the weekly review, not your history.' },
      ] },
      { type: 'cta', title: 'See it in a week of use.', text: 'The free tier is enough to know whether it fits.', actions: [ { label: 'Get it free', href: '/pricing' } ] },
    ],
    work: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'How it works' } ], title: 'How it works', text: 'Three screens: morning, day, evening. Here is what each one does, and why it is that short.' },
      { type: 'cta', title: 'Ready to try it?', text: 'Free on iOS, Android and the web.', actions: [ { label: 'Get Daydrift', href: '/pricing' } ] },
    ],
    pricing: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Pricing' } ], title: 'Pricing', text: 'Free forever for one device. Paid for sync and the weekly review. No per-seat pricing, no annual lock-in you cannot leave.' },
      { type: 'pricing', eyebrow: 'Two tiers', title: 'One price, one upgrade.', text: 'Prices in US dollars, billed monthly or yearly. Cancel any time from the app.', items: [
        { name: 'Free', price: '$0', unit: 'forever', text: 'The whole planner, on one device.', features: ['Three priorities a day', 'Short list', 'Closing ritual', 'Offline use', 'Export to Markdown'], cta: 'Download' },
        { name: 'Daydrift Plus', price: '$4', unit: 'per month', text: 'For more than one device.', features: ['Everything in Free', 'Sync across devices', 'Weekly review', 'Calendar read-only view', 'Yearly archive'], featured: true, cta: 'Start free trial' },
        { name: 'Student', price: '$2', unit: 'per month', text: 'Half price, verified by email.', features: ['Everything in Plus', 'Verified with a school address', 'Cancel any time'], cta: 'Apply' },
      ] },
      { type: 'table', eyebrow: 'Compare', title: 'What is in which.', head: ['Feature', 'Free', 'Plus'], rows: [
        ['Three priorities', 'Yes', 'Yes'],
        ['Short list', 'Yes', 'Yes'],
        ['Closing ritual', 'Yes', 'Yes'],
        ['Sync across devices', '—', 'Yes'],
        ['Weekly review', '—', 'Yes'],
        ['Calendar read-only', '—', 'Yes'],
        ['Export', 'Markdown', 'Markdown + JSON'],
      ] },
      { type: 'faq', eyebrow: 'Billing', title: 'Money questions.', items: [
        { q: 'Is the free tier a trial?', a: 'No. It is the planner, permanently, on one device.' },
        { q: 'Can I cancel?', a: 'Yes, in two taps in the app. Your data stays and remains exportable.' },
        { q: 'Do you offer refunds?', a: 'Within fourteen days, no questions. After that, cancel and keep access until the period ends.' },
      ] },
      { type: 'cta', title: 'Start with the free tier.', text: 'If you use it for a month, you will know whether you want sync.', actions: [ { label: 'Get it free', href: '/contact' } ] },
    ],
    journal: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal' } ], title: 'Journal', text: 'Notes on planning, focus and why most productivity advice makes people worse at their jobs.' },
      { type: 'cta', title: 'One letter a month.', text: 'Short, and never about a new feature you did not ask for.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ],
    faq: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Help' } ], title: 'Help', text: 'The questions we get most. If yours is not here, email us and a person answers.' },
      { type: 'faq', eyebrow: 'Using Daydrift', title: 'Day to day.', items: [
        { q: 'What if I finish my three priorities early?', a: 'The app asks whether you want to add one more. It is a deliberate speed bump, not a limit for its own sake.' },
        { q: 'What happens to unfinished priorities?', a: 'At closing, they move to tomorrow or back to the list. They do not pile up silently.' },
        { q: 'Can I plan a week ahead?', a: 'You can write a note for tomorrow. There is no weekly board, on purpose.' },
        { q: 'Is there a desktop app?', a: 'The web app installs as a PWA on desktop. There is no separate desktop build.' },
      ] },
      { type: 'faq', eyebrow: 'Data and privacy', title: 'Your data.', items: [
        { q: 'Do you sell data?', a: 'No. There are no ads and no analytics beyond anonymous crash reports you can turn off.' },
        { q: 'Can I export everything?', a: 'Yes, Markdown on free, Markdown and JSON on Plus, any time, no email required.' },
        { q: 'Where is data stored?', a: 'On your device first, then encrypted in transit and at rest if you sync.' },
      ] },
      { type: 'cta', title: 'Still stuck?', text: 'Email us. Two people read it, and one of them wrote the app.', actions: [ { label: 'Contact support', href: '/contact' } ] },
    ],
    contact: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Contact' } ], title: 'Get Daydrift.', text: 'Download links, or write to us if you have a question before you start.' },
      { type: 'form', eyebrow: 'Contact', title: 'Write to the two of us.', body: ['Support, feedback, or a question about the paid tier. We answer within two working days.', 'If you are reporting a bug, tell us the device and what you expected to happen.'], details: [
        { label: 'Email', value: 'hello@daydrift.example' },
        { label: 'Support hours', value: 'Sunday to Thursday, 10:00 – 18:00 EET' },
        { label: 'Downloads', value: 'iOS App Store, Google Play, web app' },
      ], fields: { label: 'Topic', options: ['Support', 'Billing', 'Feedback', 'Press', 'Something else'] } },
      { type: 'info', items: [
        { label: 'Free', lines: ['iOS, Android, web', 'One device', 'No account needed'] },
        { label: 'Plus', lines: ['Sync across devices', 'Weekly review', '$4 a month'] },
        { label: 'Response', lines: ['Two working days', 'Bug reports sooner'] },
      ] },
    ],
    careers: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Careers' } ], title: 'Careers', text: 'Two people, no plans to become twenty. We hire when a specific job needs a person.' },
      { type: 'split', eyebrow: 'Working here', title: 'Small team, long attention spans.', body: ['There is no standup, no sprint ceremony and no roadmap review. There is a list of things that need doing and two people doing them.', 'We work four and a half days and we do not answer messages on Friday.'], bullets: ['Four and a half day week', 'Fully remote', 'No on-call', 'Profit share, not options'], image: '/images/daydrift-paper.jpg', imageAlt: 'Paper and linen on a desk' },
      { type: 'cards', eyebrow: 'Open roles', title: 'One position.', cols: 2, items: [
        { num: 'Contract', title: 'iOS engineer, part time', text: 'Swift, a small codebase, and the willingness to leave features out. Two days a week to start.', href: '/contact', cta: 'Apply' },
      ] },
      { type: 'cta', title: 'No role that fits?', text: 'Write anyway, with something you have built.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ],
  },
  services: [
    { slug: 'three-priorities', title: 'Three priorities', summary: 'The hard limit that makes the app work.', cardImage: '/images/daydrift-phone.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Features', href: '/services' }, { label: 'Three priorities' } ], title: 'Three priorities', text: 'You can write three things a day. The fourth one is refused, and that refusal is the product.' },
      { type: 'split', eyebrow: 'The feature', title: 'A limit you cannot argue with.', body: ['Every task app lets you add one more. Daydrift does not, because the list is where days go to die.', 'If you finish early, the app offers a fourth at the end of the day, deliberately, so the limit means something.'], bullets: ['Three per day, enforced', 'Reorder by dragging', 'Carry over at closing, not silently', 'No priority tags or scores'], image: '/images/daydrift-phone.jpg', imageAlt: 'Three priorities on a phone' },
      { type: 'table', eyebrow: 'Details', title: 'How it behaves.', head: ['', 'Detail'], rows: [ ['Limit', 'Three per day'], ['Carry-over', 'At closing, by choice'], ['Reorder', 'Drag, any time'], ['History', 'Kept, searchable'], ['Tier', 'Free and Plus'] ] },
      { type: 'cta', title: 'Try the limit for a week.', text: 'It is uncomfortable on day two and useful by day five.', actions: [ { label: 'Get it free', href: '/pricing' } ] },
    ] },
    { slug: 'short-list', title: 'Short list', summary: 'Everything that is not a priority, in one place that resets.', cardImage: '/images/daydrift-still.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Features', href: '/services' }, { label: 'Short list' } ], title: 'Short list', text: 'A single list for everything else, reviewed each morning, reset each week.' },
      { type: 'split', eyebrow: 'The feature', title: 'Not a backlog.', body: ['A backlog is a promise you made to yourself and broke. The short list is a place to put things without committing to them.', 'Anything that sits for three weeks gets a prompt: do it, drop it, or make it a priority.'], bullets: ['One list, no nesting', 'Three-week prompt', 'Swipe to drop', 'Searchable'], image: '/images/daydrift-still.jpg', imageAlt: 'Notebook and a cup' },
      { type: 'table', eyebrow: 'Details', title: 'How it behaves.', head: ['', 'Detail'], rows: [ ['Structure', 'Flat list'], ['Prompt', 'After 21 days'], ['Actions', 'Do, drop, promote'], ['Tier', 'Free and Plus'] ] },
      { type: 'cta', title: 'Empty the list.', text: 'Most people cut a third of it in the first week.', actions: [ { label: 'Get it free', href: '/pricing' } ] },
    ] },
    { slug: 'closing', title: 'A day that ends', summary: 'A closing ritual at a time you choose.', cardImage: '/images/daydrift-paper.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Features', href: '/services' }, { label: 'Closing' } ], title: 'A day that ends', text: 'At a time you set, the app asks three questions and then stops working until tomorrow.' },
      { type: 'split', eyebrow: 'The feature', title: 'A finish line, not a notification.', body: ['Notifications are easy to ignore. A closing screen is a decision: the day is over, and anything unfinished moves deliberately.', 'The three questions take about a minute: what got done, what moves, one line on how it felt.'], bullets: ['Time you choose', 'Three prompts, one minute', 'Moves unfinished items by choice', 'A line a day, kept as a log'], image: '/images/daydrift-paper.jpg', imageAlt: 'Paper and linen' },
      { type: 'table', eyebrow: 'Details', title: 'How it behaves.', head: ['', 'Detail'], rows: [ ['Trigger', 'A time you set'], ['Prompts', 'Three'], ['Log', 'One line per day'], ['Tier', 'Free and Plus'] ] },
      { type: 'cta', title: 'End the day properly.', text: 'It is the feature people say changed how they sleep.', actions: [ { label: 'Get it free', href: '/pricing' } ] },
    ] },
    { slug: 'weekly-review', title: 'Weekly review', summary: 'Five minutes on Sunday: what got done, what drifted, what to drop.', cardImage: '/images/daydrift-studio.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Features', href: '/services' }, { label: 'Weekly review' } ], title: 'Weekly review', text: 'A five-minute look back at what you actually did, not what you planned.' },
      { type: 'split', eyebrow: 'The feature', title: 'The number is usually better than you think.', body: ['The review counts completed priorities, not open ones, and shows the week as a single column. Most people underestimate their week by a third.', 'Then one question: what will you drop next week?'], bullets: ['Completed work, not planned work', 'One screen, five minutes', 'Drop prompt', 'Yearly archive on Plus'], image: '/images/daydrift-studio.jpg', imageAlt: 'Two people at a table' },
      { type: 'table', eyebrow: 'Details', title: 'How it behaves.', head: ['', 'Detail'], rows: [ ['When', 'Sunday, or a day you set'], ['Length', 'About five minutes'], ['Shows', 'Completed priorities, dropped items'], ['Tier', 'Plus'] ] },
      { type: 'cta', title: 'Try Plus for a month.', text: 'The weekly review is the reason most people upgrade.', actions: [ { label: 'See pricing', href: '/pricing' } ] },
    ] },
  ],
  work: [
    { slug: 'one-screen', title: 'Why the app has one screen', summary: 'Every feature we removed, and what happened when we did.', cardImage: '/images/daydrift-phone.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'How it works', href: '/work' }, { label: 'One screen' } ], title: 'Why the app has one screen', text: 'The first build had eleven screens. The current one has three states of the same screen.' },
      { type: 'gallery', items: [ { src: '/images/daydrift-phone.jpg', alt: 'The planner screen', span: 12 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'What we removed' }, { type: 'ul', items: ['Projects: nobody used them for fewer than three tasks.', 'Tags: they became a second filing system.', 'A calendar view: the calendar already exists.', 'Streaks: they punished rest.', 'A statistics dashboard: it made people plan more and do less.'] }, { type: 'h2', text: 'What happened' }, { type: 'p', text: 'Retention went up. The app got faster to open, which matters more than any feature: the median session is 40 seconds in the morning.' }, { type: 'h2', text: 'The rule now' }, { type: 'p', text: 'A new feature has to replace something. If it cannot, it waits.' } ] },
      { type: 'cta', title: 'See the result.', text: 'Free to download, three priorities a day.', actions: [ { label: 'Get Daydrift', href: '/pricing' } ] },
    ] },
    { slug: 'local-first', title: 'Local-first, and why it matters', summary: 'The app works on a plane, in a lift and when our servers are down.', cardImage: '/images/daydrift-still.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'How it works', href: '/work' }, { label: 'Local-first' } ], title: 'Local-first, and why it matters', text: 'Your day is written to the device first. Sync is a convenience, not a dependency.' },
      { type: 'gallery', items: [ { src: '/images/daydrift-still.jpg', alt: 'Desk detail', span: 12 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'The design' }, { type: 'p', text: 'Every write goes to a local database immediately and queues for sync. If sync fails, nothing is lost and nothing blocks.' }, { type: 'h2', text: 'The trade-off' }, { type: 'p', text: 'Conflicts are possible if you edit on two devices offline. We resolve them by keeping both versions and asking, which is slower than a server-authoritative design and much more forgiving.' }, { type: 'h2', text: 'The benefit' }, { type: 'p', text: 'Opening the app takes under 200 ms on a five-year-old phone, because there is no network in the path.' } ] },
      { type: 'cta', title: 'Fast on purpose.', text: 'Download it and open it on the worst phone you own.', actions: [ { label: 'Get it free', href: '/pricing' } ] },
    ] },
    { slug: 'no-streaks', title: 'We do not do streaks', summary: 'Why a planner should not punish a Sunday off.', cardImage: '/images/daydrift-paper.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'How it works', href: '/work' }, { label: 'No streaks' } ], title: 'We do not do streaks', text: 'The most requested feature we have refused for three years.' },
      { type: 'gallery', items: [ { src: '/images/daydrift-paper.jpg', alt: 'Paper texture', span: 12 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'The request' }, { type: 'p', text: 'People want a streak because streaks work. They also make rest feel like failure, which is the opposite of what a planner should do.' }, { type: 'h2', text: 'What we show instead' }, { type: 'p', text: 'A simple count of closed days in the last thirty. It goes down if you take a week off, and it does not scold you.' }, { type: 'h2', text: 'The result' }, { type: 'p', text: 'Some people leave over it. The ones who stay tend to stay for years.' } ] },
      { type: 'cta', title: 'A planner without guilt.', text: 'Free tier, no streaks, no notifications after closing.', actions: [ { label: 'Get it free', href: '/pricing' } ] },
    ] },
  ],
  posts: [
    { slug: 'planning-is-not-working', title: 'Planning is not working', date: '20 November 2026', excerpt: 'The productivity industry sells the feeling of progress. The feeling is cheap and the work is not.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Planning' } ], title: 'Planning is not working', text: 'By the Daydrift team · 20 November 2026 · 4 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'There is a specific pleasure in organising work: colour-coding, tagging, moving cards. It feels like progress because it is effortful and tidy.' }, { type: 'h2', text: 'The tell' }, { type: 'p', text: 'If your system needs more than two minutes a day of maintenance, you are maintaining a system rather than doing the work it describes.' }, { type: 'h2', text: 'The fix' }, { type: 'p', text: 'Fewer containers. Three priorities, one list, one closing note. Everything else is a decision you are avoiding.' }, { type: 'quote', text: 'A planner is a tool. If you are proud of it, you are probably not using it.' } ] },
      { type: 'cta', title: 'Try the smaller version.', text: 'Three priorities, free, forever.', actions: [ { label: 'Get Daydrift', href: '/pricing' } ] },
    ] },
    { slug: 'the-two-minute-morning', title: 'The two-minute morning', date: '8 October 2026', excerpt: 'What our users actually do in the first ninety seconds of the day, from anonymised session data.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Morning' } ], title: 'The two-minute morning', text: 'By the Daydrift team · 8 October 2026 · 3 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'The median morning session is 94 seconds. Most people write three priorities, reorder once, and close the app.' }, { type: 'h2', text: 'What the long sessions look like' }, { type: 'p', text: 'Sessions over five minutes correlate with fewer completed priorities that day. Planning is a substitute for starting.' }, { type: 'h2', text: 'What we changed' }, { type: 'p', text: 'We removed the note field from the morning screen. Writing a paragraph about the day made people less likely to begin it.' } ] },
      { type: 'cta', title: 'Ninety seconds is the goal.', text: 'Try it tomorrow morning.', actions: [ { label: 'Get it free', href: '/pricing' } ] },
    ] },
    { slug: 'why-we-charge', title: 'Why we charge, and what it buys', date: '14 September 2026', excerpt: 'No ads, no data sales, no funding. The paid tier is the whole business model, and here is the arithmetic.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Charging' } ], title: 'Why we charge, and what it buys', text: 'By the Daydrift team · 14 September 2026 · 5 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'Daydrift is profitable with two people, 61,000 daily users and no investment. The arithmetic is boring and worth publishing.' }, { type: 'h2', text: 'The numbers' }, { type: 'ul', items: ['About 4% of free users convert to Plus.', 'Server costs are roughly $0.06 per paying user per month.', 'Support is about six hours a week for both of us.', 'Everything else is salaries, which are the two of us.'] }, { type: 'h2', text: 'What it buys you' }, { type: 'p', text: 'No ads, no analytics on your writing, no roadmap shaped by an investor. The product can stay small.' } ] },
      { type: 'cta', title: 'Free tier stays free.', text: 'Pay only if you want sync and the weekly review.', actions: [ { label: 'See pricing', href: '/pricing' } ] },
    ] },
  ],
};

export default site;
