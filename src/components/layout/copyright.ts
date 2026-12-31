export function formatCopyrightYears(startYear: string) {
  const currentYear = String(new Date().getFullYear());
  return startYear === currentYear ? startYear : `${startYear} - ${currentYear}`;
}
