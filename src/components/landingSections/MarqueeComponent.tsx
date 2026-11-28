import Marquee from "react-fast-marquee";
import BaseDirectories from "../../baseDir/baseDirectories";
// import AOS from 'aos';
// import 'aos/dist/aos.css';

export default function MarqueeComponent() {
    // AOS.init();
  return (
    <>
    <h3 className="text-2xl font-medium my-6">Backed by strong partners</h3>
    <div className=" bg-brand-white">
      <Marquee speed={30} gradientColor="rgb(239, 240, 246)" pauseOnHover={true} >
        <div className="flex items-center space-x-10 px-10 py-5">
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.LOGOS_DIR}/marquee/arm.png`}
            alt="Loadstone"
          />
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.LOGOS_DIR}/marquee/onek.png`}
            alt="Loadstone"
          />
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.LOGOS_DIR}/marquee/buffex.png`}
            alt="Loadstone"
          />
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.LOGOS_DIR}/marquee/farmer.png`}
            alt="Loadstone"
          />
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.LOGOS_DIR}/marquee/glidex.png`}
            alt="Loadstone"
            // style={{ paddingTop: "30px" }}
          />
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.LOGOS_DIR}/marquee/smart.png`}
            alt="Loadstone"
          />
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.LOGOS_DIR}/marquee/terminal.png`}
            alt="Loadstone"
            // style={{ width: "280px" }}
          />
         
        </div>
      </Marquee>
    </div></>
  );
}
