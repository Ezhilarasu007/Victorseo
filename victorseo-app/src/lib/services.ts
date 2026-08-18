export interface ServicePackage {
  id: string;
  category: "watch_hours" | "likes" | "comments" | "subscribers";
  title: string;
  subtitle: string;
  icon: string;
  minQty: number;
  maxQty: number;
  stepQty: number;
  ratePerUnit: number; // in INR per unit or unit pack
  unitLabel: string;
  deliveryTime: string;
  features: string[];
  popular?: boolean;
}

export interface CampaignOrder {
  id: string;
  serviceId: string;
  serviceCategory: "watch_hours" | "likes" | "comments" | "subscribers";
  serviceTitle: string;
  targetUrl: string;
  quantity: number;
  totalPrice: number;
  customComments?: string;
  utrNumber: string;
  status: "payment_pending" | "verifying" | "processing" | "delivering" | "completed" | "cancelled";
  progressPercent: number;
  deliveredQty: number;
  createdAt: string;
  estimatedCompletionAt: string; // ISO string for 24/48h
  adminNotes?: string;
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "pkg-watch-hours",
    category: "watch_hours",
    title: "YouTube Watch Hours",
    subtitle: "High-retention video playback duration for monetization requirements",
    icon: "⏱️",
    minQty: 500,
    maxQty: 4000,
    stepQty: 500,
    ratePerUnit: 1.5, // ₹1.5 per hour
    unitLabel: "Watch Hours",
    deliveryTime: "24-48 Hours Guarantee",
    popular: true,
    features: [
      "Authentic high-retention playback",
      "Safe audience distribution algorithm",
      "Monetization policy compliant",
      "24/48 Hours completion workflow",
      "Live order progress tracker",
    ],
  },
  {
    id: "pkg-likes",
    category: "likes",
    title: "Video Likes & Engagement",
    subtitle: "Boost search algorithm signals with positive viewer reaction",
    icon: "👍",
    minQty: 100,
    maxQty: 10000,
    stepQty: 100,
    ratePerUnit: 0.8, // ₹0.8 per like
    unitLabel: "Likes",
    deliveryTime: "12-24 Hours Delivery",
    features: [
      "100% Real active viewer likes",
      "Non-drop retention safety",
      "Improves video SEO ranking",
      "Gradual natural delivery flow",
      "Full UTR payment verification",
    ],
  },
  {
    id: "pkg-comments",
    category: "comments",
    title: "Targeted Organic Comments",
    subtitle: "Relevant viewer comments to stimulate community discussions",
    icon: "💬",
    minQty: 25,
    maxQty: 1000,
    stepQty: 25,
    ratePerUnit: 4.0, // ₹4 per comment
    unitLabel: "Custom Comments",
    deliveryTime: "24-48 Hours Delivery",
    features: [
      "Custom comment script option",
      "Niche-relevant organic phrases",
      "Spam-filter proof delivery",
      "Higher viewer interaction rate",
      "Verified execution timeline",
    ],
  },
  {
    id: "pkg-subscribers",
    category: "subscribers",
    title: "Channel Subscribers & Growth",
    subtitle: "Real subscriber base growth for long-term channel authority",
    icon: "🔔",
    minQty: 100,
    maxQty: 5000,
    stepQty: 100,
    ratePerUnit: 2.2, // ₹2.2 per subscriber
    unitLabel: "Subscribers",
    deliveryTime: "24-48 Hours Guarantee",
    popular: true,
    features: [
      "Permanent real subscribers",
      "Safe organic distribution profile",
      "Helps reach YouTube Partner milestones",
      "24/48 Hour execution monitoring",
      "Refill guarantee protection",
    ],
  },
];

