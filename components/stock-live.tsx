"use client";

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Button, Card, DataTable, PageHeader, StatusBadge } from "@/components/ui";
import {
  api,
  ApiError,
  SITES,
  type Lot,
  type Movement,
  type Product,
  type SiteId,
  type Stock,
  type Threshold,
} from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

const fieldClass =
  "h-12 w-full border border-field-border bg-surface px-2 text-sm text-foreground";

function SiteSelect({
  value,
  onChange,
}: {
  value: SiteId;
  onChange: (site: SiteId) => void;
}) {
  return (
    <label className="flex min-w-0 flex-1 basis-60 flex-col gap-2 text-sm font-medium">
      Site
      <select
        className={fieldClass}
        value={value}
        onChange={(event) => onChange(event.target.value as SiteId)}
      >
        {SITES.map((site) => (
          <option key={site.id} value={site.id}>{site.label}</option>
        ))}
      </select>
    </label>
  );
}

function useLoad<T>(loader: () => Promise<T>, key: string) {
  const [state, setState] = useState<{ key: string; data: T | null; error: string | null }>({
    key: "",
    data: null,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    loader()
      .then((value) => {
        if (!cancelled) setState({ key, data: value, error: null });
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setState({
            key,
            data: null,
            error: cause instanceof ApiError ? cause.message : "Chargement impossible",
          });
        }
      });
    return () => {
      cancelled = true;
    };
    // Le loader est recréé à chaque rendu ; la clé suffit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return {
    data: state.key === key ? state.data : null,
    error: state.key === key ? state.error : null,
    loading: state.key !== key,
    setData: (data: T) => setState({ key, data, error: null }),
  };
}

function Status({ loading, error, children }: { loading: boolean; error: string | null; children: ReactNode }) {
  if (loading) return <p className="text-sm text-muted">Chargement…</p>;
  if (error) return <p className="text-sm text-danger">{error}</p>;
  return children;
}

export function StockLivePage() {
  const [siteId, setSiteId] = useState<SiteId>("hangar");
  const stock = useLoad(
    () => api<{ items: Stock[] }>(`/stock?siteId=${siteId}`),
    `stock:${siteId}`,
  );
  const lots = useLoad(
    () => api<{ items: Lot[] }>(`/lots?siteId=${siteId}`),
    `lots:${siteId}`,
  );

  const names = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of stock.data?.items ?? []) map.set(item.productId, item.productName);
    return map;
  }, [stock.data]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Stock" breadcrumb="Toasterie / Stock" title="Stock en temps réel">
        <Button href="/stock/inventaire" variant="secondary">Ajuster un lot</Button>
      </PageHeader>
      <p className="text-sm text-muted">
        Le lot porte la quantité. Le stock produit est la somme des lots actifs.
      </p>
      <SiteSelect value={siteId} onChange={setSiteId} />
      <Status loading={stock.loading} error={stock.error}>
        <DataTable
          label="Projection de stock"
          badge={false}
          columns={["Produit", "Quantité", "Réservé", "En commande", "Disponible", "Unité"]}
          rows={(stock.data?.items ?? []).map((item) => [
            item.productName,
            String(item.quantity),
            String(item.reserved),
            String(item.onOrderQty),
            String(item.available),
            item.unit,
          ])}
        />
      </Status>
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Lots</h2>
        <Status loading={lots.loading} error={lots.error}>
          <DataTable
            label="Lots du site"
            columns={["Lot", "Produit", "Emplacement", "Quantité", "Statut"]}
            rows={(lots.data?.items ?? []).map((lot) => [
              lot.code,
              names.get(lot.productId) ?? lot.productId,
              lot.emplacementId,
              String(lot.quantity),
              lot.status,
            ])}
          />
        </Status>
      </section>
    </div>
  );
}

export function MouvementsLivePage() {
  const [siteId, setSiteId] = useState<SiteId>("hangar");
  const movements = useLoad(
    () => api<{ items: Movement[] }>(`/stock/movements?siteId=${siteId}`),
    `movements:${siteId}`,
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Stock" breadcrumb="Toasterie / Stock" title="Historique des mouvements" />
      <SiteSelect value={siteId} onChange={setSiteId} />
      <Status loading={movements.loading} error={movements.error}>
        <DataTable
          label="Mouvements"
          badge={false}
          columns={["Date", "Lot", "Produit", "Type", "Avant", "Après", "Delta"]}
          rows={(movements.data?.items ?? []).map((item) => [
            new Date(item.createdAt).toLocaleString("fr-FR"),
            item.lotId ?? "—",
            item.productId,
            item.type,
            String(item.before),
            String(item.after),
            String(item.delta),
          ])}
        />
      </Status>
    </div>
  );
}

