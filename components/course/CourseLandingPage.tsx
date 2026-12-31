"use client";

import { useEffect, useState } from "react";
import { YouTubePlayer } from "../renderer/DynamicComponents";
import { CoursePreviewVideo } from "./CoursePreviewVideo";
import { ResaleRightsSection } from "./ResaleRightsSection";

export const WHATSAPP_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://www.waautopilot.com/f/AWAJ4S";

type CTAButtonProps = {
  label?: string;
  href?: string;
  className?: string;
};

function CTAButton({
  label = "BUY VIA WHATSAPP",
  href = WHATSAPP_URL,
  className = "",
}: CTAButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className={`inline-flex items-center justify-center gap-3 rounded-xl border border-[#25D366] bg-[#25D366] px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20bd5a] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-portfolio-bg active:translate-y-0 ${className}`}
    >
      <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
      </svg>
      {label}
    </a>
  );
}

export type CourseLandingVariant = "default" | "vibe-coding" | "automation";

type HeroPillar = { title: string; text: string };
type AudienceItem = { title: string; text: string };

type VariantConfig = {
  whatsappUrl: string;
  videoId: string;
  videoTitle: string;
  videoDescription: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  description1: string;
  description2: string;
  heroPillars: [HeroPillar, HeroPillar, HeroPillar];
  coreModuleNumbers?: string[];
  curriculumSubtitle: string;
  whyParagraph1: string;
  whyParagraph2: string;
  whyCard1Title: string;
  whyCard1Text: string;
  whyCard2Title: string;
  whyCard2Text: string;
  midCtaHeadline: string;
  audienceCards: AudienceItem[];
  finalHeadline: string;
  finalDescription: string;
};

