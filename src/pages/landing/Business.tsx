import LoanCalc from "@/components/landingSections/LoanCalc";
import LandingLayout from "../../components/_shared/LandingLayout";
import Button from "@/components/ui/Button";
import Download from "@/components/landingSections/Download";
import Icon from "@mdi/react";
import { mdiCircleSmall } from "@mdi/js";
import BaseDirectories from "@/baseDir/baseDirectories";
import { SIGNUP_LINK } from "@/types/onboarding";
import FundingAccordion from "@/components/landingSections/FundingAccordion";



export default function Business() {
  return (
    <LandingLayout>
      <title>Business</title>
      <meta name="description" content="Loadstone Business" />
      <section className="">
        <div
          className=""
          style={{
            backgroundImage: "url('/images/landing/herobg2.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {" "}
          <div
            className="px-2 flex md:flex-row flex-col pt-10 text-center justify-between gap-2 md:mx-20"
            data-aos="fade-right"
            data-aos-offset="70"
            data-aos-delay="0"



            data-aos-once="true"
          >
            <div className="text-white text-start flex flex-col mt-20 gap-6 ">
              <h3 className="uppercase text-start text-brand-purple-light">
                {" "}
                Why Loadstone?
              </h3>
              <h1 className="text-5xl font-bold mb-4 md:max-w-lg">
                Build Wealth and Grow Bigger with Loadstone
              </h1>
              <p className="text-xl md:max-w-md">
                Across every sector, Loadstone provides tailored financing
                solutions designed to fuel your growth and success.
              </p>
              <div className="mt-8">
                <Button route={SIGNUP_LINK} content="Get Loan" classes="secondary-btn btn-sm !rounded-md" />
              </div>
            </div>
            <div className="flex items-center justify-center text-white">
              <img
                src={`${BaseDirectories.IMAGES_DIR}/landing/business/hero.webp`}
                alt="Illustration of cash and coins beside a shield, with badges for customer delight, speedy approvals and revenue increase"
                className="max-w-full md:mt-16"
              />
            </div>
          </div>{" "}
        </div>
        <div className="">
          <h2 className="text-center text-5xl font-semibold max-w-4xl mx-auto mt-6">
            Secure instant funding for your business with ease
          </h2>
          <FundingAccordion className="pb-6 mt-12" />
        </div>
      </section>
      <div className="text-center flex flex-col justify-center items-center">
        <div className="text-xmd text-brand-purple flex justify-center items-center font-bold mb-4">
          {" "}
          <Icon path={mdiCircleSmall} size={3} />{" "}
          <span className="-ml-4 uppercase">how it works</span>{" "}
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-inter font-semibold mb-8 mx-2 max-w-5xl text-center">
          Get the funding your business needs to grow
        </h2>
      </div>
      <div className="max-w-xl mx-auto">
        <LoanCalc />
      </div>
      <div
        className="flex flex-col justify-center items-center px-6 py-10 gap-2"
        data-aos="fade-right"
        data-aos-offset="70"
        data-aos-delay="0"



        data-aos-once="true"
      >
        <div className="flex md:flex-row flex-col justify-between items-center gap-6">
          <div className="flex justify-start items-center gap-2 mb-2">
            <div className="before:content-[''] before:block before:w-2 before:h-32 before:bg-brand-purple before:mx-auto before:my-4" />
            <div className="text-start">
              <h2 className="text-brand-purple text-4xl font-bold mb-2">
                Create an account
              </h2>
              <p className="text-md flex items-center justify-start max-w-[320px]">
                Create an Account with Loadstone and access funding to grow your
                business
              </p>
            </div>
          </div>
          <div className="flex justify-start items-center gap-2 mb-2">
            <div className="before:content-[''] before:block before:w-2 before:h-32 before:bg-brand-yellow before:mx-auto before:my-4" />
            <div className="text-start">
              <h2 className="text-brand-yellow text-4xl font-bold mb-2">
                Complete profile
              </h2>
              <p className="text-md flex items-center justify-start max-w-[320px]">
                Complete your profile by telling about your business and
                uploading documents to verify your business.
              </p>
            </div>
          </div>
          <div className="flex justify-start items-center gap-2 mb-2">
            <div className="before:content-[''] before:block before:w-2 before:h-24 before:bg-brand-purple before:mx-auto before:my-4" />
            <div className="text-start">
              <h2 className="text-brand-purple text-4xl font-bold mb-2">
                Apply for loan
              </h2>
              <p className="text-md flex items-center justify-start max-w-[320px]">
                Apply for our lending financial solution no long forms or
                collateral
              </p>
            </div>
          </div>
        </div>
        <div className=" flex items-center justify-center w-full mt-8">
          <Button route={SIGNUP_LINK}
            content="Take Loan"
            classes="primary-btn btn-md w-full "
          />
        </div>
      </div>

      <Download />
    </LandingLayout>
  );
}
