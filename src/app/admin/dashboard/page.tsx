"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { Order } from "@/types";
import { formatPrice } from "@/lib/utils";

const statusColors: Record<Order["status"], string> = {
  pending: "bg-amber-100 text-amber-800",
  preparing: "bg-blue-100 text-blue-800",
  delivered: "bg-green-100 text-green-800",
};

const statusLabels: Record<Order["status"], string> = {
  pending: "Pending",
  preparing: "Preparing",
  delivered: "Delivered",
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | Order["status"]>("all");
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/orders");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      setOrders(data.orders ?? []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 15000);
    return () => clearInterval(interval);
  }, [fetchOrders]);

  const updateStatus = async (orderId: string, status: Order["status"]) => {
    setUpdating(orderId);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const data = await res.json();
        setOrders((prev) => prev.map((o) => (o.id === orderId ? data.order : o)));
      }
    } finally {
      setUpdating(null);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const filtered =
    filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    preparing: orders.filter((o) => o.status === "preparing").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-on-primary px-4 md:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="Roops Delights" width={40} height={40} className="rounded-full" />
          <div>
            <h1 className="font-headline-sm">Admin Dashboard</h1>
            <p className="font-label-md opacity-80">Roops Delights</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="font-label-lg px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
        >
          Logout
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
          {[
            { label: "Total Orders", value: stats.total, color: "text-primary" },
            { label: "Pending", value: stats.pending, color: "text-amber-600" },
            { label: "Preparing", value: stats.preparing, color: "text-blue-600" },
            { label: "Delivered", value: stats.delivered, color: "text-green-600" },
          ].map((stat) => (
            <div key={stat.label} className="clay-card rounded-xl p-4 text-center">
              <p className={`font-headline-lg ${stat.color}`}>{stat.value}</p>
              <p className="font-label-md text-on-surface-variant">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-6">
          {(["all", "pending", "preparing", "delivered"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full font-label-lg whitespace-nowrap capitalize ${
                filter === f
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container text-on-surface-variant border border-outline-variant"
              }`}
            >
              {f === "all" ? "All Orders" : statusLabels[f]}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-16 font-body-md text-on-surface-variant">Loading orders...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant/40 mb-4 block">
              inbox
            </span>
            <p className="font-headline-sm text-on-surface-variant">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => (
              <div key={order.id} className="clay-card rounded-xl p-4 md:p-6 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-headline-sm text-primary">{order.id}</h3>
                      <span
                        className={`font-label-md px-2 py-0.5 rounded-full ${statusColors[order.status]}`}
                      >
                        {statusLabels[order.status]}
                      </span>
                    </div>
                    <p className="font-body-sm text-on-surface-variant">
                      {order.customerName} • {order.customerPhone}
                    </p>
                    <p className="font-label-md text-on-surface-variant/60">
                      {new Date(order.createdAt).toLocaleString()} •{" "}
                      {order.deliveryMethod === "pickup" ? "Pickup" : "Delivery"}
                      {order.isGuest && " • Guest"}
                    </p>
                  </div>
                  <p className="font-headline-sm text-primary">{formatPrice(order.total)}</p>
                </div>

                <div className="border-t border-outline-variant/20 pt-4 mb-4">
                  {order.items.map((item) => (
                    <div key={item.productId} className="flex justify-between font-body-sm py-1">
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      <span className="text-on-surface-variant">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                  {order.deliveryAddress && (
                    <p className="font-body-sm text-on-surface-variant mt-2">
                      📍 {order.deliveryAddress}
                    </p>
                  )}
                  {order.notes && (
                    <p className="font-body-sm text-on-surface-variant mt-1 italic">
                      Note: {order.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {order.status !== "pending" && (
                    <button
                      type="button"
                      disabled={updating === order.id}
                      onClick={() => updateStatus(order.id, "pending")}
                      className="px-4 py-2 rounded-lg font-label-md bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-colors disabled:opacity-50"
                    >
                      Mark Pending
                    </button>
                  )}
                  {order.status !== "preparing" && (
                    <button
                      type="button"
                      disabled={updating === order.id}
                      onClick={() => updateStatus(order.id, "preparing")}
                      className="px-4 py-2 rounded-lg font-label-md bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors disabled:opacity-50"
                    >
                      Mark Preparing
                    </button>
                  )}
                  {order.status !== "delivered" && (
                    <button
                      type="button"
                      disabled={updating === order.id}
                      onClick={() => updateStatus(order.id, "delivered")}
                      className="px-4 py-2 rounded-lg font-label-md bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 transition-colors disabled:opacity-50"
                    >
                      Mark Delivered
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
