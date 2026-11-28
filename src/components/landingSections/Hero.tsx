import BaseDirectories from "../../baseDir/baseDirectories";
import Button from "../ui/Button";
import { SIGNUP_LINK } from "@/types/onboarding";

export default function Hero() {
  return (
    <section
      className=""
      style={{
        backgroundImage: "url('/images/landing/herobg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="grid grid-cols-1 md:grid-cols-2 grid-rows-1 pl-2  items-center pt-20 text-center justify-between h-full gap-2"
        data-aos="fade-right"
        data-aos-offset="70"
        data-aos-delay="0"



        data-aos-once="true"
      >
        <div className="text-white text-start flex flex-col mt-20 gap-6 mb-6 px-4 md:px-0 md:ml-36 min-w-0">
          <h1 className="mb-4 text-[2.5rem] leading-[1.1] font-normal text-balance sm:text-5xl lg:text-6xl md:max-w-2xl">
            Empowering <br className="hidden sm:inline" /> MSMEs Through Financial Inclusion
          </h1>
          <p className="text-lg sm:text-xl max-w-md">
            Access the financing you need to stock inventory, meet large orders,
            and expand your business.
          </p>
          <div className="mt-8">
            <Button route={SIGNUP_LINK}
              content="Create an Account"
              classes="secondary-btn btn-sm "
            />
          </div>
        </div>
        <div className="flex items-center justify-center text-white">
          <img
            src={`${BaseDirectories.IMAGES_DIR}/landing/hero.webp`}
            alt="Loadstone app on a tablet showing approved and paid loans and a Get Loan button"
            className="max-w-full md:mt-26 mb-0"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
