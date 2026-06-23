export function formatAmount(
  amount?: string,
  decimals = 9
) {
  if (!amount) return "-";

  return (
    Number(amount) /
    Math.pow(10, decimals)
  ).toLocaleString(undefined, {
    maximumFractionDigits: 6,
  });
}