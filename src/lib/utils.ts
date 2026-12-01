import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function parseWebhookResponseText(responseText: string): unknown {
  try {
    return JSON.parse(responseText);
  } catch {
    return responseText;
  }
}

export function extractUrlFromResponse(data: unknown): string | null {
  if (typeof data === "string" && (data.startsWith("http://") || data.startsWith("https://"))) {
    return data.trim();
  }

  if (Array.isArray(data) && data.length > 0) {
    const first = data[0];
    if (typeof first === "string" && (first.startsWith("http://") || first.startsWith("https://"))) {
      return first.trim();
    }
    if (first && typeof first === "object") {
      const candidate = (first as Record<string, unknown>)["url"];
      if (typeof candidate === "string") return candidate.trim();
    }
  }

  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (typeof obj["url"] === "string") return obj["url"].trim();

    const nestedData = obj["data"];
    if (nestedData && typeof nestedData === "object") {
      const nestedUrl = (nestedData as Record<string, unknown>)["url"];
      if (typeof nestedUrl === "string") return nestedUrl.trim();
    }

    const nestedResult = obj["result"];
    if (nestedResult && typeof nestedResult === "object") {
      const nestedUrl = (nestedResult as Record<string, unknown>)["url"];
      if (typeof nestedUrl === "string") return nestedUrl.trim();
    }
  }

  return null;
}
