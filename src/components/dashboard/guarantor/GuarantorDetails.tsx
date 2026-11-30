import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Icon from "@mdi/react";
import { mdiAccountCircle, mdiArrowLeft } from "@mdi/js";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Button from "@/components/ui/Button";
import DeleteGuarantorModal from "./DeleteGuarantorModal";
import { FormAlert } from "../onboarding/fields";
import GuarantorStatusBadge from "./GuarantorStatusBadge";
import { formatDate } from "@/lib/format";
import { getGuarantor, removeGuarantor } from "@/lib/guarantors";
import { guarantorName, type Guarantor } from "@/types/guarantor";

const DetailItem = ({ label, value }: { label: string; value?: string | null }) => (
  <div className="rounded-lg bg-gray-50 p-4">
    <p className="mb-1 text-sm text-gray-500">{label}</p>
    <p className="font-medium text-gray-900">{value || "—"}</p>
  </div>
);

export default function GuarantorDetails() {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [guarantor, setGuarantor] = useState<Guarantor | null>(null);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [removeError, setRemoveError] = useState("");

  useEffect(() => {
    getGuarantor(id).then((r) => (r.ok ? setGuarantor(r.data) : setError(r.message)));
  }, [id]);

  const back = () => navigate("/dashboard/guarantors");

  const remove = async () => {
    setRemoving(true);
    setRemoveError("");
    const r = await removeGuarantor(id);
    setRemoving(false);
    if (r.ok) back();
    else setRemoveError(r.message);
  };

  const header = (
    <div className="flex items-center justify-between gap-3 border-b border-gray-200 px-4 py-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button type="button" onClick={back} className="rounded-full p-2 transition hover:bg-gray-100" aria-label="Back to guarantors">
          <Icon path={mdiArrowLeft} size={1} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-brand-purple">Guarantor</h1>
      </div>
      {guarantor && <GuarantorStatusBadge status={guarantor.status} />}
    </div>
  );

  if (error) {
    return (
      <div className="bg-white text-start shadow-2xl">
        {header}
        <div className="space-y-4 p-6">
          <FormAlert>{error}</FormAlert>
          <Button content="Back to guarantors" classes="primary-btn btn-md" onClick={back} />
        </div>
      </div>
    );
  }

  if (!guarantor) {
    return (
      <div className="bg-white text-start shadow-2xl" aria-busy="true">
        {header}
        <div className="p-6">
          <Skeleton height={80} />
          <Skeleton height={200} className="mt-4" />
        </div>
      </div>
    );
  }

  const g = guarantor;
  const name = guarantorName(g);
  const statusNote =
    g.status === "accepted"
      ? "They've accepted and added their details."
      : g.status === "rejected"
        ? "They declined to be your guarantor."
        : "We've emailed them. They'll show as accepted once they confirm.";

  return (
    <div className="bg-white text-start shadow-2xl">
      <title>{`${name} - Loadstone Financial`}</title>
      {header}
      <div className="p-4 sm:p-6">
        <div className="mb-6 flex items-center gap-4 border-b border-gray-200 pb-6">
          <div className="flex size-16 items-center justify-center rounded-full bg-brand-purple-tint">
            <Icon path={mdiAccountCircle} size={2.4} className="text-brand-purple" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{name}</h2>
            <p className="text-sm text-gray-600">{statusNote}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <DetailItem label="Email" value={g.email} />
          <DetailItem label="Mobile number" value={g.phoneNumber} />
          <DetailItem label="How they know you" value={g.relationship} />
          <DetailItem label="Added" value={g.createdAt ? formatDate(g.createdAt) : null} />
          {g.status === "accepted" && (
            <>
              <DetailItem label="Occupation" value={g.occupation} />
              <DetailItem label="Company" value={[g.roleInCompany, g.company].filter(Boolean).join(", ")} />
              <DetailItem label="Address" value={[g.address, g.city, g.state, g.country].filter(Boolean).join(", ")} />
            </>
          )}
        </div>

        {g.status !== "accepted" && (
          <div className="mt-8">
            <button type="button" onClick={() => setConfirming(true)} className="text-sm font-semibold text-red-700 hover:underline">
              Remove this guarantor
            </button>
          </div>
        )}
      </div>
      <DeleteGuarantorModal
        isOpen={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={remove}
        guarantor={g}
        isDeleting={removing}
        error={removeError}
      />
    </div>
  );
}
