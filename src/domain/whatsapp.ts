/**
 * WhatsApp click-to-chat link (https://wa.me/<number>) from a phone typed in any format.
 * Brazilian numbers without country code (10 or 11 digits, with DDD) get "55" in front.
 * Returns null when the number is too short to be valid.
 */
export function whatsappLink(phone: string | undefined, message?: string): string | null {
  const raw = (phone ?? "").trim();
  let digits = raw.replace(/\D/g, "");
  // "+..." or "00..." already carries the country code
  const international = raw.startsWith("+") || digits.startsWith("00");
  if (digits.startsWith("00")) digits = digits.slice(2);
  else if (!international && digits.startsWith("0")) digits = digits.slice(1); // trunk prefix: 0 11 9...
  if (!international && (digits.length === 10 || digits.length === 11)) digits = `55${digits}`;
  const valid = international
    ? digits.length >= 8 && digits.length <= 15 // E.164
    : digits.startsWith("55") && (digits.length === 12 || digits.length === 13);
  if (!valid) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

/** "11987654321" → "(11) 98765-4321"; other formats are returned unchanged. */
export function formatPhone(phone: string | undefined): string {
  const digits = (phone ?? "").replace(/\D/g, "");
  const local = digits.length === 13 && digits.startsWith("55") ? digits.slice(2) : digits;
  if (local.length === 11) return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
  if (local.length === 10) return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
  return phone ?? "";
}
