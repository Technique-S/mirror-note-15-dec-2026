// The one line this entry prints.
export const LINE =
  "Good morning. You've already won the first round: getting out of bed.";

export function isValid(text: string): boolean {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > 280) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}
