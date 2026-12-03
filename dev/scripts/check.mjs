import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const pages = {
  '/': {
    file: 'index.html',
    title: "TJ Bredemeyer · Run it like you're selling it.",
    description:
      'TJ Bredemeyer runs Teicor, an outsourced finance and accounting firm for CPG brands. Clean numbers. Hard work. Big exit.',
    required: [
      "Run it like",
      "selling it.",
      'Clean numbers. Hard work. Big exit.',
      "I'm TJ Bredemeyer. I've led venture-backed consumer companies through raises, brand sales, and multi-company rollups.",
      'Who I work with',
      'Venture-backed founders getting ready for the next raise',
      'Brands scaling into retail whose cash is getting tight',
      'New brands launching and growing fast, DTC included',
      'Book me to speak',
      'Cash across Shopify, Amazon, and retail',
      "Run it like you're selling it",
      'Getting ready for the next raise',
      'See topics and bios',
      'Net 90 Payment Terms Are a Loan to the Retailer',
      'Fund Your First Retail PO With a 13 Week Cash Flow',
      'Why Trade Deductions From a 10% MCB Are Not 10% of the Case Price',
      'All writing',
      "If that's where you're headed, let's talk.",
      'Read more about TJ',
      'Book a call',
      'application/ld+json',
    ],
    canonical: 'https://tjbredemeyer.com/',
  },
  '/about': {
    file: 'about/index.html',
    title: 'About TJ Bredemeyer',
    description:
      'TJ Bredemeyer is the founder and CEO of Teicor. He has led venture-backed consumer companies through raises, brand sales, and multi-company rollups.',
    required: [
      "I'm TJ Bredemeyer, founder and CEO of Teicor.",
      'Outsourced finance and accounting for CPG brands.',
      "I've spent my career building consumer companies, not just advising them.",
      'For introductions',
      'Visit teicor.com',
      "He's not an advisor who watches from the sidelines.",
      'application/ld+json',
    ],
    canonical: 'https://tjbredemeyer.com/about',
  },
  '/speaking': {
    file: 'speaking/index.html',
    title: 'Book TJ Bredemeyer to speak',
    description:
      "Book TJ Bredemeyer for podcasts, panels, and commentary on cash, capital, and running a CPG brand like you're selling it.",
    required: [
      'Book TJ to speak',
      'Ask me on',
      'Email me',
      'Cash across Shopify, Amazon, and retail',
      "You cannot run a brand on one channel's cash picture.",
      'What exit-ready looks like from day one.',
      'What a venture-backed CPG founder needs in the books before the next round',
      'Bios for hosts',
      'The speaker one-sheet is in the works.',
      'Talks, podcasts, and interviews will be listed here as they happen.',
      'Have me on',
    ],
    canonical: 'https://tjbredemeyer.com/speaking',
  },
  '/writing': {
    file: 'writing/index.html',
    title: 'Writing by TJ Bredemeyer',
    description:
      'Writing by TJ Bredemeyer on cash, margin, and capital for CPG founders, plus bylines as they are published.',
    required: [
      'Bylines will be listed here as they are published.',
      'Gross-to-Net Without the Distributor Mythology',
      'Contribution Margin After Ads: When CAC, Churn, and Shipping Break Growth',
      'Q4 Load-In Cash: How CPG Brands Protect Margins When Inventory Hits Before Revenue',
      'Inventory Management in CPG: Fix Cash Pressure as You Scale',
      'How to Budget for Customer Acquisition Cost (CAC)',
      '5 Ways Your Profit and Loss Statement Is Lying to You',
      'For a contributed piece or a quote on CPG finance',
      'Email me',
      'https://teicor.com/blog/why-your-profit-and-loss-statement-is-probably-lying-to-you',
    ],
    canonical: 'https://tjbredemeyer.com/writing',
  },
  '/contact': {
    file: 'contact/index.html',
    title: 'Contact TJ Bredemeyer',
    description: 'Book time with TJ Bredemeyer, or email him to book a podcast, panel, or commentary.',
    required: [
      "Let's talk",
      'For founders',
      'For hosts and editors',
      'Topics and bios',
      'Book a call',
      'Email me',
      'linkedin.com/in/tjbredemeyer',
      '@tjbredemeyer',
      'Direct',
    ],
    canonical: 'https://tjbredemeyer.com/contact',
  },
};

