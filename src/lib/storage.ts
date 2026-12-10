import { DEFAULT_SERVICE_PRICE } from "@/lib/constants";
import { INITIAL_DEMO_ORDERS } from "@/lib/demo-data";
import { GSTFlowConfig, GSTOrder } from "@/types/gst";

const ORDERS_STORAGE_KEY = "gstflow_orders_v1";
const CONFIG_STORAGE_KEY = "gstflow_config_v1";
const ACTIVE_ORDER_KEY = "gstflow_active_order_v1";

export function loadOrdersFromStorage(): GSTOrder[] {
  if (typeof window === "undefined") return INITIAL_DEMO_ORDERS;
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        ORDERS_STORAGE_KEY,
        JSON.stringify(INITIAL_DEMO_ORDERS)
      );
      return INITIAL_DEMO_ORDERS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_DEMO_ORDERS;
    }
    return parsed;
  } catch {
    return INITIAL_DEMO_ORDERS;
  }
}

export function saveOrdersToStorage(orders: GSTOrder[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore quota errors in prototype
  }
}

export function loadConfigFromStorage(): GSTFlowConfig {
  if (typeof window === "undefined") {
    return { servicePrice: DEFAULT_SERVICE_PRICE };
  }
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return { servicePrice: DEFAULT_SERVICE_PRICE };
    const parsed = JSON.parse(raw);
    return {
      servicePrice:
        typeof parsed?.servicePrice === "number" && parsed.servicePrice > 0
          ? parsed.servicePrice
          : DEFAULT_SERVICE_PRICE,
    };
  } catch {
    return { servicePrice: DEFAULT_SERVICE_PRICE };
  }
}

export function saveConfigToStorage(config: GSTFlowConfig): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage errors
  }
}

export function loadActiveOrderId(): string {
  if (typeof window === "undefined") return INITIAL_DEMO_ORDERS[0].orderId;
  return (
    window.localStorage.getItem(ACTIVE_ORDER_KEY) ||
    INITIAL_DEMO_ORDERS[0].orderId
  );
}

export function saveActiveOrderId(orderId: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ACTIVE_ORDER_KEY, orderId);
}

export function resetAllDemoStorage(): {
  orders: GSTOrder[];
  config: GSTFlowConfig;
  activeOrderId: string;
} {
  const defaultConfig = { servicePrice: DEFAULT_SERVICE_PRICE };
  const defaultActive = INITIAL_DEMO_ORDERS[0].orderId;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(
      ORDERS_STORAGE_KEY,
      JSON.stringify(INITIAL_DEMO_ORDERS)
    );
    window.localStorage.setItem(
      CONFIG_STORAGE_KEY,
      JSON.stringify(defaultConfig)
    );
    window.localStorage.setItem(ACTIVE_ORDER_KEY, defaultActive);
  }
  return {
    orders: INITIAL_DEMO_ORDERS,
    config: defaultConfig,
    activeOrderId: defaultActive,
  };
}