const VARIANT_CONFIGS: Record<CourseLandingVariant, VariantConfig> = {
  default: {
    whatsappUrl: WHATSAPP_URL,
    videoId: "qrNpaTaC0FQ",
    videoTitle: "AI Business Automation and Monetization course preview",
    videoDescription:
      "See exactly what you'll learn, how the course works, and what you can build with AI.",
    eyebrow: "PRACTICAL AI + AUTOMATION COURSE",
    headline: "AI BUSINESS AUTOMATION & MONETIZATION",
    subheadline:
      "Build it. Automate it. Monetize it — all made super easy. No coding. No story. No stress.",
    description1:
      "Want to use AI to automate your business, save time, create faster, or even build a new source of income?",
    description2:
      "Learn practical AI and automation skills you can actually use — whether you're automating your own business or turning these skills into income.",
    heroPillars: [
      { title: "BUILD", text: "Bots, websites and AI systems" },
      { title: "AUTOMATE", text: "Tasks, replies and business flows" },
      { title: "MONETIZE", text: "Skills that can become income" },
    ],
    curriculumSubtitle:
      "No unnecessary theory. You'll learn practical AI, automation and digital skills you can actually use.",
    whyParagraph1:
      "I created this course because so many business owners have been reaching out, asking how to automate their businesses, simplify repetitive tasks, and save time.",
    whyParagraph2:
      "And for those who want to turn AI & automation skills into income, I created it for you too.",
    whyCard1Title: "For Business Owners",
    whyCard1Text:
      "Automate repetitive work, customer communication and business processes.",
    whyCard2Title: "For AI & Automation Learners",
    whyCard2Text:
      "Learn practical skills you can use to offer services and create new income opportunities.",
    midCtaHeadline: "Ready to Build, Automate & Monetize With AI?",
    audienceCards: [
      {
        title: "BUSINESS OWNERS",
        text: "For business owners who want to automate repetitive tasks, customer replies, follow-ups and everyday processes.",
      },
      {
        title: "ENTREPRENEURS",
        text: "For entrepreneurs who want to use AI to create faster, build digital systems and simplify their businesses.",
      },
      {
        title: "CONTENT CREATORS",
        text: "For creators who want to use AI for video clipping, editing, content production and workflow automation.",
      },
      {
        title: "FREELANCERS & DIGITAL MARKETERS",
        text: "For people who want practical AI and automation skills they can offer as services.",
      },
      {
        title: "BEGINNERS",
        text: "For people starting with AI who want practical, step-by-step projects rather than complicated technical theory.",
      },
      {
        title: "PEOPLE WHO WANT TO MAKE MONEY WITH AI",
        text: "For anyone who wants to turn AI, automation and digital skills into sellable services.",
      },
    ],
    finalHeadline: "Build It. Automate It. Monetize It.",
    finalDescription:
      "Learn practical AI and automation skills to simplify your business — or turn what you learn into a new income opportunity.",
  },
  "vibe-coding": {
    whatsappUrl: "https://www.waautopilot.com/f/32UZSD",
    videoId: "LUN7GhzJ6OE",
    videoTitle: "Vibe Coding — Build & Monetize Your Own App Using AI",
    videoDescription:
      "See how to build complete web apps with AI without coding — and how to monetize them.",
    eyebrow: "VIBE CODING WITH AI",
    headline: "BUILD & MONETIZE YOUR OWN APP USING AI (VIBE CODING)",
    subheadline:
      "Betting apps, LMS, blogs, anything — I built an app that made over 150K in less than a month without running any ad.",
    description1:
      "Let me show you how to build your own app using AI — no coding degree, no expensive developer, no stress.",
    description2:
      "Learn how to build complete web applications with AI and turn them into real income.",
    heroPillars: [
      { title: "BUILD", text: "Apps, SaaS, blogs & websites with AI" },
      { title: "LAUNCH", text: "No coding degree or ₦1M+ dev fees" },
      { title: "MONETIZE", text: "Your own apps or client freelancing" },
    ],
    coreModuleNumbers: ["5", "7", "8"],
    curriculumSubtitle:
      "No unnecessary theory. You'll learn how to build real apps with AI, monetize them, and sell your skills.",
    whyParagraph1:
      "I created this course because so many people want to build their own apps, websites, and digital products — without spending years learning to code or paying developers ₦1M+.",
    whyParagraph2:
      "And for those who want to turn AI app-building into steady income — either by launching their own apps or freelancing for clients — I created it for you too.",
    whyCard1Title: "For App Builders & Founders",
    whyCard1Text:
      "Build and launch your own apps, SaaS, blogs, or digital products with AI and earn directly from them.",
    whyCard2Title: "For Freelancers & Skill Monetizers",
    whyCard2Text:
      "Use AI app-building to deliver websites and web apps for paying clients on Upwork, LinkedIn, Instagram, and beyond.",
    midCtaHeadline: "Ready to Build & Monetize Your Own App With AI?",
    audienceCards: [
      {
        title: "ASPIRING APP FOUNDERS",
        text: "For anyone with an app idea (betting apps, LMS, blogs, SaaS) who wants to build and launch it with AI.",
      },
      {
        title: "FREELANCERS & DEVELOPERS",
        text: "For freelancers who want to build websites and full-stack web apps faster for paying clients.",
      },
      {
        title: "NON-TECHNICAL CREATORS",
        text: "For people with zero coding background who want to build real, working software using plain English.",
      },
      {
        title: "SIDE HUSTLERS",
        text: "For anyone who wants to build digital products that can generate income without running ads.",
      },
      {
        title: "BEGINNERS",
        text: "For beginners who want step-by-step, practical app-building projects instead of boring coding theory.",
      },
      {
        title: "PEOPLE WHO WANT TO SELL SKILLS",
        text: "For anyone who wants to combine AI app-building with the 100X Sales System to land high-paying clients.",
      },
    ],
    finalHeadline: "Build & Monetize Your Own App With AI.",
    finalDescription:
      "Learn how to build complete apps with AI, launch your own products, or get paid building for clients.",
  },
  automation: {
    whatsappUrl: "https://wa.link/y2ws5k",
    videoId: "qrNpaTaC0FQ",
    videoTitle: "5-Minute Beginner Automation Course Preview",
    videoDescription:
      "See how to automate WhatsApp, social media, and business workflows in 5 minutes — no Make.com, Zapier, or n8n.",
    eyebrow: "5-MINUTE BEGINNER AUTOMATION",
    headline: "MAKE.COM, ZAPIER & N8N ARE HARD — LEARN THIS INSTEAD",
    subheadline:
      "Just 5 mins automation setup. Let me simplify automation for you, even as a total beginner.",
    description1:
      "Stop struggling with complex tools. Learn how to automate your WhatsApp, social media, and business workflows in minutes.",
    description2:
      "Automate repetitive work, save time, and turn your automation skills into income.",
    heroPillars: [
      { title: "SIMPLIFY", text: "5-minute setup, no Make/Zapier/n8n" },
      { title: "AUTOMATE", text: "WhatsApp, DMs, leads & follow-ups" },
      { title: "MONETIZE", text: "Turn automation into paid services" },
    ],
    coreModuleNumbers: ["1", "2", "6", "7", "8"],
    curriculumSubtitle:
      "No complicated tools. You'll learn simple, 5-minute automation workflows you can set up and monetize.",
    whyParagraph1:
      "I created this course because so many business owners have been reaching out, asking how to automate their businesses without getting stuck in complicated tools like Make.com, Zapier, or n8n.",
    whyParagraph2:
      "And for those who want to learn simple 5-minute automation and turn it into a steady income skill, I created it for you too.",
    whyCard1Title: "For Business Owners",
    whyCard1Text:
      "Automate repetitive work, WhatsApp replies, social media DMs, and follow-ups in minutes.",
    whyCard2Title: "For Automation Freelancers",
    whyCard2Text:
      "Package simple, practical automation setups as a service and get paid by businesses that need them.",
    midCtaHeadline: "Ready to Simplify Automation & Monetize It?",
    audienceCards: [
      {
        title: "BUSINESS OWNERS",
        text: "For business owners tired of replying to every DM and WhatsApp message manually.",
      },
      {
        title: "MAKE / ZAPIER / N8N STRUGGLERS",
        text: "For anyone who found Make.com, Zapier, or n8n too complex and wants a 5-minute alternative.",
      },
      {
        title: "ONLINE SELLERS",
        text: "For vendors and marketers who want 24/7 automated replies, follow-ups, and lead capture.",
      },
      {
        title: "AUTOMATION FREELANCERS",
        text: "For people who want to set up simple business automations for clients and get paid.",
      },
      {
        title: "TOTAL BEGINNERS",
        text: "For complete beginners who want step-by-step automation setups without technical headaches.",
      },
      {
        title: "PEOPLE WHO WANT TO SELL SKILLS",
        text: "For anyone who wants to pair automation skills with the 100X Sales System to close clients.",
      },
    ],
    finalHeadline: "Automate Your Business. Monetize Your Skills.",
    finalDescription:
      "Learn simple 5-minute automation to save time in your business — or turn it into a paid service.",
  },
};

