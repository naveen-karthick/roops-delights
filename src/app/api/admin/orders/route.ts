import { NextResponse } from "next/server";
import { getOrders } from "@/lib/store";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orders = getOrders();
  return NextResponse.json({ orders });
}
