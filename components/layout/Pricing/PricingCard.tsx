import React from "react";
import { PricingTier } from "./Pricing-Data";
import { NotchedCard } from "./NotchedCard";

interface PricingCardProps {
  tier: PricingTier;
  isAnnual: boolean;
}

export const PricingCard: React.FC<PricingCardProps> = ({ tier, isAnnual }) => {
  const isBasic = tier.id === "recruit-basic";
  const isPro = tier.id === "talent-pro";
  const isMaster = tier.id === "hr-master";

  let cardFill = "#383e46";
  let cardStroke = "#4f5660";
  let cardStrokeWidth = 1;
  let textColor = "text-white";
  let descColor = "text-slate-300";
  let priceColor = "text-white";
  let billingColor = "text-slate-400";
  let buttonClass = "bg-slate-300 text-slate-800 hover:bg-slate-200";

  if (isPro) {
    cardFill = "#1e2329";
    cardStroke = "#dffe00";
    cardStrokeWidth = 2.5;
    textColor = "text-white";
    descColor = "text-slate-300";
    priceColor = "text-[#dffe00]";
    billingColor = "text-[#dffe00]";
    buttonClass = "bg-white text-[#13171a] hover:bg-slate-100 font-extrabold";
  } else if (isMaster) {
    cardFill = "#dbe1e8";
    cardStroke = "none";
    cardStrokeWidth = 0;
    textColor = "text-slate-900";
    descColor = "text-slate-600";
    priceColor = "text-slate-900";
    billingColor = "text-slate-600";
    buttonClass = "bg-white text-slate-900 hover:bg-slate-50 border border-slate-200 shadow-sm font-extrabold";
  }

  const currentPrice = isAnnual ? tier.price.annual : tier.price.monthly;
  const originalPrice = tier.originalPrice
    ? isAnnual
      ? tier.originalPrice.annual
      : tier.originalPrice.monthly
    : null;

  return (
    <NotchedCard
      fill={cardFill}
      stroke={cardStroke}
      strokeWidth={cardStrokeWidth}
      glow={isPro}
      notchWidthPercent={0.62}
      className="flex flex-col w-full min-h-[660px] pb-8 transition-transform duration-300 hover:scale-[1.01]"
    >
      {/* Header Row: Title on Left Tab, Badge on Right Shoulder */}
      <div className="grid grid-cols-12 w-full select-none">
        <div className="col-span-7 pt-6 pl-6 pr-2">
          <h3 className={`text-xl font-bold tracking-tight ${textColor}`}>
            {tier.name}
          </h3>
        </div>

        <div className="col-span-5 pt-12 pr-6 pl-2 flex justify-end items-start">
          {isBasic && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-700/50 px-3 py-1 text-xs font-semibold text-white border border-slate-600/30">
              Active
              <span className="h-1.5 w-1.5 rounded-full bg-[#dffe00]" />
            </span>
          )}
          {isPro && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dffe00] px-3 py-1 text-xs font-extrabold text-[#1e2329]">
              Save 15%
              <span className="h-1.5 w-1.5 rounded-full bg-[#1e2329]" />
            </span>
          )}
          {isMaster && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-extrabold text-white">
              Popular
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-5">
        {/* Price display */}
        <div className="mb-4">
          <div className="flex items-baseline gap-x-2">
            {isPro && originalPrice && (
              <span className="text-2xl font-semibold line-through text-slate-500 mr-1">
                ${originalPrice}
              </span>
            )}
            <span className={`text-4xl font-extrabold tracking-tight ${priceColor}`}>
              ${currentPrice}
            </span>
            <span className={`text-xs font-semibold ${isPro ? "text-[#dffe00]" : isMaster ? "text-slate-500" : "text-slate-400"}`}>
              / month (USD)
            </span>
          </div>
          <div className={`mt-1 text-xs font-medium ${billingColor}`}>
            ${currentPrice * 12} billed yearly
          </div>
        </div>

        <p className={`text-xs leading-relaxed mb-6 min-h-[48px] ${descColor}`}>
          {tier.description}
        </p>

        <div className={`border-t border-dashed mb-6 ${isMaster ? "border-slate-300" : "border-slate-600/50"}`} />

        <ul className="flex-1 space-y-3.5 text-xs leading-5 mb-8">
          {tier.features.map((feature, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-3 ${
                feature.included
                  ? isMaster
                    ? "text-slate-800"
                    : "text-white"
                  : "text-slate-400/70"
              }`}
            >
              {feature.included ? (
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#4cd964] shadow-sm">
                  <svg
                    className="h-2.5 w-2.5 text-white stroke-[3.5]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
              ) : (
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-slate-400 dark:text-slate-500">
                  <svg
                    className="h-3 w-3 stroke-[2.5]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </span>
              )}
              <span className="font-medium">{feature.text}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4">
          <a
            href={tier.href}
            className={`block w-full rounded-full py-3.5 px-4 text-center text-xs font-bold transition-all duration-200 shadow-md ${buttonClass}`}
          >
            {tier.buttonText}
          </a>
        </div>
      </div>
    </NotchedCard>
  );
};