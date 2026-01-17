'use client';

import React, { useState, useEffect } from "react";
import Link from 'next/link';

const features = [
    {
        title: "🎵 একটি ক্লিকে গান লোকালাইজেশন",
        desc: "বাংলা গানকে হিন্দি, ইংরেজি বা যেকোনো ভাষায় রি-সিং করুন। মিউজিক ঠিক থাকবে, শুধু লিরিক্স বদলাবে।",
    },
    {
        title: "🧠 AI-ভিত্তিক Transcription + Translation",
        desc: "গান শুনে লিরিক্স বের করা, তারপর ছন্দ বজায় রেখে অনুবাদ করা — সব এক জায়গায়।",
    },
    {
        title: "✍️ Editable Lyrics Preview",
        desc: "AI অনুবাদ করা লিরিক্স আগে দেখে নিন, তারপর সম্পাদনা করে চূড়ান্ত করুন।",
    },
    {
        title: "⚡ Fast Processing",
        desc: "Chunking + retry logic দিয়ে লম্বা গানও দ্রুত ও স্থিতিশীলভাবে প্রক্রিয়া হবে।",
    },
];

const steps = [
    {
        title: "১) MP3 আপলোড",
        desc: "আপনার গান আপলোড করুন।",
    },
    {
        title: "২) ভাষা নির্বাচন",
        desc: "সোর্স ও টার্গেট ভাষা সিলেক্ট করুন (Auto detect আছে)।",
    },
    {
        title: "৩) AI অনুবাদ + এডিট",
        desc: "AI অনুবাদ দেখুন এবং প্রয়োজন অনুযায়ী এডিট করুন।",
    },
    {
        title: "৪) ডাউনলোড/শেয়ার",
        desc: "চূড়ান্ত গান ডাউনলোড করুন বা শেয়ার করুন।",
    },
];

export default function Home() {
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);


    return (
        <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 text-foreground">
            <header className="mx-auto max-w-6xl px-6 py-8">
                <div className="flex items-center justify-between">
                    <Link href="/" className="text-2xl font-bold tracking-tight">TuneLocale.ai</Link>
                    <nav className="flex items-center gap-6">
                        <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                          Pricing
                        </Link>
                        <Link href="/app" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                          Login
                        </Link>
                        <Link href="/app" className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                          Get Early Access
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-6">
                {/* Hero */}
                <section className="grid grid-cols-1 gap-10 md:grid-cols-2 items-center py-16">
                    <div>
                        <h1 className="text-4xl font-extrabold leading-tight">
                            আপনার গানকে <span className="text-primary">যেকোনো ভাষায়</span> রি-সিং করুন
                        </h1>
                        <p className="mt-4 text-lg text-muted-foreground">
                            AI দিয়ে গান লোকালাইজেশন: লিরিক্স ট্রান্সক্রাইব + অনুবাদ + এডিট + নতুন ভোকাল জেনারেশন।
                            মিউজিক ঠিক থাকবে, শুধু ভাষা বদলাবে।
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link href="/app" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 text-center">
                                Start Free Trial
                            </Link>
                            <button className="rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-accent hover:text-accent-foreground">
                                Watch Demo
                            </button>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
                            <span className="rounded-full border border-border px-4 py-2">
                                🎧 MP3/WAV Upload
                            </span>
                            <span className="rounded-full border border-border px-4 py-2">
                                🌍 Auto Language Detect
                            </span>
                            <span className="rounded-full border border-border px-4 py-2">
                                ✍️ Editable Lyrics
                            </span>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-card p-6 shadow-lg">
                        <div className="text-sm font-medium text-muted-foreground">Live Preview</div>
                        <div className="mt-4 rounded-xl border border-border p-4">
                            <div className="h-2 rounded-full bg-secondary">
                                <div className="h-2 w-1/3 rounded-full bg-primary"></div>
                            </div>
                            <div className="mt-4 text-sm text-card-foreground">
                                <div className="font-semibold">Song Name:</div>
                                <div className="mt-1 text-muted-foreground">আপনার গান</div>
                                <div className="mt-4 font-semibold">Language:</div>
                                <div className="mt-1 text-muted-foreground">Bangla → Hindi</div>
                            </div>
                        </div>
                        <div className="mt-4 flex gap-3">
                            <Link href="/app" className="flex-1 text-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                                Upload
                            </Link>
                            <Link href="/app" className="flex-1 text-center rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-accent hover:text-accent-foreground">
                                Translate
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="py-16">
                    <h2 className="text-3xl font-bold">Features</h2>
                    <p className="mt-2 text-muted-foreground">
                        AI-powered song localization workflow — designed for creators, musicians, and studios.
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                        {features.map((f) => (
                            <div key={f.title} className="rounded-2xl bg-card p-6 shadow-sm border border-border/50">
                                <h3 className="font-semibold">{f.title}</h3>
                                <p className="mt-2 text-muted-foreground">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Steps */}
                <section className="py-16">
                    <h2 className="text-3xl font-bold">How It Works</h2>
                    <p className="mt-2 text-muted-foreground">
                        4 steps to localize your song.
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-4">
                        {steps.map((s) => (
                            <div key={s.title} className="rounded-2xl bg-card p-6 shadow-sm border border-border/50">
                                <div className="text-primary font-bold">{s.title}</div>
                                <p className="mt-2 text-muted-foreground">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className="py-16">
                    <div className="rounded-2xl bg-primary p-10 text-primary-foreground">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <h2 className="text-2xl font-bold">Ready to localize your music?</h2>
                                <p className="mt-2 opacity-80">
                                    Start your free trial and create multilingual versions of your songs.
                                </p>
                            </div>
                            <Link href="/app" className="rounded-full bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary hover:bg-primary-foreground/90 whitespace-nowrap">
                                Get Early Access
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-10 text-center text-muted-foreground">
                    © {year} TuneLocale.ai — Built for creators.
                </footer>
            </main>
        </div>
    );
}
