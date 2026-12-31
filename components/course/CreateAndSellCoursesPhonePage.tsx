"use client";

import { useEffect, useState } from "react";
import { CoursePreviewVideo } from "./CoursePreviewVideo";
import { ResaleRightsSection } from "./ResaleRightsSection";

export const WHATSAPP_URL = "https://wa.link/ms2vjd";

function CTAButton({
  label = "BUY VIA WHATSAPP",
  href = WHATSAPP_URL,
  className = "",
}: {
  label?: string;
  href?: string;
  className?: string;
}) {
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

function CourseModule({
  number,
  title,
  subtitle,
  points,
  accent = false,
}: {
  number: string;
  title: string;
  subtitle: string;
  points: string[];
  accent?: boolean;
}) {
  return (
    <article
      className={`rounded-[24px] border p-5 sm:p-6 ${
        accent
          ? "border-portfolio-gold/40 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.12),_transparent_55%)]"
          : "border-portfolio-border bg-portfolio-card"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-portfolio-gold">
            MODULE {number}
          </p>
          <h3 className="mt-2 text-xl font-bold tracking-[-0.03em] text-white sm:text-2xl">
            {title}
          </h3>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-portfolio-muted sm:text-base">
        {subtitle}
      </p>

      <ul className="mt-4 space-y-2 text-sm text-portfolio-fg sm:text-base">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-portfolio-gold" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function AudienceCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[22px] border border-portfolio-border bg-portfolio-card p-5">
      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-portfolio-gold">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-portfolio-muted sm:text-base">
        {text}
      </p>
    </div>
  );
}

export default function CreateAndSellCoursesPhonePage() {
  const modules = [
    {
      number: "1",
      title: "Intro & Selling Video Courses Online",
      subtitle:
        "Help people and earn from what you know. Everything you need to know about selling video courses online — all done on your phone.",
      points: [
        "What you need to know about selling video courses online",
        "How to package what you know into a sellable digital product",
        "Setting up your course workflow using only your phone",
      ],
    },
    {
      number: "2",
      title: "Presentation Slides in Less Than 5 Mins",
      subtitle:
        "No laptop or complex design software needed. Create clean, professional slides right on your phone.",
      points: [
        "How to create presentation slides in less than 5 mins",
        "Structuring your lessons so students stay engaged",
      ],
    },
    {
      number: "3",
      title: "How to Record Your Tutorials",
      subtitle:
        "Turn your knowledge into clear, easy-to-follow video lessons using only your smartphone.",
      points: [
        "How to break things down so people understand",
        "Recording clean, clear tutorials on your phone",
      ],
    },
    {
      number: "4",
      title: "What Can I Sell?",
      subtitle:
        "Not sure what topic to teach? Learn how to pick a profitable topic people are ready to pay for.",
      points: [
        "How to know the right information to sell",
        "Validating your course idea before you record",
      ],
    },
    {
      number: "5",
      title: "Facebook Ads for Total Beginners",
      subtitle:
        "Get consistent buyers for your course without guessing or wasting money.",
      points: [
        "Why Facebook & why Facebook ads",
        "How to run ads like a pro — less than 30 mins setup",
        "How to create beautiful flyers for your ads",
      ],
    },
    {
      number: "6",
      title: "WhatsApp Automation",
      subtitle:
        "Stop losing customers because you couldn't reply on time. Turn your WhatsApp into a 24/7 sales machine.",
      points: [
        "Responding to customer voice notes",
        "Sending automatic replies based on keywords",
        "Automating messages and customer conversations",
        "Handling common questions faster",
      ],
      accent: true,
    },
  ];

  return (
    <main className="min-h-screen bg-portfolio-bg selection:bg-portfolio-gold selection:text-black">
      <div className="mx-auto max-w-[1400px] border-x border-portfolio-border bg-portfolio-bg p-0 shadow-[0_0_30px_rgba(0,0,0,0.35)]">
        <header className="pt-8 pb-8 sm:pt-10 md:pt-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[28px] border border-portfolio-border bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.14),_transparent_40%)] p-6 sm:p-8 md:p-10 lg:p-12">
              <div className="mx-auto max-w-4xl text-center">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-portfolio-gold/90 sm:text-xs">
                  PASSIVE INCOME ALERT • ALL DONE ON PHONE
                </p>
                <h1 className="text-4xl font-bold leading-none tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
                  HOW TO CREATE AND SELL COURSES ONLINE USING ONLY YOUR PHONE
                </h1>
                <p className="mt-6 text-lg font-semibold text-portfolio-fg sm:text-xl md:text-2xl">
                  Help people and earn from what you know — all done on your phone. No laptop required.
                </p>
                <p className="mt-4 text-base leading-relaxed text-portfolio-muted sm:text-lg">
                  From creating slides in under 5 minutes, recording tutorials, designing ad flyers, running Facebook ads in under 30 minutes, to automating your WhatsApp 24/7.
                </p>

                <PriceChangeTimer />

                <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <CTAButton />
                </div>

                <div className="mt-10 grid gap-3 border-t border-portfolio-border pt-6 text-left sm:grid-cols-3">
                  {[
                    { title: "CREATE", text: "Slides & tutorials on your phone" },
                    { title: "ADVERTISE", text: "Flyers & 30-min Facebook ads" },
                    { title: "AUTOMATE", text: "24/7 WhatsApp sales machine" },
                  ].map((pillar) => (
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

        <CoursePreviewVideo
          videoId="IFDhqg_NrHg"
          title="How to Create and Sell Courses Online Using Only Your Phone"
          description="See how you can create, advertise, and sell courses online using only your phone."
        />

        <ResaleRightsSection />

        <section id="curriculum" className="py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                What You&apos;ll Learn
              </h2>
              <p className="mt-4 text-base text-portfolio-muted sm:text-lg">
                Everything step-by-step — all done on your phone.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {modules.map((module) => (
                <CourseModule key={module.number} {...module} />
              ))}
            </div>
          </div>
        </section>

        <CoursePreviewVideo
          videoId="lMrN7umhyVQ"
          title="WATCH THIS BEFORE YOU DECIDE"
          description="You can sell what you have, no more shying away. It is time to share."
        />

        <section id="audience" className="py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                Who Is This Course For?
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <AudienceCard
                title="PASSIVE INCOME SEEKERS"
                text="People who want to earn passive income selling their knowledge — create once on your phone and sell repeatedly."
              />
              <AudienceCard
                title="KNOWLEDGE &amp; SKILL HOLDERS"
                text="People who have valuable knowledge or experience and want a clear, step-by-step way to package and monetize it."
              />
              <AudienceCard
                title="GROW YOUR FANBASE &amp; CUSTOMERS"
                text="People who want to help others solve real problems while growing a loyal fanbase and paying customer base."
              />
              <AudienceCard
                title="CURIOUS ABOUT COURSE SELLING"
                text="People who are curious about how others earn by selling their knowledge online and want to see the exact blueprint."
              />
              <AudienceCard
                title="PHONE-ONLY CREATORS"
                text="People without a laptop who want to create slides in under 5 mins, record tutorials, design flyers, and run ads from their phone."
              />
              <AudienceCard
                title="BEGINNERS TO ADS &amp; AUTOMATION"
                text="Total beginners who want to set up Facebook ads in under 30 mins and automate WhatsApp replies 24/7."
              />
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              Create. Advertise. Automate.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-portfolio-muted sm:text-lg">
              Send me a message and I&apos;ll show you how to help people and earn from what you know — using only your phone.
            </p>
            <div className="mt-8 flex justify-center">
              <CTAButton />
            </div>
            <p className="mt-3 text-sm text-portfolio-muted">Lifetime Access + Support Group</p>
          </div>
        </section>
      </div>
    </main>
  );
}
