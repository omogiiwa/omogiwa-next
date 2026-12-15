// app/receipt/layout.js

export const metadata = {
  title: 'OPay Transaction Receipt',
  description: '', // intentionally empty — no snippet to leak
  robots: {
    index: false,
    follow: false,
    nocache: true,
    nosnippet: true,
    noimageindex: true,
    noarchive: true,
    notranslate: true,
    'max-snippet': -1,
    'max-image-preview': 'none',
    'max-video-preview': -1,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      noarchive: true,
      nosnippet: true,
      'max-snippet': -1,
      'max-image-preview': 'none',
      'max-video-preview': -1,
    },
  },
  referrer: 'no-referrer',
  other: {
    // Extra meta tags for non-Google crawlers that ignore the robots meta
    'googlebot-news': 'noindex, nofollow',
    'bingbot': 'noindex, nofollow, noarchive',
    'yandex': 'noindex, nofollow',
    'slurp': 'noindex, nofollow', // Yahoo
    'duckduckbot': 'noindex, nofollow',
    'baiduspider': 'noindex, nofollow',
    'msnbot': 'noindex, nofollow',
    'ia_archiver': 'noindex, nofollow', // Wayback Machine / Alexa
    'archive.org_bot': 'noindex, nofollow',
    'CCBot': 'noindex, nofollow', // Common Crawl (used by AI trainers)
    'GPTBot': 'noindex, nofollow', // OpenAI
    'ChatGPT-User': 'noindex, nofollow',
    'Google-Extended': 'noindex, nofollow', // Gemini / Bard training
    'anthropic-ai': 'noindex, nofollow', // Claude
    'ClaudeBot': 'noindex, nofollow',
    'Claude-Web': 'noindex, nofollow',
    'cohere-ai': 'noindex, nofollow',
    'PerplexityBot': 'noindex, nofollow',
    'Applebot-Extended': 'noindex, nofollow',
    'FacebookBot': 'noindex, nofollow',
    'meta-externalagent': 'noindex, nofollow',
  },
  openGraph: {
    title: 'OPay Transaction Receipt',
    description: '',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'OPay Transaction Receipt',
    description: '',
  },
  icons: {
    icon: [],
    shortcut: [],
    apple: [],
  },
};

export default function ReceiptLayout({ children }) {
  return children;
}