export const INITIAL_MOCK_ORDERS: CampaignOrder[] = [
  {
    id: "VIC-88412",
    serviceId: "pkg-watch-hours",
    serviceCategory: "watch_hours",
    serviceTitle: "YouTube Watch Hours",
    targetUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    quantity: 2000,
    totalPrice: 3000,
    utrNumber: "329188402194",
    status: "delivering",
    progressPercent: 68,
    deliveredQty: 1360,
    createdAt: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
    estimatedCompletionAt: new Date(Date.now() + 14 * 3600 * 1000).toISOString(),
    adminNotes: "UTR Verified by Victor Official. Delivery engine running on high retention cluster.",
  },
  {
    id: "VIC-88415",
    serviceId: "pkg-subscribers",
    serviceCategory: "subscribers",
    serviceTitle: "Channel Subscribers & Growth",
    targetUrl: "https://www.youtube.com/@VictorOfficialCreator",
    quantity: 1000,
    totalPrice: 2200,
    utrNumber: "401928374612",
    status: "processing",
    progressPercent: 25,
    deliveredQty: 250,
    createdAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
    estimatedCompletionAt: new Date(Date.now() + 26 * 3600 * 1000).toISOString(),
    adminNotes: "Order scheduled for 24-48 hour delivery matrix.",
  },
];

const LOCAL_STORAGE_KEY = "victorseo_campaign_orders_v1";

export function getStoredOrders(): CampaignOrder[] {
  if (typeof window === "undefined") return INITIAL_MOCK_ORDERS;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    let orders: CampaignOrder[] = raw ? JSON.parse(raw) : INITIAL_MOCK_ORDERS;

    // Simulate elapsed time progress updates dynamically
    const now = Date.now();
    orders = orders.map((order) => {
      const createdTime = new Date(order.createdAt).getTime();
      const elapsedHours = (now - createdTime) / (3600 * 1000);

      let status = order.status;
      let progressPercent = order.progressPercent;

      if (status !== "cancelled" && status !== "completed") {
        if (elapsedHours >= 48) {
          status = "completed";
          progressPercent = 100;
        } else if (elapsedHours >= 2) {
          status = "delivering";
          progressPercent = Math.min(98, Math.max(progressPercent, Math.round((elapsedHours / 48) * 100)));
        } else if (elapsedHours >= 0.5) {
          status = "processing";
          progressPercent = Math.max(progressPercent, 20);
        }
      }

      const deliveredQty = Math.round((order.quantity * progressPercent) / 100);

      return {
        ...order,
        status,
        progressPercent,
        deliveredQty,
      };
    });

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(orders));
    return orders;
  } catch (e) {
    console.error("Failed to load orders", e);
    return INITIAL_MOCK_ORDERS;
  }
}

export function saveOrders(orders: CampaignOrder[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(orders));
  } catch (e) {
    console.error("Failed to save orders", e);
  }
}

export function createOrder(data: {
  serviceId: string;
  targetUrl: string;
  quantity: number;
  utrNumber: string;
  customComments?: string;
}): CampaignOrder {
  const pkg = SERVICE_PACKAGES.find((p) => p.id === data.serviceId) || SERVICE_PACKAGES[0];
  const totalPrice = Math.round(data.quantity * pkg.ratePerUnit);
  const now = new Date();
  const estimatedCompletion = new Date(now.getTime() + 36 * 3600 * 1000); // 36 hours default (within 24-48h)

  const newOrder: CampaignOrder = {
    id: `VIC-${Math.floor(10000 + Math.random() * 90000)}`,
    serviceId: pkg.id,
    serviceCategory: pkg.category,
    serviceTitle: pkg.title,
    targetUrl: data.targetUrl,
    quantity: data.quantity,
    totalPrice,
    customComments: data.customComments,
    utrNumber: data.utrNumber,
    status: "verifying",
    progressPercent: 5,
    deliveredQty: 0,
    createdAt: now.toISOString(),
    estimatedCompletionAt: estimatedCompletion.toISOString(),
    adminNotes: "Payment UTR submitted. Pending admin review (within 1-2 hours).",
  };

  const currentOrders = getStoredOrders();
  const updated = [newOrder, ...currentOrders];
  saveOrders(updated);
  return newOrder;
}

export function updateOrderStatus(
  orderId: string,
  newStatus: CampaignOrder["status"],
  progressPercent: number,
  adminNotes?: string
): CampaignOrder[] {
  const current = getStoredOrders();
  const updated = current.map((order) => {
    if (order.id === orderId) {
      const deliveredQty = Math.round((order.quantity * progressPercent) / 100);
      return {
        ...order,
        status: newStatus,
        progressPercent,
        deliveredQty,
        adminNotes: adminNotes ?? order.adminNotes,
      };
    }
    return order;
  });
  saveOrders(updated);
  return updated;
}
