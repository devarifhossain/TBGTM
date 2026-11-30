import { FunctionComponent } from "react";

export type FrameComponentType = {
  className?: string;
};

const FrameComponent: FunctionComponent<FrameComponentType> = ({
  className = "",
}) => {
  return (
    <div
      className={`w-full flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-12 text-left text-lightgray-100 font-inter ${className}`}
    >
      <div className="w-full md:flex-1 max-w-xl flex flex-col items-start justify-start gap-4">
        <h1 className="m-0 text-77xl tracking-[-3px] leading-[1.05] font-normal font-[inherit] mq1225:text-[64px] mq850:text-29xl mq450:text-10xl">
          Arif Hossain
        </h1>
        <h2 className="m-0 text-11xl tracking-[-0.75px] leading-[1.2] font-normal font-[inherit] text-transparent !bg-clip-text [background:linear-gradient(90deg,_#d6d3d1,_#57534e)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] mq850:text-5xl mq450:text-lg">
          Performance Marketing Specialist
        </h2>
        <p className="m-0 py-4 text-xl tracking-[-0.5px] leading-[1.6] font-normal text-darkgray mq450:text-base">
          I am a results-driven digital marketer specializing in paid media
          campaigns and accurate conversion attribution. I help businesses scale
          profitably through Google Ads, Meta Ads, TikTok Ads, and Server-Side
          Conversion Tracking—building data-backed acquisition funnels,
          optimizing ROAS, and ensuring reliable first-party event tracking
          across web and server environments.
        </p>
        <div className="flex flex-row flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="no-underline cursor-pointer [border:none] py-3.5 px-6 bg-white rounded-9980xl flex flex-row items-center justify-center hover:bg-gainsboro-200 transition-colors"
          >
            <span className="text-sm font-medium leading-[20px] font-inter text-gray-100">
              Contact Me
            </span>
          </a>
          <a
            href="tel:+8801749827904"
            className="no-underline py-3.5 px-6 rounded-9980xl border border-solid border-gray-200 text-sm font-medium leading-[20px] font-inter text-lightgray-100 hover:bg-gray-200 transition-colors"
          >
            +8801749827904
          </a>
        </div>
      </div>
      <div className="w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] lg:max-w-[500px] shrink-0">
        <img
          className="w-full aspect-square rounded-3xl object-cover block"
          loading="lazy"
          alt="Arif Hossain"
          src="/arifhossain.png"
        />
      </div>
    </div>
  );
};

export default FrameComponent;
