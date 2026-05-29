export function formatPrice(amount: number, symbol = "£"): string {
  return `${symbol}${amount.toFixed(2)}`;
}

export function generateOrderId(): string {
  const date = new Date();
  const datePart = date.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `RD-${datePart}-${random}`;
}

export function getWhatsAppTrackUrl(orderId: string, phone: string): string {
  const message = encodeURIComponent(
    `Hi Roops Delights! I'd like to track my order ${orderId}.`
  );
  const cleanPhone = phone.replace(/[^0-9+]/g, "");
  return `https://wa.me/${cleanPhone.replace("+", "")}?text=${message}`;
}
