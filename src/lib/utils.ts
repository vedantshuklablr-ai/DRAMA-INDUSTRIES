import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRuntime(minutes: number): string {
  if (!minutes || minutes <= 0) return "N/A";
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours === 0) return `${remainingMinutes}m`;
  if (remainingMinutes === 0) return `${hours}h`;
  return `${hours}h ${remainingMinutes}m`;
}

export function formatRating(rating: number): string {
  return rating ? rating.toFixed(1) : "NR";
}

export function getYearFromDate(dateStr: string): number {
  if (!dateStr) return new Date().getFullYear();
  const year = parseInt(dateStr.split("-")[0]);
  return isNaN(year) ? new Date().getFullYear() : year;
}
