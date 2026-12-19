"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export default function PricingPage() {
  const [currency, setCurrency] = useState<"PKR" | "USD">("PKR");

  const plans = [
    {
      name: "Free",
      pricePKR: "PKR 0",
      priceUSD: "$0",
      period: "forever",
      description: "Try interactive reading on your own PDFs & TXT files.",
      features: [
        "Up to 3 active documents (max 50 pages)",
        "Unlimited basic dictionary lookups",
        "15 AI contextual explanations / day",
        "Up to 50 saved vocabulary words",
        "Light, Sepia & Dark reading themes",
      ],
      cta: "Start Reading Free",
      href: "/reader",
      highlighted: false,
    },
    {
      name: "Student Exam Pass",
      pricePKR: "PKR 1,299",
      priceUSD: "$12.99",
      period: "for 3 months (prepaid)",
      description:
        "Ideal for IELTS, CSS, PMS & university semester exams. No auto-renewal.",
      features: [
        "Unlimited digital PDF & TXT uploads",
        "Unlimited contextual word & Urdu lookups",
        "Unlimited sentence simplification & explanations",
        "Unlimited Vocabulary Notebook + Flashcards",
        "Pay via JazzCash, Easypaisa, Raast or Card",
      ],
      cta: "Get 3-Month Pass",
      href: "/reader",
      highlighted: true,
    },
    {
      name: "Pro Monthly",
      pricePKR: "PKR 899",
      priceUSD: "$8.99",
      period: "per month",
      description: "For researchers, professionals, and lifelong learners.",
      features: [
        "Everything in Student Pass",
        "Priority fast AI model routing",
        "Early access to Phase 2 Scanned-PDF OCR",
        "Early access to Synchronized Audio Reading",
        "Priority email & WhatsApp support",
      ],
      cta: "Choose Pro",
      href: "/reader",
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            Purchasing-Power-Parity Pricing
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Simple, student-friendly pricing
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-zinc-600">
            Built for Pakistani students with JazzCash, Easypaisa &amp; Raast
            support, plus global USD plans for international learners.
          </p>

          <div className="mt-6 inline-flex rounded-xl border border-zinc-200 bg-white p-1 text-xs font-semibold">
            <button
              onClick={() => setCurrency("PKR")}
              className={`rounded-lg px-4 py-1.5 transition ${
                currency === "PKR"
                  ? "bg-indigo-600 text-white"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Pakistan (PKR)
            </button>
            <button
              onClick={() => setCurrency("USD")}
              className={`rounded-lg px-4 py-1.5 transition ${
                currency === "USD"
                  ? "bg-indigo-600 text-white"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              International (USD)
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between rounded-2xl border p-7 ${
                plan.highlighted
                  ? "border-indigo-600 bg-white shadow-xl ring-1 ring-indigo-600"
                  : "border-zinc-200 bg-white shadow-sm"
              }`}
            >
              <div>
                <h2 className="text-lg font-bold">{plan.name}</h2>
                <p className="mt-1 text-sm text-zinc-600">{plan.description}</p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold tracking-tight">
                    {currency === "PKR" ? plan.pricePKR : plan.priceUSD}
                  </span>
                  <span className="text-xs text-zinc-500">{plan.period}</span>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-zinc-700">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={plan.href}
                className={`mt-8 block rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition ${
                  plan.highlighted
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "border border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
