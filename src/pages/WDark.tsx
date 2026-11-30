import { FunctionComponent } from "react";
import FrameComponent from "../components/FrameComponent";
import ComponentGrid from "../components/ComponentGrid";
import HorizontalBorder from "../components/HorizontalBorder";
import WhatsAppButton from "../components/WhatsAppButton";

type ProjectItem = {
  title: string;
  description: string;
  image: string;
  tags: string[];
};

type ExperienceItem = {
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
};

const PROJECTS: ProjectItem[] = [
  {
    title: "Google Ads E-Commerce Scaling",
    description:
      "Structured Search, Shopping, and Performance Max campaigns with segmented product feeds and Enhanced Conversions to maximize profitable ROAS.",
    image: "/project-google-ads.jpg",
    tags: ["Google Ads", "Performance Max", "Google Shopping", "Enhanced Conversions"],
  },
  {
    title: "Meta Ads Full-Funnel Acquisition",
    description:
      "Built prospecting and retargeting funnels across Facebook and Instagram using Advantage+ Shopping, dynamic catalogs, and Conversion API deduplication.",
    image: "/project-meta-ads.jpg",
    tags: ["Meta Ads", "Meta CAPI", "Dynamic Product Ads", "ROAS Optimization"],
  },
  {
    title: "TikTok Ads Conversion Funnel",
    description:
      "Launched high-velocity creative testing frameworks and Spark Ads campaigns backed by TikTok Events API for accurate purchase attribution.",
    image: "/project-tiktok-ads.jpg",
    tags: ["TikTok Ads", "TikTok Events API", "Spark Ads", "Creative Testing"],
  },
  {
    title: "Server-Side Conversion Tracking",
    description:
      "Implemented first-party server-side tagging via Google Tag Manager Server Container to recover lost conversions and improve Event Match Quality.",
    image: "/project-server-side.jpg",
    tags: ["Server-Side Tracking", "GTM Server", "GA4", "Meta CAPI", "TikTok Events API"],
  },
];

const EXPERIENCES: ExperienceItem[] = [
  {
    period: "2023 - Present",
    role: "Senior Performance Marketing & Tracking Specialist",
    company: "Freelance & Consulting",
    description:
      "Managing multi-channel paid acquisition across Google Ads, Meta Ads, and TikTok Ads while deploying end-to-end server-side conversion tracking for e-commerce and lead-generation brands.",
    tags: ["Google Ads", "Meta Ads", "TikTok Ads", "Server-Side Tracking"],
  },
  {
    period: "2022 - 2023",
    role: "Paid Media & Conversion Tracking Specialist",
    company: "Digital Growth Agency",
    description:
      "Owned campaign optimization, audience architecture, and GTM server-side setups including Meta CAPI, Google Enhanced Conversions, and GA4 ecommerce event schemas.",
    tags: ["GTM Server", "Meta CAPI", "Enhanced Conversions", "GA4"],
  },
  {
    period: "2021 - 2022",
    role: "Meta & TikTok Ads Strategist",
    company: "D2C Performance Team",
    description:
      "Scaled direct-to-consumer brands through structured creative testing, lookalike audiences, and pixel-plus-server event deduplication.",
    tags: ["Meta Ads", "TikTok Ads", "TikTok Events API", "Funnel Strategy"],
  },
  {
    period: "2020 - 2021",
    role: "Google Ads & Analytics Specialist",
    company: "Performance Marketing Studio",
    description:
      "Managed Search, Display, and YouTube campaigns with keyword sculpting, negative keyword governance, and conversion tracking audits.",
    tags: ["Google Ads", "Search & YouTube", "Google Tag Manager", "Conversion Audits"],
  },
];

