import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://payapi.market';
const SITE_NAME = 'PayAPI Market';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

// ---- Per-page configs — titles ≤60 chars, descriptions ≤160 chars ----
export const PAGE_SEO = {
  home: {
    title: "PayAPI Market — The UK's x402 marketplace for AI agents",
    description: "The UK's x402 API marketplace for AI agents. 22+ live APIs across property, finance and data. Pay per request in USDC on Base. Free to list — keep 97%.",
    path: '/',
    keywords: 'PayAPI Market, UK property data API, Companies House API, x402 protocol, AI agent API marketplace, MCP API directory, USDC API payments, pay per request API',
  },
  marketplace: {
    title: 'API Marketplace for AI Agents | PayAPI Market',
    description: 'Browse 22+ pay-per-call APIs on PayAPI Market. Property, finance, data and tools. AI agents pay per USDC request via x402. No subscriptions, no API keys.',
    path: '/marketplace',
    keywords: 'API marketplace, x402 APIs, AI agent tools, MCP APIs, USDC payments, pay per request API',
  },
  about: {
    title: 'About PayAPI Market | x402 API Directory',
    description: 'PayAPI Market lets API providers earn USDC per request from AI agents. No API keys, no subscriptions. Free to list. Built on x402 for the agent economy.',
    path: '/about',
    keywords: 'about PayAPI Market, x402 API directory, API monetisation, agent economy',
  },
  pricing: {
    title: 'API Marketplace Pricing | PayAPI Market',
    description: 'Free to list on PayAPI Market. 3% fee on free plan, keep 97%. Featured at $49/mo: gold badge, first placement, 2.5% fee. No buyer subscriptions.',
    path: '/pricing',
    keywords: 'API marketplace pricing, x402 fees, API monetisation pricing, Featured listing',
  },
  calculator: {
    title: 'API Revenue Calculator | PayAPI Market',
    description: 'Estimate monthly earnings from listing your API on PayAPI Market. Adjust endpoints, call volume and price per request to see your revenue and ROI.',
    path: '/calculator',
    keywords: 'API revenue calculator, x402 earnings, API monetisation calculator',
  },
  docs: {
    title: 'Docs: x402 API Integration | PayAPI Market',
    description: 'Technical docs for listing APIs, connecting AI agents via MCP, and accepting per-request USDC payments with the x402 protocol on PayAPI Market.',
    path: '/docs',
    keywords: 'x402 docs, MCP docs, API marketplace documentation',
  },
  blog: {
    title: 'Blog | x402, AI Agents and API Monetisation',
    description: 'Guides on x402 protocol, AI agent economics, API monetisation and building on PayAPI Market. Written by Chet Parker, founder.',
    path: '/blog',
    keywords: 'x402 blog, AI agent economy, API monetisation blog, PayAPI Market blog',
  },
};

// ---- FAQ schema (6 canonical questions) ----
export const FAQ_QUESTIONS = [
  {
    q: 'What is PayAPI Market?',
    a: 'PayAPI Market is a pay-per-call API marketplace built on the x402 payment protocol, designed for AI agents to discover and pay for APIs autonomously using USDC on Base. Providers list APIs once; agents discover and pay per request with no API keys, no accounts, and no monthly subscriptions.',
  },
  {
    q: 'What is the x402 protocol?',
    a: 'x402 is an open payment protocol that revives HTTP 402 Payment Required. When an AI agent calls an x402-enabled endpoint, the server responds with a signed payment requirement; the agent signs a USDC transfer and retries. Settlement happens on-chain (Base by default) in under a second, with no accounts, API keys or OAuth flows.',
  },
  {
    q: 'How much does PayAPI Market cost?',
    a: 'Listing is free. The platform takes a 3% fee per transaction on free listings — providers keep 97%. Featured listings are $49 per month with a reduced 2.5% fee. There are no buyer-side subscriptions: AI agents pay only for the requests they actually make.',
  },
  {
    q: 'How do AI agents discover APIs on PayAPI Market?',
    a: 'Every listed API is exposed through an MCP (Model Context Protocol) server. Agents connect once to the PayAPI Market MCP endpoint, automatically get tool manifests for every listed API, and can call any endpoint with a signed x402 payment. Claude Desktop, Cursor and other MCP-compatible clients can add the marketplace as a single config entry.',
  },
  {
    q: 'What APIs are available on PayAPI Market?',
    a: 'PayAPI Market has 22+ APIs and 160+ endpoints across property, weather, companies, vehicles, finance, HMO licensing, waste collection, air quality, text analytics, and more. Every listed API is live and billed per request in USDC. Browse the full catalogue at payapi.market/marketplace.',
  },
  {
    q: 'How is PayAPI Market different from RapidAPI?',
    a: "RapidAPI uses API keys and monthly subscription tiers designed for human developers. PayAPI Market uses x402 per-request USDC payments designed for AI agents. No accounts, no keys, no minimum spend. Providers keep 97% instead of RapidAPI's standard 80%, and agents can discover and call any API through a single MCP connection.",
  },
];

// ---- JSON-LD @graph ----
function buildGraph({ url, title, description, type = 'WebPage', includeFaq = false }) {
  const nodes = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#org`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon.svg`,
        contentUrl: `${SITE_URL}/favicon.svg`,
      },
      description: 'PayAPI Market is a pay-per-call API marketplace built on the x402 protocol for AI agents.',
      founder: { '@type': 'Person', name: 'Chet Parker' },
      foundingDate: '2026',
      areaServed: 'GB',
      sameAs: [],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: 'Marketplace for x402-powered APIs. AI agents pay per request in USDC, no API keys required.',
      publisher: { '@id': `${SITE_URL}/#org` },
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/marketplace?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': type,
      '@id': url + '#page',
      url,
      name: title,
      description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#org` },
    },
  ];

  if (includeFaq) {
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: FAQ_QUESTIONS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': nodes };
}

export default function SEOHead({
  page,
  title: titleOverride,
  description: descriptionOverride,
  path: pathOverride,
  image = DEFAULT_IMAGE,
  type = 'WebPage',
  jsonLd: extraJsonLd,
  noindex = false,
}) {
  const cfg = (page && PAGE_SEO[page]) || {};
  const title = titleOverride || cfg.title || 'PayAPI Market';
  const description = descriptionOverride || cfg.description || '';
  const path = pathOverride || cfg.path || '/';
  const url = `${SITE_URL}${path}`;
  const keywords = cfg.keywords;

  const includeFaq = page === 'home';
  const graph = buildGraph({ url, title, description, type, includeFaq });

  const extraLdArray = extraJsonLd
    ? (Array.isArray(extraJsonLd) ? extraJsonLd : [extraJsonLd])
    : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content={type === 'Article' || type === 'BlogPosting' ? 'article' : 'website'} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_GB" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@payapimarket" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD @graph */}
      <script type="application/ld+json">{JSON.stringify(graph)}</script>
      {extraLdArray.map((ld, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(ld)}</script>
      ))}
    </Helmet>
  );
}
