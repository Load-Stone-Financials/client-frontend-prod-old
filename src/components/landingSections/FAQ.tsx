import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

const faqs = [
  {
    q: "What is Loadstone?",
    a: "Loadstone is a digital financial platform that provides accessible loans and investment opportunities.",
  },
  {
    q: "What are the benefits of using Loadstone?",
    a: "You get fast loan processing, flexible repayment, and secure investment options.",
  },
  {
    q: "How do I qualify for a Loadstone loan?",
    a: "You can qualify by meeting our basic requirements: valid ID, business verification, and good credit behavior.",
  },
  {
    q: "I just started my business, do I qualify for a loan?",
    a: "Yes, startup owners may qualify depending on eligibility checks and documentation.",
  },
  {
    q: "What happens when I cannot repay my loan on time?",
    a: "Late payments may attract penalties. Contact support early for repayment restructuring options.",
  },
  {
    q: "How does Insurance work on Loadstone?",
    a: "Insurance protects your business, ensuring your loan obligations are covered in unexpected situations.",
  },
  {
    q: "What are the Insurance Package Plan available?",
    a: "We offer multiple tiers of insurance depending on business size and loan type.",
  },
  {
    q: "How do I Save on Loadstone?",
    a: "You can save by joining our savings plans with competitive interest rates.",
  },
  {
    q: "What is the minimum amount I can invest?",
    a: "You can start investing with as little as ₦5,000 depending on the plan selected.",
  },
  {
    q: "Is Loadstone a Bank?",
    a: "No, Loadstone is a licensed financial services provider but operates digitally.",
  },
];

export default function FAQSection({ asPageTitle = false }: { asPageTitle?: boolean }) {
  const Heading = asPageTitle ? "h1" : "h2";
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div
      id="faq"
      className="w-full bg-brand-white  mx-auto flex flex-col gap-4 py-16 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {" "}
        <div
          className="md:col-span-1 text-center"
          data-aos="fade-up"

        >
          <Heading className="text-4xl md:text-5xl font-bold text-brand-purple leading-tight mb-4">
            Frequently Asked Questions
          </Heading>
        </div>
        <div
          className="md:col-span-2 space-y-4  "
          data-aos="fade-left"

        >
          {" "}
          {faqs.map((item, index) => (
            <>
              <div className="border-b border-gray-300 mb-6" />
              <div
                key={index}
                className="relative bg-brand-purple-tint rounded-3xl px-6 py-5"
              >
                <button
                  className="w-full font-semibold flex justify-between items-center text-left text-gray-900"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                >
                  <span>{item.q}</span>
                  <div className="absolute -top-4 -right-1 w-12 h-10 bg-white rounded-lg "></div>
                  <ChevronDown
                    className={`text-brand-purple transition-transform duration-300 absolute right-4 top-2 -translate-y-1/2 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    size={18}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-40 mt-3" : "max-h-0"
                  }`}
                >
                  <p className="text-sm text-start text-gray-700 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            </>
          ))}
          <div className="mt-14 text-sm text-gray-600">
            <p>Have more questions?</p>
            <button className="mt-2 inline-flex items-center gap-1 text-brand-purple font-medium hover:underline">
              Chat with us{" "}
              <ChevronRight
                className="border-2 rounded-full border-brand-purple-light"
                size={16}
              />
            </button>
          </div>{" "}
        </div>
      </div>
    </div>
  );
}

// <div id="faq" className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 py-16 px-6">
//   {/* left */}
//   <div className="md:col-span-1 text-start" data-aos="fade-up">
//     <h2 className="text-4xl font-bold text-brand-purple leading-tight">
//       Frequently Ask Questions
//     </h2>
//     <div className="mt-14 text-sm text-gray-600">
//       <p>Have more questions?</p>
//       <button className="mt-2 inline-flex items-center gap-1 text-brand-purple font-medium hover:underline">
//         Chat with us <ChevronRight className="border-2 rounded-full border-brand-purple-light" size={16} />
//       </button>
//     </div>
//   </div>

//   {/* rigght faq list */}
//   <div className="md:col-span-2 space-y-4" data-aos="fade-left">
//     {faqs.map((item, index) => (
//       <div key={index} className="border-b border-gray-300 pb-3">
//         <button
//           className="w-full font-bold flex justify-between items-center text-left text-gray-800"
//           onClick={() => setOpenIndex(openIndex === index ? null : index)}
//         >
//           {item.q}
//           <ChevronDown
//             className={`transition-transform ${
//               openIndex === index ? "rotate-180" : "rotate-0"
//             }`}
//             size={18}
//           />
//         </button>
//         {openIndex === index && (
//           <p className="mt-3 text-start text-sm text-gray-600 leading-relaxed">
//             {item.a}
//           </p>
//         )}
//       </div>
//     ))}
//   </div>
// </div>
