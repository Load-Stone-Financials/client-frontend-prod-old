import BaseDirectories from "../../baseDir/baseDirectories";
import LandingLayout from "../../components/_shared/LandingLayout";
import { Link } from "react-router-dom";
import CtaBand from "@/components/site/CtaBand";
import { Container } from "@/components/site/ui";
import Aurora from "@/components/site/Aurora";

const paragraphs = [
  "Following the August U.S inflation report which revealed that prices grew faster than expected, Bitcoin and crypto assets greatly fell in value on Tuesday, on high indication that the Federal Reserve will likely raise interest rates by another 0.75% the following week.",
  "The crypto market is back to below a trillion-dollar market value as about $89 billion worth of crypto got evaporated.",
  "About 97k traders have liquidated positions totalling more than $357 million in the crypto derivatives market today, with long BTC positions accounting for about 75% of those transactions.",
  "The leading cryptocurrency recently traded just around $20,300, down more than 7% from the previous day, and dropped significantly for the day.",
  "Bitcoin fell more than 5% in the hour following the CPI release and continued to fall, from where it had been hovering around $22,500 shortly before the report was released.",
  "Ether, the second-largest cryptocurrency by market value, followed a similar pattern as inflation worries overrode Merge exuberance and was trading under $1,600, down roughly 6% from the previous day.",
  "Thursday is the scheduled day for The Merge, which will convert Ethereum’s blockchain from a slower, more energy-intensive proof-of-work protocol to a proof-of-stake one.",
  "However, recent ETH activity, even before the dismal CPI, has suggested that the biggest price increases have already taken place.",
  "A number of market pundits anticipate that since risk asset sentiment may be so negative right now that there may be little opportunity for markets to rise over this year as the prospect of high inflation provides the Fed more room to raise rates faster than most investors are assuming.",
];

export default function BlogMain() {
  return (
    <LandingLayout>
      <title>97k Crypto Investors Burnt As High US Inflation Data Wipes Out $89 Billion Market Value · Loadstone</title>
      <article>
        <header className="relative isolate overflow-hidden bg-brand-surface pt-32 pb-12 sm:pt-40">
          <Aurora />
          <div className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_80%_20%,black,transparent_70%)]" aria-hidden="true" />
          <Container className="max-w-[860px]">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-brand-body">
                <li>
                  <Link to="/blog" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
                    News
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>Finance</li>
              </ol>
            </nav>
            <h1 className="mt-5 font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.02em] text-brand-ink sm:text-[2.75rem]">
              97k Crypto Investors Burnt As High US Inflation Data Wipes Out $89 Billion Market Value
            </h1>
            <div className="mt-6 flex items-center gap-4">
              <img src={`${BaseDirectories.BLOG_MAIN_DIR}/Author.png`} alt="" className="h-12 w-12 rounded-full object-cover" />
              <div className="text-sm">
                <p className="font-semibold text-brand-ink">Kehinde Stephen</p>
                <p className="text-brand-body">
                  <time>September 14, 2022</time> · 2 min read
                </p>
              </div>
            </div>
          </Container>
        </header>

        <Container className="max-w-[860px] pb-24">
          <img
            src={`${BaseDirectories.IMAGES_DIR}/site/naira.webp`}
            alt="Folded naira notes"
            className="-mt-2 aspect-[16/8] w-full rounded-[2rem] object-cover"
          />
          <div className="mx-auto mt-12 max-w-[60ch] space-y-6 text-lg leading-[1.75] text-brand-ink/90">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="text-base font-semibold text-brand-body">Source: Nairametrics</p>
          </div>
        </Container>
      </article>
      <CtaBand title="Fund your next move." body="Collateral-free financing for restocks, purchase orders and invoices." />
    </LandingLayout>
  );
}
