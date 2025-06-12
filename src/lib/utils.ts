import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function getValueByPath(obj: any, path: string) {

  const value = path
    .replace(/\[(\d+)\]/g, '.$1')  // Convert [0] to .0 for easier splitting
    .split('.')                    // Split by dot
    .reduce((acc, key) => {
      if (acc && typeof acc === 'object') {
        return acc[key];
      }
      return undefined;
    }, obj);

  if (typeof value === 'string') {
    return value;
  }
  else {
    return JSON.stringify(value);
  }

}

