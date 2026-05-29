import fs from "fs";
import path from "path";
import type { Order, Product, StoreData } from "@/types";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(DATA_DIR, "store.json");
const RUNTIME_ORDERS_FILE = path.join(DATA_DIR, "orders.runtime.json");

let memoryOrders: Order[] | null = null;

function readStoreFile(): StoreData {
  const raw = fs.readFileSync(STORE_FILE, "utf-8");
  return JSON.parse(raw) as StoreData;
}

function readRuntimeOrders(): Order[] {
  if (memoryOrders) return memoryOrders;

  try {
    if (fs.existsSync(RUNTIME_ORDERS_FILE)) {
      const raw = fs.readFileSync(RUNTIME_ORDERS_FILE, "utf-8");
      memoryOrders = JSON.parse(raw) as Order[];
      return memoryOrders;
    }
  } catch {
    // fall through
  }

  memoryOrders = [];
  return memoryOrders;
}

function writeRuntimeOrders(orders: Order[]): void {
  memoryOrders = orders;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(RUNTIME_ORDERS_FILE, JSON.stringify(orders, null, 2));
  } catch {
    // On read-only filesystems (e.g. Vercel), keep in memory only
  }
}

export function getSiteConfig() {
  const site = readStoreFile().site;
  return {
    ...site,
    whatsappNumber:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || site.whatsappNumber,
  };
}

export function getCategories() {
  return readStoreFile().categories;
}

export function getProducts(): Product[] {
  return readStoreFile().products;
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return getProducts().filter((p) => p.featured);
}

export function getOrders(): Order[] {
  return readRuntimeOrders().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getOrderById(id: string): Order | undefined {
  return getOrders().find((o) => o.id === id);
}

export function createOrder(order: Order): Order {
  const orders = readRuntimeOrders();
  orders.unshift(order);
  writeRuntimeOrders(orders);
  return order;
}

export function updateOrderStatus(
  id: string,
  status: Order["status"]
): Order | null {
  const orders = readRuntimeOrders();
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) return null;

  orders[index] = {
    ...orders[index],
    status,
    updatedAt: new Date().toISOString(),
  };
  writeRuntimeOrders(orders);
  return orders[index];
}

export { formatPrice, generateOrderId, getWhatsAppTrackUrl } from "./utils";
