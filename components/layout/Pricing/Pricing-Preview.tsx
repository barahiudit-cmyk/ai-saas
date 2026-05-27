"use client";

import React, { useState } from "react";
import { pricingTiers } from "./Pricing-Data";
import { PricingCard } from "./PricingCard";

export const PricingSection: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState<boolean>(true);

  const deviceStyles = [
    {
      id: "recruit-basic",
      outerBg: "bg-[#24292e]",
      titleColor: "text-white",
      progressActiveIdx: 0,
    },
    {
      id: "talent-pro",
      outerBg: "bg-[#13171a]",
      titleColor: "text-white",
      progressActiveIdx: 1,
    },
    {
      id: "hr-master",
      outerBg: "bg-[#4a525d]",
      titleColor: "text-white",
      progressActiveIdx: 2,
    },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#cbd5e1] via-[#b8c1cb] to-[#94a3b8] py-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center overflow-x-hidden font-sans select-none">
      
      <div className="text-center mb-12 max-w-2xl">
        <h1 className="text-sm font-extrabold text-slate-800 uppercase tracking-widest mb-2">
          Interactive Pricing Mockup
        </h1>
        <p className="text-xs font-semibold text-slate-600">
          Click the <span className="underline decoration-[#222] decoration-2">Annual / Monthly</span> toggles on any screen to switch the billing cycle.
        </p>
      </div>

      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 items-center justify-center">
        {pricingTiers.map((tier) => {
          const style = deviceStyles.find((s) => s.id === tier.id) || deviceStyles[0];

          return (
            <div
              key={tier.id}
              className={`relative mx-auto w-full max-w-[360px] ${style.outerBg} rounded-[2.75rem] p-5 pb-7 pt-6 shadow-2xl transition-all duration-500 hover:scale-[1.02]`}
              style={{
                boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.15)",
                border: "6px solid #2d333b",
              }}
            >
              <div className="flex justify-between items-center mb-5">
                {/* Back Arrow */}
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-200"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>

                {/* Billing Toggle */}
                <div className="flex items-center gap-x-1 bg-white/10 rounded-full p-1 border border-white/5">
                  <button
                    type="button"
                    onClick={() => setIsAnnual(true)}
                    className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-tight transition-all duration-300 ${
                      isAnnual ? "bg-[#1c1f24] text-white shadow" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Annual
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAnnual(false)}
                    className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-tight transition-all duration-300 ${
                      !isAnnual ? "bg-[#1c1f24] text-white shadow" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Monthly
                  </button>
                </div>
              </div>

              {/* Progress and Screen Title */}
              <div className="flex justify-between items-center mb-6 px-1">
                <h2 className={`text-2xl font-extrabold tracking-tight ${style.titleColor}`}>
                  Pricing
                </h2>

                <div className="flex gap-1">
                  <span className={`h-1 w-5 rounded-full transition-colors duration-300 ${style.progressActiveIdx === 0 ? "bg-[#dffe00]" : "bg-slate-600/60"}`} />
                  <span className={`h-1 w-5 rounded-full transition-colors duration-300 ${style.progressActiveIdx === 1 ? "bg-[#dffe00]" : "bg-slate-600/60"}`} />
                  <span className={`h-1 w-5 rounded-full transition-colors duration-300 ${style.progressActiveIdx === 2 ? "bg-[#dffe00]" : "bg-slate-600/60"}`} />
                </div>
              </div>

              <PricingCard tier={tier} isAnnual={isAnnual} />
            </div>
          );
        })}
      </div>
    </section>
  );
};