const forbidden = [
  'BBE Energy',
  'Performance Bookkeeping',
  'PartyBear',
  'Ashton',
  'Brock',
  'Tampa',
  'intro.co',
  'Web3',
  'executedseamless',
  '$200M',
  '7x venture',
  '3x acquisitions',
  '5x funding',
  'Retailer terms',
  'AI for operators',
  'Download the one-sheet',
  'golden doodle',
  '\u2014',
  '\u2013',
];

let failed = 0;

function fail(message) {
  failed += 1;
  console.error(`FAIL ${message}`);
}

function decode(html) {
  return html
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"');
}

for (const [route, spec] of Object.entries(pages)) {
  const file = path.join(dist, spec.file);
  if (!fs.existsSync(file)) {
    fail(`${route} missing ${spec.file}`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const text = decode(html);
  const title = html.match(/<title>([^<]*)<\/title>/);
  if (!title || title[1] !== spec.title) {
    fail(`${route} title ${title ? title[1] : 'missing'}`);
  }
  if (!html.includes(`content="${spec.description}"`)) {
    fail(`${route} meta description missing`);
  }
  if (!html.includes(`rel="canonical" href="${spec.canonical}"`)) {
    fail(`${route} canonical missing`);
  }
  if (!html.includes('property="og:title"') || !html.includes('name="twitter:card"')) {
    fail(`${route} social tags missing`);
  }
  if (!html.includes('<h1')) fail(`${route} has no h1`);
  if (html.includes('<div id="root"></div>') || html.includes('__APP_HTML__')) {
    fail(`${route} root is empty`);
  }
  const root = html.slice(html.indexOf('<div id="root"'), html.indexOf('</body>'));
  if (root.length < 500) fail(`${route} body copy looks empty`);
  if (!html.includes('assets/') || !html.includes('.css')) fail(`${route} missing built assets`);
  if (!text.includes('Outsourced finance and accounting for CPG brands.')) {
    fail(`${route} missing the plain line`);
  }
  for (const phrase of spec.required) {
    if (!text.includes(phrase)) fail(`${route} missing phrase: ${phrase}`);
  }
  for (const phrase of forbidden) {
    if (text.includes(phrase)) fail(`${route} contains forbidden: ${phrase}`);
  }
  if (route !== '/about' && route !== '/') {
    if (html.includes('application/ld+json')) fail(`${route} should not include Person schema`);
  }
}

const speaking = fs.readFileSync(path.join(dist, 'speaking/index.html'), 'utf8');
if (/download=/i.test(speaking) || /Download the one-sheet/.test(speaking)) {
  fail('speaking page has a download control');
}

for (const file of ['robots.txt', 'sitemap.xml', 'favicon.png', 'og.png', 'photos/hero-1280.webp', 'photos/headshot.jpg']) {
  if (!fs.existsSync(path.join(dist, file))) fail(`dist missing ${file}`);
}

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
for (const loc of [
  'https://tjbredemeyer.com/',
  'https://tjbredemeyer.com/about',
  'https://tjbredemeyer.com/speaking',
  'https://tjbredemeyer.com/writing',
  'https://tjbredemeyer.com/contact',
]) {
  if (!sitemap.includes(loc)) fail(`sitemap missing ${loc}`);
}

const secretNeedles = [
  'tj@teicor.com',
  'teicor.com?subject',
  'meetings.hubspot.com',
  'one-on-one',
  '3109059591',
  '310) 905',
  '905-9591',
];

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

for (const file of walk(dist)) {
  if (file.endsWith('.webp') || file.endsWith('.png') || file.endsWith('.jpg')) continue;
  const body = fs.readFileSync(file);
  const text = body.toString('utf8');
  for (const needle of secretNeedles) {
    if (text.includes(needle)) fail(`${path.relative(dist, file)} contains ${needle}`);
  }
}

if (failed) {
  console.error(`${failed} check(s) failed`);
  process.exit(1);
}
console.log('html checks passed');