export function InventaireLivePage() {
  const { role } = useAuth();
  const canWrite = role === "employee" || role === "manager";
  const [siteId, setSiteId] = useState<SiteId>("magasin");
  const lots = useLoad(
    () => api<{ items: Lot[] }>(`/lots?siteId=${siteId}&status=actif`),
    `lots-actifs:${siteId}`,
  );
  const [lotId, setLotId] = useState("");
  const [quantityAfter, setQuantityAfter] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const items = lots.data?.items ?? [];
  const selectedId = lotId || items[0]?.id || "";
  const selected = items.find((lot) => lot.id === selectedId);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    try {
      await api("/stock/movements", {
        method: "POST",
        headers: { "Idempotency-Key": crypto.randomUUID() },
        body: JSON.stringify({
          lotId: selectedId,
          type: "ajustement",
          quantityAfter: Number(quantityAfter || selected?.quantity || 0),
        }),
      });
      setMessage("Ajustement enregistré.");
      const refreshed = await api<{ items: Lot[] }>(`/lots?siteId=${siteId}&status=actif`);
      lots.setData(refreshed);
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Enregistrement impossible");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Stock" breadcrumb="Toasterie / Stock" title="Ajustement du stock" />
      <p className="text-sm text-muted">L’ajustement porte sur un lot. La projection produit suit.</p>
      <SiteSelect
        value={siteId}
        onChange={(site) => {
          setSiteId(site);
          setLotId("");
          setQuantityAfter("");
        }}
      />
      {!canWrite && <p className="text-sm text-muted">Seul un employé ou un gérant peut ajuster un lot.</p>}
      <Status loading={lots.loading} error={lots.error}>
        <form className="flex flex-col gap-4" onSubmit={submit}>
          <label className="flex flex-col gap-2 text-sm font-medium">
            Lot
            <select
              className={fieldClass}
              value={selectedId}
              onChange={(event) => {
                const next = items.find((lot) => lot.id === event.target.value);
                setLotId(event.target.value);
                setQuantityAfter(next ? String(next.quantity) : "");
              }}
            >
              {items.map((lot) => (
                <option key={lot.id} value={lot.id}>
                  {lot.code} · {lot.quantity}
                </option>
              ))}
            </select>
          </label>
          <Card title="Quantité actuelle" subtle>
            <p className="text-2xl font-semibold">{selected?.quantity ?? "—"}</p>
          </Card>
          <label className="flex flex-col gap-2 text-sm font-medium">
            Nouvelle quantité
            <input
              className={fieldClass}
              type="number"
              min={0}
              step="any"
              value={quantityAfter || (selected ? String(selected.quantity) : "")}
              onChange={(event) => setQuantityAfter(event.target.value)}
              required
            />
          </label>
          {canWrite && <Button type="submit">Enregistrer</Button>}
        </form>
      </Status>
      {message && <StatusBadge>{message}</StatusBadge>}
      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  );
}

export function SeuilsLivePage() {
  const { role } = useAuth();
  const canEdit = role === "manager" || role === "admin";
  const [siteId, setSiteId] = useState<SiteId>("hangar");
  const products = useLoad(() => api<{ items: Product[] }>("/products?active=true"), "products");
  const [productId, setProductId] = useState("");
  const selectedProductId = productId || products.data?.items[0]?.id || "";
  const thresholds = useLoad(
    () => canEdit && selectedProductId
      ? api<Threshold>(`/products/${selectedProductId}/thresholds?siteId=${siteId}`)
      : Promise.resolve({ minStock: 0, reorderPoint: 0, defaultOrderQuantity: 0 }),
    `seuils:${canEdit}:${selectedProductId}:${siteId}`,
  );
  const [draft, setDraft] = useState<Threshold | null>(null);
  const threshold = draft ?? thresholds.data ?? {
    minStock: 0,
    reorderPoint: 0,
    defaultOrderQuantity: 0,
  };
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    try {
      const saved = await api<Threshold>(`/products/${selectedProductId}/thresholds?siteId=${siteId}`, {
        method: "PUT",
        body: JSON.stringify(threshold),
      });
      thresholds.setData(saved);
      setDraft(null);
      setMessage("Seuils enregistrés.");
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Enregistrement impossible");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Stock" breadcrumb="Toasterie / Stock" title="Seuils et réapprovisionnement" />
      <p className="text-sm text-muted">Le seuil se lit sur le disponible à venir du site.</p>
      {!canEdit && <p className="text-sm text-muted">Les seuils sont réservés au gérant et à l’admin.</p>}
      <div className="flex flex-wrap gap-4">
        <SiteSelect
          value={siteId}
          onChange={(site) => {
            setSiteId(site);
            setDraft(null);
          }}
        />
        <label className="flex min-w-0 flex-1 basis-60 flex-col gap-2 text-sm font-medium">
          Produit
          <select
            className={fieldClass}
            value={selectedProductId}
            onChange={(event) => {
              setProductId(event.target.value);
              setDraft(null);
            }}
          >
            {(products.data?.items ?? []).map((product) => (
              <option key={product.id} value={product.id}>{product.name}</option>
            ))}
          </select>
        </label>
      </div>
      <Status loading={products.loading || thresholds.loading} error={products.error ?? thresholds.error}>
        {canEdit && (
          <form className="flex flex-col gap-4" onSubmit={submit}>
            {([
              ["minStock", "Stock minimum"],
              ["reorderPoint", "Point de commande"],
              ["defaultOrderQuantity", "Quantité par défaut"],
            ] as const).map(([key, label]) => (
              <label key={key} className="flex flex-col gap-2 text-sm font-medium">
                {label}
                <input
                  className={fieldClass}
                  type="number"
                  min={0}
                  step="any"
                  value={threshold[key]}
                  onChange={(event) => setDraft({
                    ...threshold,
                    [key]: Number(event.target.value),
                  })}
                  required
                />
              </label>
            ))}
            <Button type="submit">Enregistrer</Button>
          </form>
        )}
      </Status>
      {message && <StatusBadge>{message}</StatusBadge>}
      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  );
}
