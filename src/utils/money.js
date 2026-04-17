export function formatRs(amount) {
  return `Rs. ${Math.round(amount).toLocaleString('en-IN')}`
}
