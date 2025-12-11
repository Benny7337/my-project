// app/page.tsx
import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="features" className="max-w-[1200px] mx-auto px-8 py-12">
          <h2 className="text-2xl font-semibold mb-6">Features</h2>
          <div className="grid grid-cols-3 gap-6">
            <FeatureCard title="Daily news" description="Short daily summaries of the most important AI news." />
            <FeatureCard title="Simple English" description="Explainers aimed at beginners and intermediate users." />
            <FeatureCard title="Tool guides" description="How to use AI tools for content and productivity." />
          </div>
        </section>

        <footer className="max-w-[1200px] mx-auto px-8 py-12 text-sm text-gray-600">
          © {new Date().getFullYear()} Namaste AI — built with Next.js + Tailwind.
        </footer>
      </main>
    </>
  );
}
