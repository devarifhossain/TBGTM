import { FunctionComponent } from "react";

export type HorizontalBorderType = {
  className?: string;
};

const HorizontalBorder: FunctionComponent<HorizontalBorderType> = ({
  className = "",
}) => {
  return (
    <footer
      id="contact"
      className={`w-full border-gray-200 border-t-[1px] border-solid flex flex-col items-center justify-center py-14 px-4 sm:px-8 gap-6 text-center text-base text-lightgray-100 font-inter ${className}`}
    >
      <h2 className="m-0 text-17xl leading-[40px] font-normal font-[inherit] mq850:text-10xl mq850:leading-[32px] mq450:text-3xl mq450:leading-[24px]">
        Get in Touch
      </h2>
      <p className="m-0 max-w-md text-darkgray leading-[24px]">
        Available for Google Ads, Meta Ads, TikTok Ads &amp; Server-Side
        Conversion Tracking projects.
      </p>
      <div className="flex flex-col items-center justify-center gap-3">
        <a
          href="mailto:office.tbgtm@gmail.com"
          className="text-lightgray-100 no-underline hover:text-white tracking-[-0.4px] leading-[24px] border-b border-solid border-gainsboro-100 pb-1 transition-colors"
        >
          office.tbgtm@gmail.com
        </a>
        <a
          href="tel:+8801749827904"
          className="text-lightgray-100 no-underline hover:text-white tracking-[-0.4px] leading-[24px] border-b border-solid border-gainsboro-100 pb-1 transition-colors"
        >
          +8801749827904
        </a>
      </div>
    </footer>
  );
};

export default HorizontalBorder;