const WDark: FunctionComponent = () => {
  return (
    <div className="w-full min-h-screen relative bg-black overflow-x-hidden leading-[normal] tracking-[normal] text-lightgray-100 font-inter">
      <div className="pointer-events-none absolute inset-0 [background:linear-gradient(90deg,_rgba(79,_79,_79,_0.18)_7.14%,_rgba(0,_0,_0,_0)_7.14%),_linear-gradient(180deg,_rgba(128,_128,_128,_0.04)_4.17%,_rgba(0,_0,_0,_0)_4.17%)]" />

      <main className="relative z-[1] mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-12 flex flex-col items-stretch justify-start gap-20 sm:gap-28">
        <header className="w-full py-6 flex flex-row flex-wrap items-center justify-between gap-4 border-b border-solid border-gray-200/60">
          <a
            href="#"
            className="no-underline text-lg font-semibold tracking-tight text-lightgray-100 hover:text-white transition-colors"
          >
            TrackingbyGTM
          </a>
          <nav className="flex flex-row flex-wrap items-center gap-6 text-sm text-darkgray">
            <a
              href="#skills"
              className="no-underline text-darkgray hover:text-lightgray-100 transition-colors"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="no-underline text-darkgray hover:text-lightgray-100 transition-colors"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="no-underline text-darkgray hover:text-lightgray-100 transition-colors"
            >
              Experience
            </a>
            <a
              href="#contact"
              className="no-underline text-darkgray hover:text-lightgray-100 transition-colors"
            >
              Contact
            </a>
          </nav>
        </header>

        <section className="w-full flex flex-col items-start justify-start">
          <FrameComponent />
        </section>

        <section className="w-full flex flex-col items-center justify-center">
          <ComponentGrid />
        </section>

        <section
          id="projects"
          className="w-full flex flex-col items-center justify-start gap-12 sm:gap-16"
        >
          <h2 className="m-0 text-17xl leading-[40px] font-normal font-[inherit] text-lightgray-100 text-center mq850:text-10xl mq850:leading-[32px] mq450:text-3xl mq450:leading-[24px]">
            Projects
          </h2>
          <div className="w-full max-w-4xl flex flex-col gap-12">
            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="w-full flex flex-col md:flex-row items-start gap-6 md:gap-12"
              >
                <img
                  className="w-full md:w-[320px] lg:w-[360px] aspect-video rounded-lg border border-solid border-gray-200/70 object-cover shrink-0"
                  loading="lazy"
                  alt={project.title}
                  src={project.image}
                />
                <div className="flex-1 flex flex-col items-start justify-start gap-3 text-left">
                  <h3 className="m-0 text-5xl leading-[32px] font-semibold font-[inherit] text-lightgray-100 mq450:text-lgi mq450:leading-[26px]">
                    {project.title}
                  </h3>
                  <p className="m-0 text-base leading-[24px] text-darkgray">
                    {project.description}
                  </p>
                  <div className="flex flex-row flex-wrap items-start justify-start gap-2 pt-1 text-sm text-lightgray-100">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-gray-200 py-1.5 px-2.5 leading-[20px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="experience"
          className="w-full flex flex-col items-center justify-start gap-12 sm:gap-16"
        >
          <h2 className="m-0 text-17xl leading-[40px] font-normal font-[inherit] text-lightgray-100 text-center mq850:text-10xl mq850:leading-[32px] mq450:text-3xl mq450:leading-[24px]">
            Experience
          </h2>
          <div className="w-full max-w-4xl flex flex-col gap-12">
            {EXPERIENCES.map((exp) => (
              <div
                key={`${exp.period}-${exp.role}`}
                className="w-full flex flex-col md:flex-row items-start gap-3 md:gap-12 text-left"
              >
                <div className="w-full md:w-44 shrink-0 text-sm leading-[24px] text-darkgray">
                  {exp.period}
                </div>
                <div className="flex-1 flex flex-col items-start justify-start gap-3">
                  <div className="flex flex-row flex-wrap items-baseline gap-x-2 gap-y-1">
                    <h3 className="m-0 text-base leading-[24px] font-semibold font-[inherit] text-lightgray-100">
                      {exp.role}
                    </h3>
                    <span className="text-sm leading-[20px] font-semibold text-dimgray-100">
                      — {exp.company}
                    </span>
                  </div>
                  <p className="m-0 text-base leading-[24px] text-darkgray">
                    {exp.description}
                  </p>
                  <div className="flex flex-row flex-wrap items-start justify-start gap-2 pt-1 text-sm text-lightgray-100">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-gray-200 py-1 px-2.5 leading-[20px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <HorizontalBorder />
      </main>
      <WhatsAppButton />
    </div>
  );
};

export default WDark;