function PriceChangeTimer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(23, 59, 59, 999);
      const diff = Math.max(0, endOfDay.getTime() - now.getTime());
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="mx-auto mt-8 max-w-md rounded-2xl border border-portfolio-border bg-portfolio-card/80 p-4 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-portfolio-gold">
        Price Change Timer: {pad(timeLeft.hours)}h : {pad(timeLeft.minutes)}m : {pad(timeLeft.seconds)}s
      </p>
      <p className="mt-2 text-sm font-medium text-red-500 line-through">
        Original Price: ₦7,500
      </p>
      <p className="mt-1 text-lg font-bold text-[#25D366] sm:text-xl">
        New Year Giveaway Price: Just ₦2,000
      </p>
      <p className="mt-1 text-xs text-portfolio-muted">
        Grab it before the price changes
      </p>
    </div>
  );
}

function Hero({ config }: { config: VariantConfig }) {
  return (
    <header className="pt-8 pb-8 sm:pt-10 md:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-portfolio-border bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.14),_transparent_40%)] p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-portfolio-gold/90 sm:text-xs">
              {config.eyebrow}
            </p>
            <h1 className="text-4xl font-bold leading-none tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-[5rem]">
              {config.headline}
            </h1>
            <p className="mt-6 text-lg font-semibold text-portfolio-fg sm:text-xl md:text-2xl">
              {config.subheadline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-portfolio-muted sm:text-lg">
              {config.description1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-portfolio-fg sm:text-lg">
              {config.description2}
            </p>

            <PriceChangeTimer />

            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <CTAButton href={config.whatsappUrl} />
            </div>

            <div className="mt-10 grid gap-3 border-t border-portfolio-border pt-6 text-left sm:grid-cols-3">
              {config.heroPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-portfolio-border bg-portfolio-card/70 p-4 text-center"
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-portfolio-gold">
                    {pillar.title}
                  </div>
                  <div className="mt-2 text-sm text-portfolio-muted">
                    {pillar.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function VideoSection({ title, description, videoId }: { title: string; description: string; videoId: string }) {
  return (
    <CoursePreviewVideo
      videoId={videoId}
      title={title}
      description={description}
    />
  );
}

function CourseModule({
  number,
  title,
  subtitle,
  videoUrl,
  points,
  accent = false,
}: {
  number: string;
  title: string;
  subtitle: string;
  videoUrl: string;
  points: string[];
  accent?: boolean;
}) {
  return (
    <article
      className={`rounded-[24px] border p-5 sm:p-6 ${
        accent
          ? "border-portfolio-gold/50 bg-[linear-gradient(180deg,_rgba(212,175,55,0.08),_rgba(17,17,17,0.9))]"
          : "border-portfolio-border bg-portfolio-card"
      }`}
    >
      <YouTubePlayer url={videoUrl} playbackGroup="automation-course" />
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-portfolio-gold bg-portfolio-gold/10 text-sm font-semibold text-portfolio-gold">
          {number}
        </div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-portfolio-gold">
          MODULE {number}
        </div>
      </div>
      <h3 className="text-xl font-semibold text-white sm:text-2xl">{title}</h3>
      <p className="mt-3 text-base leading-relaxed text-portfolio-muted">{subtitle}</p>
      <ul className="mt-5 space-y-2 text-sm leading-relaxed text-portfolio-fg">
        {points.map((point) => (
          <li key={point} className="flex gap-2">
            <span className="mt-1 inline-block h-2 w-2 rounded-full bg-portfolio-gold" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function AudienceCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[22px] border border-portfolio-border bg-portfolio-card p-5 sm:p-6">
      <h3 className="text-lg font-semibold uppercase tracking-[0.14em] text-portfolio-gold">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-portfolio-muted">{text}</p>
    </div>
  );
}

function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Do I need coding experience?",
      a: "No. This course is beginner-friendly and focuses heavily on practical AI tools and automation workflows. The vibe-coding section introduces real web development ideas in a practical, approachable way.",
    },
    {
      q: "Is this course only for business owners?",
      a: "No. It is also for creators, freelancers, marketers, entrepreneurs and anyone who wants to learn how to use AI and automation to build income streams.",
    },
    {
      q: "Do I need a laptop?",
      a: "The course works for both phone and laptop users. Some practical automation and development tasks are easier on a laptop, but the lessons are designed to stay useful across devices.",
    },
    {
      q: "Will I learn how to build AI bots?",
      a: "Yes. The course includes practical bot-building lessons, including Telegram bots and connecting them to AI to create more useful assistants.",
    },
    {
      q: "Will I learn WhatsApp automation?",
      a: "Yes. The course covers practical automation for WhatsApp, Facebook and Instagram, including customer replies, conversations and repeatable workflows.",
    },
    {
      q: "Will I learn how to build websites with AI?",
      a: "Yes. The vibe-coding section covers designing and building websites and applications with AI, including front-end, back-end, databases and APIs.",
    },
    {
      q: "Can I use these skills to make money?",
      a: "Yes. The course includes practical guidance on turning AI and automation skills into services, digital products and income opportunities.",
    },
    {
      q: "How do I access the course?",
      a: "The course is delivered through the access method already used by the business. Once you purchase, you will receive the course access details through the same process used for this offer.",
    },
    {
      q: "Do I get lifetime access?",
      a: "Yes. The course includes lifetime access and access to the support group.",
    },
    {
      q: "Can I learn at my own pace?",
      a: "Yes. The course is video-based and designed so you can learn at your own pace, on your own schedule.",
    },
  ];

  return (
    <div className="space-y-3">
      {faqs.map((item, index) => {
        const isOpen = index === openIndex;

        return (
          <div key={item.q} className="rounded-2xl border border-portfolio-border bg-portfolio-card">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="text-base font-medium text-white sm:text-lg">{item.q}</span>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-portfolio-border text-xl text-portfolio-gold transition-transform ${isOpen ? "rotate-45" : "rotate-0"}`}>
                +
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-portfolio-muted sm:px-6 sm:text-base">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-portfolio-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-sm text-portfolio-muted sm:px-6 md:flex-row md:text-left lg:px-8">
        <div>
          <div className="text-base font-semibold text-white">AI Business Automation &amp; Monetization</div>
          <div className="mt-1">King Ezekiel</div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 md:justify-end">
          <span>© 2026</span>
          <a href="#" className="transition-colors hover:text-portfolio-gold">
            Privacy Policy
          </a>
          <a href="#" className="transition-colors hover:text-portfolio-gold">
            Terms &amp; Conditions
          </a>
          <a href="#" className="transition-colors hover:text-portfolio-gold">
            Refund Policy
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function CourseLandingPage({
  variant = "default",
}: {
  variant?: CourseLandingVariant;
} = {}) {
  const config = VARIANT_CONFIGS[variant];
  const modules = [
    {
      number: "1",
      title: "WhatsApp Automation + Pro Facebook Ads",
      subtitle: "Stop losing customers because you couldn’t reply on time. Turn your WhatsApp into a 24/7 sales machine.",
      videoUrl: "https://youtu.be/OuleCVoKp7o",
      points: [
        "Responding to customer voice notes",
        "Sending automatic replies based on keywords",
        "Automating messages and customer conversations",
        "Handling common questions faster",
      ],
    },
    {
      number: "2",
      title: "Facebook & Instagram Automation",
      subtitle: "Stop letting missed DMs become missed sales. Turn your Facebook & Instagram into systems that work while you sleep.",
      videoUrl: "https://youtu.be/axtbBuXPD9I",
      points: [
        "Scheduling and automatically publishing posts",
        "Auto-replying to messages",
        "Automating comment replies",
        "Managing customer interactions",
      ],
    },
    {
      number: "3",
      title: "AI Personal & Business Assistant",
      subtitle: "Stop brainstorming, planning, and __ alone. Build a business assistant that worths over 1 million",
      videoUrl: "https://youtu.be/VxVHWQ5awEo",
      points: [
        "Creating a Telegram bot and connecting it to AI",
        "Giving your assistant useful business knowledge",
        "Communicating with AI clearly to get better results",
        "Automating answers to common questions",
        "Building practical AI assistants",
      ],
    },
    {
      number: "4",
      title: "AI Video Clipping, Editing & Auto-Posting",
      subtitle: "Stop spending your entire day clipping, editing and posting videos. Let AI do the heavy lifting.",
      videoUrl: "https://youtu.be/b3Ve55vT1rc",
      points: [
        "Automatically clipping long videos",
        "Editing clips for short-form platforms",
        "Repurposing existing video content",
        "Scheduling and automatically posting videos",
      ],
    },
    {
      number: "5",
      title: "Vibe Coding(Full-Stack Web Development With AI)",
      subtitle: "Why pay ₦1M+ for a website when you can build it yourself with AI? No coding degree. No expensive developer. Just tell AI what to build.",
      videoUrl: "https://youtu.be/LUN7GhzJ6OE",
      points: [
        "Website design with AI",
        "Front-end development",
        "Back-end development",
        "Databases",
        "APIs and integrations",
        "Building complete web applications with AI",
      ],
    },
    {
      number: "6",
      title: "Business Automation",
      subtitle: "The reason your business isn’t scaling? You’re doing everything yourself. If everything depends on you, you don’t have a system—you have a job.",
      videoUrl: "https://youtu.be/VxVHWQ5awEo",
      points: [
        "Automating repetitive business tasks",
        "Streamlining customer replies and follow-ups",
        "Lead management",
        "Simple business workflows",
      ],
    },
    {
      number: "7",
      title: "Full Monetization",
      subtitle: "Your phone can do more than entertain you—it can make you money. Stop scrolling all day. Learn how to turn your phone into an income tool. Upwork, LinkedIn, Instagram and more…",
      videoUrl: "https://www.youtube.com/watch?v=nFhVXrXzauc",
      points: [
        "Choosing services to offer with your skills",
        "Packaging AI and automation solutions for clients",
        "Finding ways to earn from what you learn",
        "Building income opportunities around digital skills",
      ],
      accent: true,
    },
    {
      number: "8",
      title: "100X Sales System",
      subtitle: "This will teach you how to sell anything to anyone.",
      videoUrl: "",
      points: [
        "Proven frameworks to position and pitch any offer",
        "Turning attention and leads into paying customers",
        "Handling objections and closing sales with confidence",
        "Repeatable sales systems you can apply to any product or service",
      ],
      accent: true,
    },
  ];

  const coreModules = config.coreModuleNumbers
    ? modules.filter((m) => config.coreModuleNumbers!.includes(m.number))
    : modules;
  const bonusModules = config.coreModuleNumbers
    ? modules.filter((m) => !config.coreModuleNumbers!.includes(m.number))
    : [];

  return (
    <main className="min-h-screen bg-portfolio-bg selection:bg-portfolio-gold selection:text-black">
      <div className="mx-auto max-w-[1400px] border-x border-portfolio-border bg-portfolio-bg p-0 shadow-[0_0_30px_rgba(0,0,0,0.35)]">
        <Hero config={config} />

        <VideoSection
          videoId={config.videoId}
          title={config.videoTitle}
          description={config.videoDescription}
        />

        <section className="py-6 sm:py-8">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <CTAButton href={config.whatsappUrl} className="w-full sm:w-auto" />
            <p className="mt-3 text-sm text-portfolio-muted">Get lifetime access + support group.</p>
          </div>
        </section>

        <ResaleRightsSection />

        <section id="why" className="py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                Why I Created This Course
              </h2>
            </div>

            <div className="mx-auto max-w-4xl space-y-4 text-lg leading-relaxed text-portfolio-muted">
              <p>{config.whyParagraph1}</p>
              <p>{config.whyParagraph2}</p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="rounded-[24px] border border-portfolio-border bg-portfolio-card p-6">
                <h3 className="text-xl font-semibold uppercase tracking-[0.18em] text-portfolio-gold">
                  {config.whyCard1Title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-portfolio-muted">
                  {config.whyCard1Text}
                </p>
              </div>
              <div className="rounded-[24px] border border-portfolio-border bg-portfolio-card p-6">
                <h3 className="text-xl font-semibold uppercase tracking-[0.18em] text-portfolio-gold">
                  {config.whyCard2Title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-portfolio-muted">
                  {config.whyCard2Text}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="curriculum" className="py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                What You&apos;ll Learn
              </h2>
              <p className="mt-4 text-base text-portfolio-muted sm:text-lg">
                {config.curriculumSubtitle}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {coreModules.map((module, index) => (
                <CourseModule
                  key={module.title}
                  {...module}
                  number={String(index + 1)}
                />
              ))}
            </div>

            {bonusModules.length > 0 && (
              <div className="mt-12">
                <div className="mb-6 text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-portfolio-gold">
                    INCLUDED BONUSES
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                    Plus Full Access To These Bonus Modules
                  </h3>
                </div>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {bonusModules.map((module, index) => (
                    <CourseModule
                      key={module.title}
                      {...module}
                      number={String(coreModules.length + index + 1)}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="mt-12 rounded-[24px] border border-portfolio-border bg-[linear-gradient(90deg,_rgba(212,175,55,0.05),_rgba(37,99,235,0.05))] p-6 sm:p-8">
              <div className="grid gap-4 text-center sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["8-IN-1 PRACTICAL COURSE", ""],
                  ["45+ PRACTICAL VIDEOS", ""],
                  ["LIFETIME ACCESS", ""],
                  ["SUPPORT GROUP", ""],
                ].map(([title, value]) => (
                  <div key={title} className="rounded-2xl border border-portfolio-border bg-portfolio-card/70 p-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.22em] text-portfolio-gold">
                      {title}
                    </div>
                    {value && <div className="mt-2 text-sm text-portfolio-muted">{value}</div>}
                  </div>
                ))}
              </div>
              <div className="mt-8 space-y-2 text-center text-base text-portfolio-muted sm:text-lg">
                <p>Watch at your own pace — explanatory, practical, fun to watch and simple to understand.</p>
                <p>Works for both phone and laptop users.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 sm:py-10">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h3 className="text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl">
              {config.midCtaHeadline}
            </h3>
            <div className="mt-6 flex justify-center">
              <CTAButton href={config.whatsappUrl} />
            </div>
            <p className="mt-3 text-sm text-portfolio-muted">Get lifetime access and start learning at your own pace.</p>
          </div>
        </section>

        <section id="audience" className="py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                Who Is This Course For?
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {config.audienceCards.map((card) => (
                <AudienceCard key={card.title} title={card.title} text={card.text} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 sm:py-10">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[28px] border border-portfolio-border bg-portfolio-card p-6 sm:p-8">
              <h3 className="text-center text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl">
                You Don&apos;t Need To Know Everything About AI.
              </h3>
              <p className="mt-4 text-center text-base text-portfolio-muted sm:text-lg">
                You just need to know how to use the right tools to solve real problems.
              </p>
              <div className="mt-6 flex justify-center">
                <CTAButton href={config.whatsappUrl} />
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="py-14 sm:py-18">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                Frequently Asked Questions
              </h2>
            </div>
            <FAQAccordion />
          </div>
        </section>

        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              {config.finalHeadline}
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-portfolio-muted sm:text-lg">
              {config.finalDescription}
            </p>
            <div className="mt-8 flex justify-center">
              <CTAButton href={config.whatsappUrl} />
            </div>
            <p className="mt-3 text-sm text-portfolio-muted">Lifetime Access + Support Group</p>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
