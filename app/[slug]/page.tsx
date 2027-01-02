import React from 'react';
import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CourseLandingPage from '../../components/course/CourseLandingPage';
import VibeCodingPaymentPage from '../../components/course/VibeCodingPaymentPage';
import AutomationPaymentPage from '../../components/course/AutomationPaymentPage';
import CreateAndSellCoursesPhonePage from '../../components/course/CreateAndSellCoursesPhonePage';
import CreateAndSellCoursesFullPackagePage from '../../components/course/CreateAndSellCoursesFullPackagePage';
import AdBuildCommunityLandingPage from '../../components/course/AdBuildCommunityLandingPage';
import FiveWaysToEarnOnlineKePage from '../../components/course/FiveWaysToEarnOnlineKePage';
import WaSalesMachineLandingPage from '../../components/course/WaSalesMachineLandingPage';
import WaSalesMachineFullPackagePage from '../../components/course/WaSalesMachineFullPackagePage';
import EbookSalesLandingPage from '../../components/course/EbookSalesLandingPage';
import EbooksSellLikeCrazyFullCoursePage from '../../components/course/EbooksSellLikeCrazyFullCoursePage';
import GoogleAdsSimplifiedFullCoursePage from '../../components/course/GoogleAdsSimplifiedFullCoursePage';
import TiktokAdsMasteryFullCoursePage from '../../components/course/TiktokAdsMasteryFullCoursePage';
import {
  FromImportationToSalesAdPage,
  FromImportationToSalesCoursePage,
} from '../../components/course/FromImportationToSalesPages';
import { DynamicTemplate } from '../../components/renderer/DynamicTemplate';
import { VisionFooter } from '../../components/portfolio/VisionFooter';
import { Navbar } from '../../components/portfolio/Navbar';

