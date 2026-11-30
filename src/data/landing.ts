import { WALLET_ENABLED } from "@/lib/features";
import {
  mdiAccountDetails,
  mdiAccountGroup,
  mdiCogOutline,
  mdiFinance,
  mdiFrequentlyAskedQuestions,
  mdiHandCoin,
  mdiNotebook,
  mdiPoll,
  mdiSquareEditOutline,
  mdiViewDashboard,
  mdiWallet,
} from "@mdi/js";

export const navLink = [
  // { text: "Home", url: "/" },
  {
    text: "Products",
    url: "/",
  },
  {
    text: "Business",
    url: "/business",
  },
  {
    text: "About Us",
    url: "/about-us",
  },
  {
    text: "Support",
    url: "/contact-us",
  },
];

export const productLinks = [
  {
    icon: mdiPoll,
    text: "Finance",
    url: "/finance",
    description:
      "Inventory financing, Asset financing, Working Capital, Local Purchase order and Invoice Discounting.",
    comingSoon: false,
  },

  {
    icon: mdiPoll,
    text: "Saving & Investment",
    url: "/Saving-Investment",
    description: "Save with ARM and Lend with Loadstone",
    comingSoon: false,
  },
  // {
  //   icon: mdiCreditCard,
  //   text: "Payments",
  //   url: "/payments",
  //   description: "Free Transfers and Bills Payment",
  //   comingSoon: false,
  // },
];

export const supportLinks = [
  {
    icon: mdiAccountDetails,
    text: "Contact us",
    url: "/contact-us",
    comingSoon: false,
  },
  {
    icon: mdiFrequentlyAskedQuestions,
    text: "FAQ",
    url: "/faq",
    comingSoon: false,
  },
  {
    icon: mdiSquareEditOutline,
    text: "Terms and condition",
    url: "/T&C",
    comingSoon: false,
  },
  {
    icon: mdiNotebook,
    text: "Blog",
    url: "/blog",
    comingSoon: false,
  },
];

export const sideBar = [
  {
    text: "Dashboard",
    url: "/dashboard",
    icon: mdiViewDashboard,
  },
  {
    text: "Loans",
    url: "/dashboard/loans",
    icon: mdiHandCoin,
  },
  {
    text: "Guarantors",
    url: "/dashboard/guarantors",
    icon: mdiAccountGroup,
  },
  // Savings & investment is hidden for now (it pays from the wallet).
  ...(WALLET_ENABLED
    ? [
        {
          text: "Invest",
          url: "/dashboard/invest",
          icon: mdiFinance,
        },
      ]
    : []),
  // Wallet is hidden until the VFD wallet goes live (VITE_ENABLE_WALLET).
  ...(WALLET_ENABLED
    ? [
        {
          text: "Wallet",
          url: "/dashboard/wallet",
          icon: mdiWallet,
        },
      ]
    : []),
  {
    text: "Settings",
    url: "/dashboard/settings",
    icon: mdiCogOutline,
  },
];
