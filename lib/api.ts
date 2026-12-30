import { auth } from "@/lib/firebase";

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export type SiteId = "hangar" | "magasin";

export type Stock = {
  id: string;
  siteId: SiteId;
  productId: string;
  productName: string;
  category: string;
  unit: string;
  location: string;
  active?: boolean;
  quantity: number;
  reserved: number;
  onOrderQty: number;
  available: number;
  minStock: number;
  reorderPoint: number;
  defaultOrderQuantity: number;
};

export type Lot = {
  id: string;
  siteId: SiteId;
  productId: string;
  emplacementId: string;
  code: string;
  quantity: number;
  reserved: number;
  status: "actif" | "epuise" | "perdu";
  dlc: string | null;
};

export type Movement = {
  id: string;
  lotId?: string;
  siteId: SiteId;
  productId: string;
  type: string;
  quantity?: number;
  quantityAfter?: number;
  delta: number;
  before: number;
  after: number;
  comment: string | null;
  createdAt: string;
};

export type Product = {
  id: string;
  name: string;
  unit: string;
  category: string;
  location: string;
  active: boolean;
};

export type Threshold = {
  minStock: number;
  reorderPoint: number;
  defaultOrderQuantity: number;
};

function apiBase() {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (process.env.NEXT_PUBLIC_DEV === "true") {
    return `${process.env.NEXT_PUBLIC_DEV_FUNCTIONS_EMULATOR_URL}/${projectId}/europe-west9/api`;
  }
  return `https://europe-west9-${projectId}.cloudfunctions.net/api`;
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const user = auth.currentUser;
  if (!user) throw new ApiError(401, "unauthenticated", "Connexion requise");

  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${await user.getIdToken()}`);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${apiBase()}${path}`, { ...init, headers });
  const text = await res.text();
  const body = text ? JSON.parse(text) as { error?: { code: string; message: string } } : undefined;
  if (!res.ok) {
    throw new ApiError(
      res.status,
      body?.error?.code ?? "error",
      body?.error?.message ?? "Erreur API",
    );
  }
  return body as T;
}

export const SITES: { id: SiteId; label: string }[] = [
  { id: "hangar", label: "Hangar" },
  { id: "magasin", label: "Magasin" },
];
