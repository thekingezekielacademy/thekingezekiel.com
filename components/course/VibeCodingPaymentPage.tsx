"use client";

import { useEffect, useState } from "react";

const ACCESS_WHATSAPP_URL = "https://wa.link/5p4tpr";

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
    <div className="rounded-2xl border border-portfolio-border bg-portfolio-card/80 p-3.5 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-portfolio-gold">
        Price Change Timer: {pad(timeLeft.hours)}h : {pad(timeLeft.minutes)}m : {pad(timeLeft.seconds)}s
      </p>
      <p className="mt-1.5 text-xs font-medium text-red-500 line-through">
        Original Price: ₦7,500
      </p>
      <p className="mt-0.5 text-base font-bold text-[#25D366] sm:text-lg">
        New Year Giveaway Price: Just ₦2,000
      </p>
      <p className="mt-0.5 text-[11px] text-portfolio-muted">
        Grab it before the price changes
      </p>
    </div>
  );
}

export default function VibeCodingPaymentPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-portfolio-bg px-4 py-5 selection:bg-[#25D366] selection:text-black">
      <div className="w-full max-w-md rounded-[24px] border border-portfolio-border bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.12),_transparent_45%)] p-5 shadow-[0_0_30px_rgba(0,0,0,0.4)] sm:p-6">
        <PriceChangeTimer />

        <div className="mt-4 space-y-2.5 text-center">
          <h1 className="text-lg font-bold leading-snug tracking-[-0.02em] text-white sm:text-xl">
            Is This You?
          </h1>
          <p className="text-xs leading-relaxed text-portfolio-fg sm:text-sm">
            You have the skill to build, but don&apos;t know how to monetize it — or you need{" "}
            <span className="font-semibold text-white">both the skill and the monetization system</span>?
          </p>
          <p className="text-xs leading-relaxed text-portfolio-muted sm:text-sm">
            Many people are learning how to build apps with AI. But what happens after you&apos;ve built it? How do you get customers, sell, and automate the business?
          </p>
          <p className="text-xs leading-relaxed text-portfolio-fg sm:text-sm">
            That&apos;s why I created{" "}
            <span className="font-semibold text-portfolio-gold">
              BUILD &amp; MONETIZE YOUR OWN APP USING AI (VIBE CODING)
            </span>{" "}
            — to help you build, automate, and turn what you build into real income.
          </p>
          <p className="text-xs font-semibold text-white sm:text-sm">
            One practical course. Endless possibilities. Just ₦2,000.
          </p>
        </div>

        <div className="mt-4 rounded-2xl border border-portfolio-gold/40 bg-portfolio-card p-3.5 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-portfolio-gold">
            PAY INTO:
          </p>
          <p className="mt-1 text-sm font-bold text-white">ACCESS BANK</p>
          <p className="mt-0.5 text-lg font-extrabold tracking-wider text-[#25D366]">
            1421411738
          </p>
          <p className="mt-0.5 text-xs font-semibold text-portfolio-fg">
            OLUGBODE OLUWASEYI EZEKIEL
          </p>
        </div>

        <div className="mt-4 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/5 p-3.5 text-center">
          <p className="text-xs leading-relaxed text-portfolio-fg">
            <span className="font-semibold text-white">Instruction:</span> After making the payment, click the button below and you&apos;ll be given access immediately.
          </p>
          <a
            href={ACCESS_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#25D366] bg-[#25D366] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20bd5a] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-portfolio-bg"
          >
            Give Me Access
          </a>
        </div>
      </div>
    </main>
  );
}
