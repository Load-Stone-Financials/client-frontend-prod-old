import { mdiCircleSmall } from "@mdi/js";
import Icon from "@mdi/react";
import BaseDirectories from "../../baseDir/baseDirectories";
import FundingAccordion from "@/components/landingSections/FundingAccordion";


export default function WhatWeDo() {
  return (
    <section className="md:mt-10 mx-auto">
      <div className="grid md:grid-cols-2 grid-rows-1 px-2 md:mb-36 items-start justify-center mx-4 text-center gap-10 md:mx-20 my-8">
        <div className="flex md:justify-end justify-center items-end">
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.IMAGES_DIR}/landing/wwd4.webp`}
            alt="Smiling market vendor leaning on her stall"
            className="h-auto max-h-[450px] w-auto max-w-full"
          />
        </div>

        <div className="flex flex-col justify-center">
          <div className="text-md -ml-6 text-brand-purple/50 flex text-start items-center font-bold mb-4">
            {" "}
            <Icon path={mdiCircleSmall} size={3} className="" />{" "}
            <span className="uppercase -ml-4">What We Do</span>
          </div>
          <div className="flex flex-col justify-self-start font-inter items-start gap-6 md:mt-2 text-center">
            <p className="max-w-lg text-start font-medium leading-10 text-lg text-gray-600">
              We offer Hassle-free B2B financing with zero collateral.
            </p>
            <div className="flex justify-center items-center gap-4">
              {/* <div className="before:content-[''] before:block before:w-2 before:h-32 before:bg-brand-purple before:mx-auto before:my-4" /> */}
              <div className="text-start max-w-lg ">
                {" "}
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium mb-4 text-gray-600 ">
                  Fast-moving consumer goods (FMCG)
                </h2>
                <p className="max-w-xs">
                  Tap into flexible financing to maintain inventory levels and
                  respond promptly to market opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold font-inter max-w-3xl text-center mx-auto mb-2">
          Secure instant funding for your business with ease
        </h2>
      </div>
      <div
        className="min-h-[350px] flex items-end"
        style={{
          backgroundImage: "url('/images/landing/bg2.webp')",
          backgroundSize: "center",
          backgroundPosition: "start",
          backgroundRepeat: "no-repeat",
        }}
      >
        <FundingAccordion className="pb-6" />
      </div>
    </section>
  );
}
