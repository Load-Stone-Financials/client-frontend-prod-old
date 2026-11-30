import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { DataTable } from "../table/DataTable";
import { guarantorColumns } from "@/features/guarantorColumns";
import EmptyState from "../EmptyState";
import Button from "@/components/ui/Button";
import BaseDirectories from "@/baseDir/baseDirectories";
import DeleteGuarantorModal from "./DeleteGuarantorModal";
import SuccessModal from "./SuccessModal";
import { FormAlert } from "../onboarding/fields";
import { guarantorName, type Guarantor } from "@/types/guarantor";
import { listGuarantors, removeGuarantor } from "@/lib/guarantors";

export default function GuarantorTable() {
  const navigate = useNavigate();
  const [guarantors, setGuarantors] = useState<Guarantor[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [selected, setSelected] = useState<Guarantor | null>(null);
  const [removing, setRemoving] = useState(false);
  const [removeError, setRemoveError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const apply = useCallback((res: Awaited<ReturnType<typeof listGuarantors>>) => {
    if (res.ok) setGuarantors(res.data);
    else setLoadError(res.message);
  }, []);

  useEffect(() => {
    listGuarantors().then(apply);
  }, [apply]);

  const load = () => {
    setLoadError("");
    listGuarantors().then(apply);
  };

  const confirmRemove = async () => {
    if (!selected) return;
    setRemoving(true);
    setRemoveError("");
    const res = await removeGuarantor(selected._id);
    setRemoving(false);
    if (!res.ok) {
      setRemoveError(res.message);
      return;
    }
    setGuarantors((prev) => (prev ?? []).filter((g) => g._id !== selected._id));
    setSuccessMessage(`${guarantorName(selected)} has been removed.`);
    setSelected(null);
  };

  if (loadError) {
    return (
      <div className="space-y-3 py-2 text-start">
        <FormAlert>{loadError}</FormAlert>
        <Button content="Try again" classes="primary-btn btn-md" onClick={load} />
      </div>
    );
  }

  if (!guarantors) {
    return (
      <div aria-busy="true">
        <Skeleton height={44} count={3} className="mb-2" />
      </div>
    );
  }

  if (guarantors.length === 0) {
    return (
      <EmptyState
        title="No guarantors yet"
        imageSrc={`${BaseDirectories.IMAGES_DIR}/dashboard/empty.png`}
        message="Add someone who knows your business. We'll email them to confirm they agree to be your guarantor."
        actionButton={<Button content="Add a guarantor" classes="primary-btn btn-md" onClick={() => navigate("/dashboard/guarantors/add")} />}
      />
    );
  }

  return (
    <div>
      <DataTable
        data={guarantors}
        columns={guarantorColumns(
          (g) => navigate(`/dashboard/guarantors/${g._id}`),
          (g) => {
            setRemoveError("");
            setSelected(g);
          },
        )}
        pageSize={10}
      />
      <DeleteGuarantorModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        onConfirm={confirmRemove}
        guarantor={selected}
        isDeleting={removing}
        error={removeError}
      />
      <SuccessModal
        isOpen={Boolean(successMessage)}
        onClose={() => setSuccessMessage("")}
        title="Guarantor removed"
        message={successMessage}
      />
    </div>
  );
}
