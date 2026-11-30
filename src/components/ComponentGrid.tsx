import { FunctionComponent } from "react";

export type ComponentGridType = {
  className?: string;
};

const SKILL_ICONS = [
  { name: "Meta Ads", src: "/meta-icon.svg" },
  { name: "Google Ads", src: "/google-ads-icon.svg" },
  { name: "Server-Side Tracking", src: "/server-tracking-icon.svg" },
  { name: "Stape", src: "/stape-icon.svg" },
  { name: "TikTok Ads", src: "/tiktok-icon.svg" },
];

const SKILLS = [
  {
    name: "Google Ads",
    detail: "Search, Shopping, Performance Max & YouTube",
  },
  {
    name: "Meta Ads",
    detail: "Facebook & Instagram Full-Funnel Scaling",
  },
  {
    name: "TikTok Ads",
    detail: "Creative Testing, Spark Ads & Conversion Campaigns",
  },
  {
    name: "Server-Side Conversion Tracking",
    detail: "GTM Server, Meta CAPI, Google Enhanced Conversions & TikTok Events API",
  },
];

const SLIDER_ITEMS = [
  ...SKILL_ICONS,
  ...SKILL_ICONS,
  ...SKILL_ICONS,
  ...SKILL_ICONS,
];

const ComponentGrid: FunctionComponent<ComponentGridType> = ({
  className = "",
}) => {
  return (
    <div
      id="skills"
      className={`w-full flex flex-col items-center justify-start gap-10 ${className}`}
    >
      <h2 className="m-0 text-17xl leading-[40px] font-normal font-[inherit] text-lightgray-200 text-center mq850:text-10xl mq850:leading-[32px] mq450:text-3xl mq450:leading-[24px]">
        Skills
      </h2>

      <div className="skill-marquee-wrapper relative w-full max-w-4xl overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 [background:linear-gradient(90deg,_#000000_0%,_rgba(0,0,0,0.85)_45%,_rgba(0,0,0,0)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 [background:linear-gradient(270deg,_#000000_0%,_rgba(0,0,0,0.85)_45%,_rgba(0,0,0,0)_100%)]"
        />

        <div className="skill-marquee-track items-center gap-6 pr-6">
          {SLIDER_ITEMS.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex flex-col items-center justify-center gap-2.5 shrink-0 w-32 sm:w-36 rounded-xl border border-gray-200 border-solid bg-gray-200/50 px-4 py-4"
            >
              <img
                src={item.src}
                alt={item.name}
                loading="lazy"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
              />
              <span className="text-xs font-medium text-darkgray whitespace-nowrap font-inter">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SKILLS.map((skill) => (
          <div
            key={skill.name}
            className="rounded-xl border border-gray-200 border-solid bg-gray-200/40 p-6 flex flex-col items-start justify-start gap-2 text-left"
          >
            <div className="text-lg font-semibold text-lightgray-100 font-inter">
              {skill.name}
            </div>
            <div className="text-sm leading-[22px] text-darkgray font-inter">
              {skill.detail}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComponentGrid;
