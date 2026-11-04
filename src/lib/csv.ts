export function csvCell(value: string) {
  // Neutralize spreadsheet formulas in user-submitted text before quoting it.
  const safe = /^\s*[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}
