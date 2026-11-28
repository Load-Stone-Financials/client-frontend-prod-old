import Icon from "@mdi/react";
import BaseDirectories from "../../baseDir/baseDirectories";
import { mdiArrowRight } from "@mdi/js";
import { Link } from "react-router-dom";
import { SIGNUP_LINK } from "@/types/onboarding";

export default function GetLoan() {
  return (
    <section
      className="min-h-screen py-12"
      style={{
        backgroundImage: "url('/images/landing/bg2.webp')",
        backgroundSize: "center",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {" "}
      <div className="text-center" data-aos="fade-up">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-inter max-w-3xl text-center mx-auto mb-2">
          Get Easy and Instant Loan For Your Business
        </h2>
      </div>
      <div
        className="flex md:flex-row flex-col px-2 items-center mx-4 text-center justify-between gap-8  my-12 min-h-4/5 md:mx-20 "
        data-aos="fade-right"
        data-aos-offset="70"
        data-aos-delay="0"



        data-aos-once="true"
      >
        {" "}
        <div className="flex flex-col bg-brand-white p-4 rounded-xl shadow-md items-center gap-4 w-full max-w-[400px] lg:h-[620px]">
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.IMAGES_DIR}/landing/wwd1.webp`}
            alt="Market trader measuring grain at her stall"
            className=""
          />
          <div className="text-start mt-4">
            <h4 className="text-[28px] font-medium">
              Working Capital Financing
            </h4>
            <p className="text-xl mt-4">
              We can help you get the working capital you need to succeed. Apply
              now and expand your business
            </p>
            <Link
              to={SIGNUP_LINK}
              className="mt-4 inline-flex min-h-11 items-center font-bold text-brand-purple underline-offset-4 hover:underline"
            >
              Apply now
              <Icon className="ml-2" path={mdiArrowRight} size={1} aria-hidden="true" />
            </Link>
          </div>
        </div>{" "}
        <div className="flex flex-col bg-brand-white p-4 rounded-xl shadow-md items-center gap-4 w-full max-w-[400px] lg:h-[620px]">
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.IMAGES_DIR}/landing/wwd2.webp`}
            alt="Trader seated among baskets of produce at a market"
            className="rounded-xl"
          />
          <div className="text-start mt-4">
            <h4 className="text-[28px] font-medium">
              Local Purchase Order Financing
            </h4>
            <p className="text-xl mt-4">
              We can help you take on larger orders and grow your business.
              Apply now and see the difference
            </p>
            <Link
              to={SIGNUP_LINK}
              className="mt-4 inline-flex min-h-11 items-center font-bold text-brand-purple underline-offset-4 hover:underline"
            >
              Apply now
              <Icon className="ml-2" path={mdiArrowRight} size={1} aria-hidden="true" />
            </Link>
          </div>
        </div>{" "}
        <div className="flex flex-col bg-brand-white p-4 rounded-xl shadow-md items-center gap-4 w-full max-w-[400px] lg:h-[620px]">
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.IMAGES_DIR}/landing/wwd3.webp`}
            alt="Shopkeeper in an apron standing in front of stocked shelves"
            className=""
          />
          <div className="text-start mt-4">
            <h4 className="text-[28px] font-medium">
              Invoice Discount Finance
            </h4>
            <p className="text-xl mt-4">
              We can help you improve your cash flow and keep your business
              running smoothly. Apply now and grow your business
            </p>
            <Link
              to={SIGNUP_LINK}
              className="mt-4 inline-flex min-h-11 items-center font-bold text-brand-purple underline-offset-4 hover:underline"
            >
              Apply now
              <Icon className="ml-2" path={mdiArrowRight} size={1} aria-hidden="true" />
            </Link>
          </div>
        </div>{" "}
      </div>
    </section>
  );
}
