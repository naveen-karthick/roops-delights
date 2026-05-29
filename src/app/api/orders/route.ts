import { NextRequest, NextResponse } from "next/server";
import {
  createOrder,
  getProductById,
} from "@/lib/store";
import { generateOrderId } from "@/lib/utils";
import { getUserSession } from "@/lib/auth";
import type { Order, OrderItem } from "@/types";

export async function GET() {
  return NextResponse.json({ message: "Use POST to create orders" });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      items,
      customerName,
      customerPhone,
      customerEmail,
      deliveryMethod,
      deliveryAddress,
      notes,
    } = body;

    if (!items?.length || !customerName || !customerPhone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const orderItems: OrderItem[] = [];
    let subtotal = 0;

    for (const item of items) {
      const product = getProductById(item.productId);
      if (!product) {
        return NextResponse.json(
          { error: `Product not found: ${item.productId}` },
          { status: 400 }
        );
      }
      const qty = Math.max(1, item.quantity || 1);
      orderItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: qty,
        giftNote: item.giftNote,
      });
      subtotal += product.price * qty;
    }

    const userSession = await getUserSession();
    const now = new Date().toISOString();

    const order: Order = {
      id: generateOrderId(),
      items: orderItems,
      customerName,
      customerPhone,
      customerEmail,
      deliveryMethod: deliveryMethod || "pickup",
      deliveryAddress,
      notes,
      subtotal,
      total: subtotal,
      status: "pending",
      isGuest: !userSession,
      userId: userSession?.userId,
      createdAt: now,
      updatedAt: now,
    };

    createOrder(order);
    return NextResponse.json(order, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
