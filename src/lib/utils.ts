import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const parseDistance = (distance: string) => {
  if (typeof distance !== 'string') return Infinity;
  const match = distance.match(/(\d+(\.\d+)?)/);
  return match ? parseFloat(match[1]) : Infinity;
};
