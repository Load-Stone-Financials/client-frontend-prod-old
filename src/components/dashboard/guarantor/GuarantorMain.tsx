import Button from "@/components/ui/Button";
import GuarantorTable from "./GuarantorTable";
import { useNavigate } from "react-router-dom";

export default function GuarantorMain() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-start shadow-2xl">
      <title>Guarantors - Loadstone Financial</title>
      <div className="flex flex-wrap items-start justify-between gap-3 px-4 py-4 sm:px-6">
        <div>
          <h1 className="text-sm font-bold text-brand-purple sm:text-base">Guarantors</h1>
          <p className="mt-1 max-w-xl text-sm text-gray-600">
            People who vouch for your business. Each one gets an email from us and confirms before they count.
          </p>
        </div>
        <Button content="Add a guarantor" classes="primary-btn btn-sm sm:btn-md" onClick={() => navigate("/dashboard/guarantors/add")} />
      </div>
      <div className="px-4 py-4 sm:px-6">
        <GuarantorTable />
      </div>
    </div>
  );
}
