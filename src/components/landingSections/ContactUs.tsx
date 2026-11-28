import LandingLayout from "../../components/_shared/LandingLayout";
import BaseDirectories from '../../baseDir/baseDirectories';
import Button from '../ui/Button';
import {  FaInstagram, FaTwitter,  } from 'react-icons/fa';


export default function ContactUs() {
  return (
    <LandingLayout>
      <section className="font-montserrat w-full text-xl">
        <section className="w-full h-[600px] sm:h-[700px] md:h-[784px] bg-contactus text-white font-inter text-center overflow-hidden px-4">
          <div className="flex items-center justify-center text-center h-full">
            <h1 className="text-4xl md:text-[70px] font-bold md:w-full">
              Have questions? We're always
              <span className="block md:block"> available to answer them</span>
            </h1>
          </div>
        </section>

        <div className="w-full flex text-start justify-center py-12 md:px-16 md:py-20">
          <div className="max-w-7xl w-full md:h-[618px] grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left: Contact Form */}
            <div className="bg-white flex-1 max-w-[488px]  p-6 rounded-xl shadow-md">
              <form className="space-y-4">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-[18px]">Full name <span aria-hidden="true">*</span></label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:border-brand-purple"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-[18px]">
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    autoComplete="email"
                    required
                    type="email"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:border-brand-purple"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-[18px]">Message</label>
                  <textarea id="contact-message" name="message" className="w-full h-48 border border-gray-300 rounded-lg px-4 py-2 resize-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:border-brand-purple"></textarea>
                </div>
                <div className="flex justify-end">
                  <Button
                    classes="primary-btn btn-sm !py-5"
                    content="Send"
                    onClick={() => {}}
                  />
                </div>
              </form>
            </div>

            {/* Right: Image */}

            <div className="flex-2 mt-5 md:mt-0 items-center justify-center ">
              <div className="relative ">
                {/* Circular background element */}
                <div className=" absolute w-[200px] h-[200px] lg:w-[358px] lg:h-[359px] bg-brand-yellow rounded-full shadow-lg"></div>
                {/* Image container */}
                <div>
                  <img loading="lazy" decoding="async"
                    src={`${BaseDirectories.CONTACT_US_DIR}/contact.webp`}
                    alt="business woman"
                    className="object-cover w-full max-w-[703px] relative z-20 my-custom-class opacity-80% "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full bg-brand-purple-tint px-6 py-16 flex justify-center">
          <div className="max-w-5xl w-full text-center">
            {/* Heading */}
            <h2 className="text-3xl md:text-[48px] fw-700 font-bold font-inter mb-5">
              Still curious? Get in
              <br />
              touch with our team
            </h2>

            {/* Subheading */}
            <p className="text-brand-ink text-[18px] md:text-[20px] font-medium fw-600 max-w-5xl mx-auto ">
              Your satisfaction comes first! Our support team is available 24/7
              to help with any questions about Loadstone Finance and our
              services, including loans, investments, insurance, and more.
            </p>
            <p className="font-semibold mb-6">
              {" "}
              Reach out to us through your preferred channel:
            </p>

            {/* Social Icons */}
            <div className="flex justify-center gap-5 mb-10">
              <div className=" w-12 h-12 md:w-[60px] md:h-[60px] flex items-center justify-center text-white rounded-full">
                <img loading="lazy" decoding="async"
                  src={`${BaseDirectories.ICONS_DIR}/linkedin.png`}
                  alt="Linkedin icon"
                />
              </div>

              <div className="  w-12 h-12 md:w-[60px] md:h-[60px] flex items-center justify-center text-white rounded-full">
                <img loading="lazy" decoding="async"
                  src={`${BaseDirectories.ICONS_DIR}/facebook.png`}
                  alt="Facebook icon"
                />
              </div>

              <div className="bg-brand-purple w-12 h-12 md:w-[60px] md:h-[60px] flex items-center justify-center text-white rounded-full">
                <FaInstagram size={24} />
              </div>

              <div className="bg-brand-purple  w-12 h-12 md:w-[60px] md:h-[60px] flex items-center justify-center text-white rounded-full">
                <FaTwitter size={35} />
              </div>
            </div>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-15">
              {/* Card 1 */}
              {/* <div className="bg-white border border-brand-line rounded-xl p-6 ">
                <div className="bg-brand-purple w-12 h-12 flex items-center justify-center rounded-xl mx-auto mb-3">
                  <FaEnvelope color="#FFFFFF" />
                </div>
                <h3 className="font-bold text-lg">SEND US A MAIL</h3>
                <a
                  href="mailto:info@loadstonefinancials.com"
                  className="text-[#054B99] mt-1 hover:text-brand-purple transition"
                >
                  info@loadstonefinancials.com
                </a>
              </div> */}

              {/* Card 2 */}
              {/* <div className="bg-white border border-brand-line rounded-xl p-6 ">
                <div className="bg-brand-purple  w-12 h-12 flex items-center justify-center rounded-xl mx-auto mb-3">
                  <img loading="lazy" decoding="async"
                    src={`${BaseDirectories.ICONS_DIR}/Phone.png`}
                    alt=""
                  />
                </div>
                <h3 className="font-bold text-lg">GIVE US A CALL</h3>
                <p className="text-brand-black fw-400 text-[20px] mt-1">+234 810 000 0000</p>
              </div> */}

              {/* Card 3 */}
              {/* <div className="bg-white border border-brand-line rounded-xl p-6 ">
                <div className="bg-brand-purple w-12 h-12 flex items-center justify-center rounded-xl mx-auto mb-3">
                  <img loading="lazy" decoding="async"
                    src={`${BaseDirectories.ICONS_DIR}/whatsapp-icon.png`}
                    alt=""
                  />
                </div>

                <h3 className="font-bold text-lg">CHAT WITH US</h3>
                <p className="text-brand-black fw-400 text-[20px] mt-1">Chat with us on Whatsapp</p>
              </div> */}

              {/* Card 4 */}
              {/* <div className="bg-white border border-brand-line rounded-xl p-6 ">
                <div className="bg-brand-purple text-blue-700 w-12 h-12 flex items-center justify-center rounded-xl mx-auto mb-3">
                  <img loading="lazy" decoding="async"
                    src={`${BaseDirectories.ICONS_DIR}/telegram.png`}
                    alt=""
                  />
                </div>
                <h3 className="font-bold text-lg">JOIN OUR COMMUNITY</h3>
                <p className="text-brand-black fw-400 text-[20px] mt-1">Join other lenders on Telegram</p>
              </div> */}
            </div>
          </div>
        </div>
      </section>
    </LandingLayout>
  );
}
