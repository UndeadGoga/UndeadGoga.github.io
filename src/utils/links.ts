export function isSafeExternalUrl(value: string, kind: "email" | "url"): boolean {
  if (kind === "email") return /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(value);

  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}
