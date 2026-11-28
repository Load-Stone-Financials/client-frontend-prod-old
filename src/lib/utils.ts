import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = "₦"): string {
  return `${currency}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Sample rows for local development only. Production builds get an empty
 * list so customers never see placeholder financial data; wire the real API
 * in place of the sample when the endpoint exists.
 */
export function devSample<T>(rows: T[]): T[] {
  return import.meta.env.DEV ? rows : [];
}

/**
 * A placeholder value for local development only. Production builds get the
 * fallback, so customers never see an invented balance or account number.
 */
export function devValue<T>(sample: T, fallback: T): T {
  return import.meta.env.DEV ? sample : fallback;
}
