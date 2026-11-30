import { useRef, useState } from "react";
import { observer } from "mobx-react-lite";
import Button from "@/components/ui/Button";
import { lendingStore } from "@/mobx_stores/RootStore";
import { idTypeOptions } from "@/data/lending";
import { downscaleToJpeg } from "@/lib/image";
import { FormAlert, SelectField, TextField } from "./fields";

const MAX_ID_BYTES = 4_000_000;
const ACCEPTED = ["image/jpeg", "image/png", "application/pdf"];

function IdentityStepComponent({ onDone }: { onDone: () => void }) {
  const step = lendingStore.onboarding?.steps.find((s) => s.key === "identity");
  const idDone = step?.completed || step?.detail === "Selfie missing";
  const selfieDone = step?.completed === true;

  const [idType, setIdType] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [idError, setIdError] = useState("");
  const [uploading, setUploading] = useState(false);

  const [selfiePreview, setSelfiePreview] = useState("");
  const [selfieError, setSelfieError] = useState("");
  const [checkingFace, setCheckingFace] = useState(false);
  const selfieInput = useRef<HTMLInputElement>(null);

  const chooseFile = (f: File | undefined) => {
    setIdError("");
    if (!f) return setFile(null);
    if (!ACCEPTED.includes(f.type)) return setIdError("Upload a JPG, PNG or PDF file.");
    if (f.size > MAX_ID_BYTES) return setIdError("That file is over 4MB. Take a smaller photo or compress the PDF.");
    setFile(f);
  };

  const uploadId = async () => {
    if (!idType) return setIdError("Choose the type of ID.");
    if (!file) return setIdError("Attach a photo or scan of your ID.");
    setUploading(true);
    const res = await lendingStore.uploadIdDocument(idType, file, idNumber.trim() || undefined);
    setUploading(false);
    if (!res.ok) return setIdError(res.message);
    setFile(null);
  };

  const takeSelfie = async (f: File | undefined) => {
    if (!f) return;
    setSelfieError("");
    try {
      const jpeg = await downscaleToJpeg(f);
      setSelfiePreview(jpeg);
      setCheckingFace(true);
      const res = await lendingStore.submitSelfie(jpeg);
      setCheckingFace(false);
      if (!res.ok) setSelfieError(res.message);
    } catch (err) {
      setCheckingFace(false);
      setSelfieError(err instanceof Error ? err.message : "Could not read that photo.");
    } finally {
      if (selfieInput.current) selfieInput.current.value = "";
    }
  };

  return (
    <div className="space-y-8 text-start">
      <div>
        <h3 className="text-xl font-bold text-gray-900">Confirm it's you</h3>
        <p className="mt-1 text-sm text-gray-600">Upload a government ID, then take a quick selfie. We match the selfie to your BVN photo.</p>
      </div>

      <section aria-labelledby="id-heading" className="space-y-4">
        <h4 id="id-heading" className="flex items-center gap-2 font-semibold text-gray-900">
          <StepDot done={idDone} n={1} /> Government ID
        </h4>
        {idDone ? (
          <p className="text-sm text-green-700">ID received. Our team will review it.</p>
        ) : (
          <>
            {idError && <FormAlert>{idError}</FormAlert>}
            <div className="grid gap-5 sm:grid-cols-2">
              <SelectField label="ID type" required value={idType} onChange={setIdType} options={idTypeOptions} />
              <TextField label="ID number" value={idNumber} onChange={setIdNumber} hint="Optional" maxLength={30} />
            </div>
            <div>
              <label htmlFor="id-file" className="mb-1.5 block text-sm font-semibold text-gray-700">
                Photo or scan <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <input
                id="id-file"
                type="file"
                accept="image/jpeg,image/png,application/pdf"
                onChange={(e) => chooseFile(e.target.files?.[0])}
                className="block w-full text-sm text-gray-700 file:mr-4 file:rounded-md file:border-0 file:bg-brand-purple-tint file:px-4 file:py-2 file:font-semibold file:text-brand-purple"
              />
              <p className="mt-1 text-xs text-gray-500">JPG, PNG or PDF, up to 4MB. All four corners visible, no glare.</p>
            </div>
            <div className="flex justify-end">
              <Button content={uploading ? "Uploading…" : "Upload ID"} classes="primary-btn btn-md" onClick={uploadId} disabled={uploading} loading={uploading} />
            </div>
          </>
        )}
      </section>

      <section aria-labelledby="selfie-heading" className="space-y-4">
        <h4 id="selfie-heading" className="flex items-center gap-2 font-semibold text-gray-900">
          <StepDot done={selfieDone} n={2} /> Selfie
        </h4>
        {selfieDone ? (
          <p className="text-sm text-green-700">Face verified.</p>
        ) : (
          <>
            <p className="text-sm text-gray-600">Face the camera in good light. Remove glasses, caps or face coverings.</p>
            {selfieError && <FormAlert>{selfieError}</FormAlert>}
            <div className="flex flex-wrap items-center gap-4">
              {selfiePreview && (
                <img src={selfiePreview} alt="Your selfie" className="size-20 rounded-full object-cover ring-2 ring-brand-purple-tint" />
              )}
              <input
                ref={selfieInput}
                id="selfie-file"
                type="file"
                accept="image/*"
                capture="user"
                className="sr-only"
                onChange={(e) => takeSelfie(e.target.files?.[0])}
              />
              <label
                htmlFor="selfie-file"
                aria-disabled={checkingFace}
                className={`primary-btn btn-md inline-flex cursor-pointer items-center ${checkingFace ? "pointer-events-none opacity-60" : ""}`}
              >
                {checkingFace ? "Checking your face…" : selfiePreview ? "Retake selfie" : "Take selfie"}
              </label>
            </div>
          </>
        )}
      </section>

      {selfieDone && (
        <div className="flex justify-end">
          <Button content="Continue" classes="primary-btn btn-md" onClick={onDone} />
        </div>
      )}
    </div>
  );
}

function StepDot({ done, n }: { done?: boolean; n: number }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-6 items-center justify-center rounded-full text-xs font-bold ${done ? "bg-green-600 text-white" : "bg-brand-purple-tint text-brand-purple"}`}
    >
      {done ? "✓" : n}
    </span>
  );
}

const IdentityStep = observer(IdentityStepComponent);
export default IdentityStep;
