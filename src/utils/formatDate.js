export function formatDate(iso) {
  if (!iso) return "Date to be confirmed";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Date to be confirmed";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}