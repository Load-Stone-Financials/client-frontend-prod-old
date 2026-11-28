import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { mdiMinus, mdiPlus } from "@mdi/js";
import Icon from "@mdi/react";
import { SIGNUP_LINK } from "@/types/onboarding";

const products = [
  {
    id: "01",
    title: "Operating capital financing",
    description:
      "Secure essential working capital today and start expanding your business. Apply now to get started.",
  },
  {
    id: "02",
    title: "Local Purchase Order Financing",
    description:
      "Secure essential working capital today and start expanding your business. Apply now to get started.",
  },
  {
    id: "03",
    title: "Invoice Discount Finance",
    description:
      "Secure essential working capital today and start expanding your business. Apply now to get started.",
  },
];

type Props = {
  className?: string;
};

/** Expandable list of financing products, shared by the home and business pages. */
export default function FundingAccordion({ className = "" }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);
  const baseId = useId();

  return (
    <div
      className={`grid w-full grid-cols-1 items-start justify-items-center gap-4 px-4 md:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      {products.map((product) => {
        const isOpen = openId === product.id;
        const panelId = `${baseId}-panel-${product.id}`;
        const buttonId = `${baseId}-button-${product.id}`;

        return (
          <div
            key={product.id}
            className="w-full max-w-[400px] rounded-xl bg-brand-white shadow-md transition-shadow duration-300 hover:shadow-lg"
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : product.id)}
                className="flex min-h-14 w-full items-center gap-3 rounded-xl p-4 text-start transition-colors hover:bg-brand-purple/5"
              >
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-purple text-xs font-bold text-white"
                  aria-hidden="true"
                >
                  {product.id}
                </span>
                <span className="flex-1 font-inter text-lg font-medium text-brand-ink">
                  {product.title}
                </span>
                <Icon
                  path={isOpen ? mdiMinus : mdiPlus}
                  size={1}
                  className="shrink-0 text-brand-purple"
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-4 pb-5"
            >
              <p className="max-w-prose text-start text-gray-700">
                {product.description}
              </p>
              <Link
                to={SIGNUP_LINK}
                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-brand-purple-tint px-4 text-sm font-semibold text-brand-purple transition-colors hover:bg-brand-purple hover:text-white"
              >
                Apply now
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
