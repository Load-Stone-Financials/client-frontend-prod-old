import NewsCard from "../components/_shared/NewsCard";

// Only one article exists today. Add new posts here as they are written.
const newsList = [
  {
    id: "crypto-inflation-sell-off",
    category: "Finance",
    date: "September 14, 2022",
    headline: "97k Crypto Investors Burnt As High US Inflation Data Wipes Out $89 Billion Market Value",
    excerpt:
      "Hotter-than-expected US inflation figures sent Bitcoin and Ether tumbling, pushing the crypto market back below a trillion dollars.",
    readTime: "2 min read",
    image: "/images/landing/BlogMain/IMAGE.webp",
    imageAlt: "Hands counting banknotes",
  },
];

export default function BlogPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {newsList.map((news) => (
        <NewsCard key={news.id} {...news} />
      ))}
    </div>
  );
}
