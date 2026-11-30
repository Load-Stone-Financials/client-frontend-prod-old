import { api, apiErrorMessage } from "@/lib/api";
import type { Guarantor, NewGuarantor } from "@/types/guarantor";

type Result<T> = { ok: true; data: T } | { ok: false; message: string };

async function run<T>(fn: () => Promise<T>, fallback: string): Promise<Result<T>> {
  try {
    return { ok: true, data: await fn() };
  } catch (error) {
    return { ok: false, message: apiErrorMessage(error, fallback) };
  }
}

// The sureties endpoints return the records directly (no { data } wrapper).
export const listGuarantors = () =>
  run(async () => (await api.get<Guarantor[]>("/sureties")).data ?? [], "We couldn't load your guarantors.");

export const getGuarantor = (id: string) =>
  run(async () => (await api.get<Guarantor>(`/sureties/get/${encodeURIComponent(id)}`)).data, "We couldn't load this guarantor.");

export const addGuarantor = (body: NewGuarantor) =>
  run(async () => (await api.post<Guarantor>("/sureties/create", body)).data, "We couldn't add this guarantor.");

export const removeGuarantor = (id: string) =>
  run(async () => (await api.delete(`/sureties/${encodeURIComponent(id)}`)).data, "We couldn't remove this guarantor.");
