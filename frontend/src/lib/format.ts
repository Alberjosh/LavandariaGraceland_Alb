export function formatPrice(cents: number) {
  const kz = cents / 100;

  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "AOA",
  }).format(kz);
}
