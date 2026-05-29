import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderById, getSiteConfig } from "@/lib/store";
import { formatPrice, getWhatsAppTrackUrl } from "@/lib/utils";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return { title: `Order ${id} | Roops Delights` };
}

export default async function OrderConfirmationPage({ params }: Props) {
  const { id } = await params;
  const order = getOrderById(id);
  const site = getSiteConfig();

  if (!order) notFound();

  const whatsappUrl = getWhatsAppTrackUrl(order.id, site.whatsappNumber);

  return (
    <div className="max-content px-margin-mobile max-w-lg mx-auto py-8 md:py-16">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-primary text-3xl">check_circle</span>
        </div>
        <h1 className="font-headline-md text-primary mb-2">Order Placed!</h1>
        <p className="font-body-md text-on-surface-variant">
          Thank you, {order.customerName}. We&apos;ve received your order.
        </p>
      </div>

      <div className="clay-card rounded-2xl p-6 mb-6">
        <div className="text-center mb-6 pb-6 border-b border-outline-variant/30">
          <p className="font-label-lg text-on-surface-variant uppercase tracking-widest mb-1">
            Order Number
          </p>
          <p className="font-headline-lg text-primary">{order.id}</p>
        </div>

        <div className="space-y-3 mb-6">
          {order.items.map((item) => (
            <div key={item.productId} className="flex justify-between font-body-md">
              <span>
                {item.quantity}x {item.name}
              </span>
              <span className="text-on-surface-variant">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="flex justify-between font-headline-sm text-primary pt-4 border-t border-outline-variant/30">
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </div>

      <div className="bg-primary-container text-on-primary-container rounded-2xl p-6 mb-6 text-center">
        <span className="material-symbols-outlined text-3xl mb-3 block">chat</span>
        <h2 className="font-headline-sm mb-2">Track via WhatsApp</h2>
        <p className="font-body-sm opacity-90 mb-4">
          Message us on WhatsApp with your order number to get updates on your order status.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-label-lg active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined">chat</span>
          Track on WhatsApp
        </a>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/menu"
          className="flex-1 text-center border-2 border-primary text-primary py-3 rounded-xl font-label-lg"
        >
          Order More
        </Link>
        <Link
          href="/"
          className="flex-1 text-center bg-primary text-on-primary py-3 rounded-xl font-label-lg"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
}
