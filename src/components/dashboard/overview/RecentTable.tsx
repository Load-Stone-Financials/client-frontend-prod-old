import { mdiChartBoxOutline, mdiDotsVertical } from "@mdi/js";
import Icon from "@mdi/react";
import { Link } from "react-router-dom";
import { recentTransactions as sampleTransactions } from "../../../data/dummy";
import { devSample, formatCurrency } from "../../../lib/utils";

// Replace with the transactions endpoint once it exists; production shows the empty state.
const recentTransactions = devSample(sampleTransactions);

export default function RecentTable() {
  return (
    <div className="flex flex-col w-full max-w-2xl space-y-4">
      <div className="bg-brand-white p-4 rounded-lg shadow-sm">
        <div className=" flex items-center justify-between mb-4">
          <div className="flex">
            {" "}
            <Icon
              path={mdiChartBoxOutline}
              size={1}
              className="text-gray-600 mr-2"
            />
            <span className="font-bold text-brand-purple ">Recent Transactions</span>
          </div>

          <Icon path={mdiDotsVertical} size={1} aria-hidden="true" />
        </div>
        {/* <div className="overflow-x-auto mt-4"></div>*/}
        {recentTransactions.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-500">
            No transactions yet. Wallet funding, transfers and loan repayments will show here.
          </p>
        )}
        <div className="space-y-4">
          {recentTransactions.map((tx, id) => (
            <div key={id} className="flex items-center justify-between gap-2 text-xs sm:text-sm flex-wrap sm:flex-nowrap">
              <div>
                <p className="text-sm text-gray-500">{tx.date}</p>
              </div>
              <div>
                <p className="font-medium">{tx.description}</p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs ${
                  tx.status === "Success"
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {tx.status}
              </span>
              <p className="font-semibold">{formatCurrency(tx.amount)}</p>
            </div>
          ))}
        </div>
      </div>
      <Link
        to="/dashboard/wallet"
        className="block border p-2 text-center font-bold hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
      >
        See all transactions
      </Link>
    </div>
  );
}
