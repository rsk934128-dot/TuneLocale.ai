'use client';

import React, { useState, useEffect } from "react";
import Link from 'next/link';
import { Check } from 'lucide-react';

const plans = [
  {
    name: "Free",
    price: "0",
    desc: "Perfect for trying the app and testing one song.",
    features: [
      "1 song / month",
      "Basic transcription & translation",
      "Editable lyrics preview",
      "Watermarked output",
    ],
    cta: "Start for Free",
    badge: "For beginners",
    href: "/app",
    primary: false,
  },
  {
    name: "Starter",
    price: "9",
    desc: "For solo creators who publish regularly.",
    features: [
      "5 songs / month",
      "Auto language detection",
      "Line-by-line translation",
      "No watermark",
      "Priority processing",
    ],
    cta: "Get Started",
    badge: "Most popular",
    href: "/app",
    primary: true,
  },
  {
    name: "Pro",
    price: "29",
    desc: "For creators who want fast output and more control.",
    features: [
      "30 songs / month",
      "Advanced translation quality",
      "Export ready lyrics",
      "Faster processing",
      "Email support",
    ],
    cta: "Go Pro",
    badge: "For power users",
    href: "/app",
    primary: false,
  },
];

export default function PricingPage() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tight">TuneLocale.ai</Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-foreground">
              Pricing
            </Link>
            <Link href="/app" className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="text-center py-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Pricing that fits creators</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Start for free, upgrade when you grow. Cancel anytime.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className={`rounded-2xl p-8 shadow-sm flex flex-col ${plan.primary ? 'bg-card border-2 border-primary' : 'bg-card border'}`}>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                {plan.badge && (
                  <div className={`rounded-full px-3 py-1 text-xs font-medium ${plan.primary ? 'bg-primary/20 text-primary' : 'bg-secondary'}`}>
                    {plan.badge}
                  </div>
                )}
              </div>

              <div className="mt-4">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className="text-sm font-medium text-muted-foreground">/month</span>
              </div>

              <p className="mt-2 text-muted-foreground h-12">{plan.desc}</p>

              <ul className="mt-6 space-y-3 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href={plan.href} className={`mt-8 block w-full rounded-full py-3 text-sm font-semibold text-center transition-colors ${plan.primary ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-accent text-accent-foreground hover:bg-accent/90'}`}>
                  {plan.cta}
              </Link>
            </div>
          ))}
        </section>

        <section className="py-16 mt-8">
          <div className="rounded-2xl bg-card border p-8">
            <h2 className="text-2xl font-bold text-center">Frequently Asked Questions</h2>
            <div className="mt-8 grid md:grid-cols-2 gap-8 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground">What counts as a “song”?</h3>
                <p className="mt-1">Any uploaded audio file (MP3, WAV) up to 10 minutes long counts as one song towards your monthly limit.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Can I upgrade or downgrade anytime?</h3>
                <p className="mt-1">Yes, you can change your plan at any time. Your billing will be adjusted in the next cycle.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Do you offer annual billing?</h3>
                <p className="mt-1">Yes! We offer a discount equivalent to two months free if you choose to pay annually. You can select this option during checkout.</p>
              </div>
               <div>
                <h3 className="font-semibold text-foreground">What happens if I go over my song limit?</h3>
                <p className="mt-1">You'll be notified and can choose to upgrade your plan or purchase one-time song credits to process more audio.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="py-10 text-center text-muted-foreground">
          © {year} TuneLocale.ai — Built for creators.
        </footer>
      </main>
    </div>
  );
}