const hiddenSlug = 'full-package-ai-business-automation-monetization';
const googleAdsSimplifiedSlug = 'google-ads-simplified-full-course';
const tiktokAdsMasterySlug = 'tiktok-ads-mastery-full-course';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;

  if (slug === hiddenSlug) {
    return {
      title: 'AI Business Automation & Monetization',
      description: 'AI business automation, WhatsApp automation, Telegram bots, AI assistants, Instagram and Facebook automation, prompt engineering, vibecoding and freelancing.',
      robots: {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
    };
  }

  if (slug === '5-ways-to-earn-online-ke') {
    return {
      title: '5 Ways to Earn Online | King Ezekiel',
      description: 'Master Information Marketing, Ebooks, Freelancing, YouTube Monetization, AI Animation, Importation, and choose your specialized skill to start earning online.',
    };
  }

  if (slug === 'wa-sales-machine-full-package') {
    return {
      title: 'WA Sales Machine Full Package | King Ezekiel',
      description: 'Learn How to turn your WhatsApp into a sales machine. Automate your WhatsApp to work 24/7.',
      robots: {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
    };
  }

  if (slug === 'ebook-sales-500k-monthly-side-income') {
    return {
      title: 'Passive Income Starts With the Right Digital Skill | King Ezekiel',
      description: 'Learn how to create and sell useful PDFs and e-books online, even as a complete beginner with no technical skills.',
    };
  }

  if (slug === 'ebooks-sell-like-crazy-full-course') {
    return {
      title: 'Selling Knowledge: Ebooks | King Ezekiel',
      description: 'Learn how to sell ebooks via WhatsApp and Selar, plus get a bonus marketing course.',
      robots: {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
    };
  }

  if (slug === googleAdsSimplifiedSlug) {
    return {
      title: 'Google Ads Simplified | King Ezekiel',
      description: 'Learn how to set up and run Google Ads the simple way — target the right people and get results without the confusion.',
      robots: {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
    };
  }

  if (slug === tiktokAdsMasterySlug) {
    return {
      title: 'TikTok Ads Mastery | King Ezekiel',
      description: 'Master TikTok Ads from zero to live — set up campaigns, target the right audience, and start running ads that convert.',
      robots: {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
    };
  }

  if (slug === 'for-ad-wa-sales-machine') {
    return {
      title: 'WA Sales Machine — WhatsApp Automation + Facebook Ads | King Ezekiel',
      description: 'Turn your WhatsApp into a 24/7 sales machine. Automate replies, voice notes, and follow-ups. Run profitable Facebook Ads. Never miss a lead again.',
    };
  }

  if (slug === 'ad-build-community') {
    return {
      title: '5 Ways Nigerians Monetize Their Skills to Earn N1M to N3M Monthly | King Ezekiel',
      description: 'Learn the 5 ways Nigerians monetize their skills to earn ₦1M to ₦3M monthly.',
    };
  }

  if (slug === 'ad-for-from-importation-to-sales') {
    return {
      title: 'From Importation to Sales | King Ezekiel',
      description: 'Learn mini importation, marketing and sales with practical video lessons and a detailed PDF guide.',
    };
  }

  if (slug === 'full-course-from-importation-to-sales') {
    return {
      title: 'From Importation to Sales — Full Course | King Ezekiel',
      description: 'Watch practical lessons on marketing, mini importation, WhatsApp automation and Facebook Ads, and access the detailed PDF guide.',
      robots: {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
    };
  }

  return {};
}

// Use standard App Router Next.js 13+ generateStaticParams
export async function generateStaticParams() {
  const pagesDirectory = path.join(process.cwd(), 'data/pages');
  const filenames = fs.existsSync(pagesDirectory) ? fs.readdirSync(pagesDirectory) : [];
  const slugs = filenames
    .filter((filename) => filename.endsWith('.json') && filename !== 'home.json' && filename !== 'home-elementor-demo.json')
    .map((filename) => filename.replace(/\.json$/, ''));

  slugs.push(
    'full-package-ai-business-automation-monetization',
    'google-ads-simplified-full-course',
    'tiktok-ads-mastery-full-course',
    'ad-for-from-importation-to-sales',
    'full-course-from-importation-to-sales',
  );

  return [...new Set(slugs)].map((slug) => ({ slug }));
}

function HiddenCourseBundlePage() {
  const courseGroups = [
    {
      groupTitle: 'AI Agents & Automation',
      groupSubtitle: 'Automate your replies, bots, and business workflows.',
      items: [
        {
          title: 'WHATSAPP AUTOMATION + PRO FACEBOOK ADS',
          subtitle: 'Automate replies, messages, comments and customer interactions.',
          href: 'https://www.youtube.com/playlist?list=PLSQqShcvhT5Y',
        },
        {
          title: 'AI PERSONAL & BUSINESS ASSISTANT',
          subtitle: 'Create bots that can answer questions, assist customers and handle repetitive tasks.',
          href: 'https://www.youtube.com/playlist?list=PLNwPfqrAot40',
        },
        {
          title: 'INSTAGRAM & FACEBOOK AUTOMATION',
          subtitle: 'Reduce repetitive work and stay on top of your leads and customers.',
          href: 'https://www.youtube.com/playlist?list=PLe69uTmcMbyA',
        },
        {
          title: 'MAKE.COM',
          subtitle: 'Create Advanced Automated Workflows',
          href: 'https://www.youtube.com/playlist?list=PLTN0SRhUbpf0',
          notice: 'Still under construction — more videos are being added',
        },
      ],
    },
    {
      groupTitle: 'Vibe Coding & AI Creation',
      groupSubtitle: 'Build websites, apps, prompts, and automated video content with AI.',
      items: [
        {
          title: 'VIBECODING - FULL-STACK WEB DEVELOPMENT WITH AI',
          subtitle: 'Use AI to create functional websites and full-stack applications without starting everything from scratch.',
          href: 'https://www.youtube.com/playlist?list=PLJgVUrDMslzVRr_hfwyxpvqUpt22yzojT',
        },
        {
          title: 'PROMPT ENGINEERING MASTERCLASS',
          subtitle: 'Learn how to give AI the right instructions and get more useful outputs.',
          href: 'https://www.youtube.com/playlist?list=PLJgVUrDMslzXfWVUjZW0-XpQK3IO8oDUa',
        },
        {
          title: 'AI VIDEO AUTO CLIPPING, EDITING & POSTING(SCHEDULING)',
          subtitle: 'Turn long videos into engaging short-form content faster.',
          href: 'https://www.youtube.com/playlist?list=PLBkgEpssuZ8s',
        },
      ],
    },
    {
      groupTitle: 'Sales & Marketing',
      groupSubtitle: 'Turn your AI and automation skills into consistent clients and sales.',
      items: [
        {
          title: 'MARKETING 101: UNDERSTANDING THE WHO, WHAT, HOW & WHY!',
          subtitle: 'Must watch if you want to sell anything online today.',
          href: 'https://www.youtube.com/playlist?list=PLYFx2PudBxIY',
        },
        {
          title: '100X SALES SYSTEM (100X SALES MASTERY)',
          subtitle: 'This will teach you how to sell anything to anyone — from beginner level to professional.',
          href: 'https://www.youtube.com/playlist?list=PLYMPbkF2C5CY',
        },
        {
          title: 'FREELANCING - THE $50M UNTAPPED MARKET',
          subtitle: 'Learn how to use these skills to offer services and create new income opportunities.',
          href: 'https://www.youtube.com/playlist?list=PLJgVUrDMslzWwEOvif3DALhmY2oqnf48P',
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-portfolio-bg selection:bg-portfolio-gold selection:text-black font-sans">
      <div className="mx-auto max-w-[1200px] border-x border-portfolio-border bg-portfolio-bg px-4 py-10 sm:px-6 md:px-10 lg:px-12">
        <header className="mb-10 text-center">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-portfolio-gold sm:text-xs">
            FULL ACCESS
          </p>
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-portfolio-gold sm:text-xs">
            PRACTICAL AI + AUTOMATION COURSE
          </p>
          <h1 className="text-3xl font-bold leading-none tracking-[-0.04em] text-white sm:text-4xl md:text-5xl lg:text-[4rem]">
            AI BUSINESS AUTOMATION &amp; MONETIZATION
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-portfolio-muted sm:text-lg">
            Want to use AI to automate your business, save time, create faster, or even build a new source of income?
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-lg font-semibold text-portfolio-fg sm:text-xl">
            Build it. Automate it. Monetize it — all made super easy. No coding. No story. No stress.
          </p>
        </header>

        <div className="space-y-12">
          {courseGroups.map((group) => (
            <section key={group.groupTitle}>
              <div className="mb-6 border-b border-portfolio-border pb-3">
                <h2 className="text-xl font-bold uppercase tracking-[0.14em] text-white sm:text-2xl">
                  {group.groupTitle}
                </h2>
                <p className="mt-1 text-sm text-portfolio-muted sm:text-base">
                  {group.groupSubtitle}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {group.items.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-[22px] border border-portfolio-border bg-portfolio-card p-5 sm:p-6"
                  >
                    <h3 className="text-lg font-semibold uppercase tracking-[0.12em] text-portfolio-gold sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-portfolio-muted sm:text-base">
                      {item.subtitle}
                    </p>
                    {item.notice && (
                      <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-portfolio-gold/80 sm:text-sm">
                        {item.notice}
                      </p>
                    )}

                    <div className="mt-6">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex w-full items-center justify-center rounded-xl border border-portfolio-gold bg-portfolio-gold px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e7c75c] focus:outline-none focus:ring-2 focus:ring-portfolio-gold focus:ring-offset-2 focus:ring-offset-portfolio-bg"
                      >
                        WATCH THIS COURSE
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

      </div>
    </main>
  );
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Protect against path traversal just in case
  if (slug.includes('..') || slug.includes('/')) {
    notFound();
  }

  if (slug === 'for-ad-ai-business-automation-monetization') {
    return <CourseLandingPage />;
  }

  if (slug === 'for-ad-vibe-coding') {
    return <CourseLandingPage variant="vibe-coding" />;
  }

  if (slug === 'for-ad-vibe-coding-payment') {
    return <VibeCodingPaymentPage />;
  }

  if (slug === 'for-ad-automation') {
    return <CourseLandingPage variant="automation" />;
  }

  if (slug === 'for-ad-automation-payment') {
    return <AutomationPaymentPage />;
  }

  if (slug === 'for-ad-create-and-sell-courses-on-phone') {
    return <CreateAndSellCoursesPhonePage />;
  }

  if (slug === 'full-package-create-and-sell-courses-on-phone') {
    return <CreateAndSellCoursesFullPackagePage />;
  }

  if (slug === 'ad-build-community') {
    return <AdBuildCommunityLandingPage />;
  }

  if (slug === '5-ways-to-earn-online-ke') {
    return <FiveWaysToEarnOnlineKePage />;
  }

  if (slug === 'for-ad-wa-sales-machine') {
    return <WaSalesMachineLandingPage />;
  }

  if (slug === 'wa-sales-machine-full-package') {
    return <WaSalesMachineFullPackagePage />;
  }

  if (slug === 'ad-for-from-importation-to-sales') {
    return <FromImportationToSalesAdPage />;
  }

  if (slug === 'full-course-from-importation-to-sales') {
    return <FromImportationToSalesCoursePage />;
  }

  if (slug === hiddenSlug) {
    return <HiddenCourseBundlePage />;
  }

  if (slug === 'ebooks-sell-like-crazy-full-course') {
    return <EbooksSellLikeCrazyFullCoursePage />;
  }

  if (slug === googleAdsSimplifiedSlug) {
    return <GoogleAdsSimplifiedFullCoursePage />;
  }

  if (slug === tiktokAdsMasterySlug) {
    return <TiktokAdsMasteryFullCoursePage />;
  }

  const filePath = path.join(process.cwd(), `data/pages/${slug}.json`);

  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const fileContents = fs.readFileSync(filePath, 'utf8');
  const pageData = JSON.parse(fileContents);

  if (slug === 'ebook-sales-500k-monthly-side-income') {
    return <EbookSalesLandingPage title={pageData.title} />;
  }

  return (
    <main className="min-h-screen bg-portfolio-bg selection:bg-portfolio-gold selection:text-black font-sans">
      <div className="max-w-[1400px] mx-auto border-x border-portfolio-border shadow-2xl bg-portfolio-bg relative flex flex-col min-h-screen">

        {pageData.notification && (
          <aside aria-label="Announcement" className="w-full bg-gradient-to-r from-portfolio-gold/20 via-portfolio-gold to-portfolio-gold/20 text-black py-2.5 px-4 text-center font-bold text-xs md:text-sm tracking-wider uppercase flex items-center justify-center gap-2 border-b border-portfolio-gold/40">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" aria-hidden="true"></span>
            <span>{pageData.notification}</span>
          </aside>
        )}

        <Navbar />

        <div className="flex-1 px-6 md:px-12 py-12">
          <DynamicTemplate blocks={pageData.blocks} />
        </div>

        <VisionFooter />
      </div>
    </main>
  );
}
