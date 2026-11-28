import NewsCard from "../components/_shared/NewsCard";

const newsList = [
  {
    id: "1",
    category: "Finance",
    date: "September 14, 2025",
    headline: "97k Crypto Investors Burnt As High US Inflation Data Wipes Out $89 Billion Market Value",
    readTime: "2 min read",
    image: "/images/money.webp",
    bgGradient: "from-brand-purple-tint to-brand-surface",
  },
  {
    id: "2",
    category: "Finance",
    date: "September 14, 2025",
    headline: "97k Crypto Investors Burnt As High US Inflation Data Wipes Out $89 Billion Market Value",
    readTime: "2 min read",
    image: "/images/money.webp",
    bgGradient: "from-brand-purple-tint to-brand-surface",
  },
  {
    id: "3",
    category: "Finance",
    date: "September 14, 2025",
    headline: "97k Crypto Investors Burnt As High US Inflation Data Wipes Out $89 Billion Market Value",
    readTime: "2 min read",
    image: "/images/money.webp",
    bgGradient: "from-brand-purple-tint to-brand-surface",
  },
];


export default function BlogPage() {
  return (
    <div className="py-10 space-y-6 max-w-8xl mx-auto">
      {newsList.map((news) => (
        <NewsCard key={news.id} {...news} />
      ))}
    </div>
  );
}

