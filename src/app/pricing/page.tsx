'use client';

import React, { useState } from "react";
import Link from 'next/link';
import { Check } from 'lucide-react';
import { Header } from "@/components/app/Header";
import { Button } from "@/components/ui/button";
import { useUser, useFirebase } from "@/firebase";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { upgradePlan } from "@/app/lib/client-actions";

const plans = [
  {
    name: "Free",
    price: "0",
    desc: "Perfect for trying the app and testing one song.",
    features: [
      "1 song / month",
      "10 credits",
      "Basic transcription & translation",
      "Editable lyrics preview",
      "Watermarked output",
    ],
    cta: "Your Current Plan",
    href: "/app",
    primary: false,
  },
  {
    name: "Starter",
    price: "9",
    desc: "For solo creators who publish regularly.",
    features: [
      "5 songs / month",
      "100 credits",
      "Auto language detection",
      "Line-by-line translation",
      "No watermark",
      "Priority processing",
    ],
    cta: "Upgrade to Starter",
    href: "/signup",
    primary: true,
  },
  {
    name: "Pro",
    price: "29",
    desc: "For creators who want fast output and more control.",
    features: [
      "30 songs / month",
      "500 credits",
      "Advanced translation quality",
      "Export ready lyrics",
      "Faster processing",
      "Email support",
    ],
    cta: "Upgrade to Pro",
    href: "/signup",
    primary: false,
  },
];

export default function PricingPage() {
  const { user, isUserLoading } = useUser();
  const { firestore } = useFirebase();
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handlePlanSelect = async (planName: string) => {
    if (!user || !firestore) {
      router.push('/signup');
      return;
    }
    
    // In a real app, you would redirect to a Stripe checkout here.
    // For this simulation, we'll directly call the upgrade action.
    if (planName.toLowerCase() === 'free') {
        router.push('/app');
        return;
    }

    setIsLoading(planName);

    const result = await upgradePlan(planName, user.uid, firestore);
    setIsLoading(null);

    if (result.success) {
      toast({
        title: "Upgrade Successful!",
        description: result.message,
      });
      router.push('/dashboard');
    } else {
      toast({
        variant: "destructive",
        title: "Upgrade Failed",
        description: result.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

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
                {plan.primary && (
                  <div className={`rounded-full px-3 py-1 text-xs font-medium bg-primary/20 text-primary`}>
                    Most Popular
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

              <Button 
                onClick={() => handlePlanSelect(plan.name)} 
                disabled={isUserLoading || isLoading === plan.name}
                className={`mt-8 w-full rounded-full py-3 text-sm font-semibold transition-colors ${plan.primary ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-accent text-accent-foreground hover:bg-accent/90'}`}
              >
                  {isLoading === plan.name ? 'Processing...' : plan.cta}
              </Button>
            </div>
          ))}
        </section>

        <section className="py-16 mt-8">
          <div className="rounded-2xl bg-card border p-8">
            <h2 className="text-2xl font-bold text-center">Frequently Asked Questions</h2>
            <div className="mt-8 grid md:grid-cols-2 gap-8 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground">What counts as a “credit”?</h3>
                <p className="mt-1">One credit equals one minute of audio processing. A 3-minute song would use 3 credits.</p>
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
                <h3 className="font-semibold text-foreground">What happens if I go over my credit limit?</h3>
                <p className="mt-1">You'll be notified and can choose to upgrade your plan or purchase one-time credit packs to process more audio.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="py-10 text-center text-muted-foreground">
          © {new Date().getFullYear()} TuneLocale.ai — Built for creators.
        </footer>
      </main>
    </div>
  );
}
