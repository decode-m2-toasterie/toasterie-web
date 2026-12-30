"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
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
import { filterStock, level } from "@/lib/stock";
import { useLive } from "@/lib/use-live";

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

/** Libellés des référentiels, lisibles par l'API seulement. Sans eux, l'identifiant s'affiche. */
function useLabels(kind: "categories" | "locations") {
  const { data } = useLoad(
    () => api<{ items: { id: string; label: string }[] }>(`/referentials/${kind}`),
    kind,
  );
  return Object.fromEntries((data?.items ?? []).map((item) => [item.id, item.label]));
}

function FilterSelect({
  label,
  all,
  labels,
  value,
  onChange,
}: {
  label: string;
  all: string;
  labels: Record<string, string>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex min-w-0 flex-1 basis-60 flex-col gap-2 text-sm font-medium">
      {label}
      <select className={fieldClass} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{all}</option>
        {Object.entries(labels).map(([id, text]) => (
          <option key={id} value={id}>{text}</option>
        ))}
      </select>
    </label>
  );
}

export function StockLivePage() {
  const [siteId, setSiteId] = useState<SiteId>("hangar");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const stock = useLive<Stock>("stock", siteId);
  const lots = useLive<Lot>("lots", siteId);
  const categories = useLabels("categories");
  const locations = useLabels("locations");

  const visible = filterStock(stock.items, { search, category, location });
  const names = new Map(visible.map((item) => [item.productId, item.productName]));
  const visibleLots = lots.items.filter((lot) => names.has(lot.productId));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Stock" breadcrumb="Toasterie / Stock" title="Stock en temps réel">
        <Button href="/stock/inventaire" variant="secondary">Ajuster un lot</Button>
      </PageHeader>
      <p className="text-sm text-muted">
        Le lot porte la quantité. Le stock produit est la somme des lots actifs.
      </p>
      <div className="flex flex-wrap gap-4">
        <label className="flex min-w-0 flex-1 basis-60 flex-col gap-2 text-sm font-medium">
          Rechercher
          <input
            className={fieldClass}
            type="search"
            placeholder="Nom ou référence produit"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <SiteSelect value={siteId} onChange={setSiteId} />
        <FilterSelect label="Catégorie" all="Toutes les catégories" labels={categories} value={category} onChange={setCategory} />
        <FilterSelect label="Emplacement" all="Tous les emplacements" labels={locations} value={location} onChange={setLocation} />
      </div>
      {/* Toujours présent : un lecteur d’écran annonce alors ses changements. */}
      <p role="status" className="text-sm">
        {!stock.loading && !stock.error && (
          <StatusBadge>{stock.live ? "En direct" : "Hors ligne"}</StatusBadge>
        )}
      </p>
      <Status loading={stock.loading} error={stock.error}>
        {visible.length === 0 ? (
          <p className="text-sm text-muted">Aucun produit à afficher.</p>
        ) : (
          <DataTable
            label="Projection de stock"
            columns={["Produit", "Quantité", "Réservé", "En commande", "Disponible", "Unité", "État"]}
            rows={visible.map((item) => [
              item.productName,
              String(item.quantity),
              String(item.reserved),
              String(item.onOrderQty),
              String(item.available),
              item.unit,
              level(item),
            ])}
          />
        )}
      </Status>
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Lots</h2>
        <Status loading={lots.loading} error={lots.error}>
          <DataTable
            label="Lots du site"
            columns={["Lot", "Produit", "Emplacement", "Quantité", "Statut"]}
            rows={visibleLots.map((lot) => [
              lot.code,
              names.get(lot.productId) ?? lot.productId,
              locations[lot.emplacementId] ?? lot.emplacementId,
              String(lot.quantity),
              lot.status,
            ])}
          />
        </Status>
      </section>
    </div>
  );
}

type MovementPage = { items: Movement[]; nextCursor: string | null };

/** Historique lu par l'API (pas de règle Firestore), relu à chaque changement du stock. */
function MovementList({ siteId }: { siteId: SiteId }) {
  const stock = useLive<Stock & { updatedAt?: { toMillis: () => number } }>("stock", siteId);
  const lots = useLive<Lot>("lots", siteId);
  const version = Math.max(0, ...stock.items.map((item) => item.updatedAt?.toMillis() ?? 0));
  const [pages, setPages] = useState(1);
  const [data, setData] = useState<MovementPage | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    // ponytail: relit toutes les pages affichées ; paginer par ajout si l'historique consulté grossit.
    async function load() {
      const items: Movement[] = [];
      let nextCursor: string | null = null;
      for (let page = 0; page < pages; page++) {
        const result: MovementPage = await api<MovementPage>(
          `/stock/movements?siteId=${siteId}${nextCursor ? `&cursor=${nextCursor}` : ""}`,
        );
        items.push(...result.items);
        nextCursor = result.nextCursor;
        if (!nextCursor) break;
      }
      if (cancelled) return;
      setData({ items, nextCursor });
      setError(null);
    }
    load().catch((cause: unknown) => {
      if (!cancelled) setError(cause instanceof ApiError ? cause.message : "Chargement impossible");
    });
    return () => {
      cancelled = true;
    };
  }, [siteId, pages, version]);

  const names = new Map(stock.items.map((item) => [item.productId, item.productName]));
  const codes = new Map(lots.items.map((lot) => [lot.id, lot.code]));

  return (
    <Status loading={!data && !error} error={error}>
      <DataTable
        label="Mouvements"
        badge={false}
        columns={["Date", "Lot", "Produit", "Type", "Avant", "Après", "Delta"]}
        rows={(data?.items ?? []).map((item) => [
          new Date(item.createdAt).toLocaleString("fr-FR"),
          item.lotId ? (codes.get(item.lotId) ?? item.lotId) : "—",
          names.get(item.productId) ?? item.productId,
          item.type,
          String(item.before),
          String(item.after),
          String(item.delta),
        ])}
      />
      {data?.nextCursor && (
        <Button variant="secondary" onClick={() => setPages(pages + 1)}>Voir plus</Button>
      )}
    </Status>
  );
}

export function MouvementsLivePage() {
  const [siteId, setSiteId] = useState<SiteId>("hangar");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Stock" breadcrumb="Toasterie / Stock" title="Historique des mouvements" />
      <SiteSelect value={siteId} onChange={setSiteId} />
      <MovementList key={siteId} siteId={siteId} />
    </div>
  );
}

export function InventaireLivePage() {
  const { role } = useAuth();
  const canWrite = role === "employee" || role === "manager";
  const [siteId, setSiteId] = useState<SiteId>("magasin");
  const lots = useLive<Lot>("lots", siteId);
  const [lotId, setLotId] = useState("");
  // La saisie appartient à un lot : si celui-ci disparaît, elle ne passe pas sur un autre.
  const [draft, setDraft] = useState<{ lotId: string; value: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Même saisie renvoyée après une coupure = même clé, donc un seul mouvement.
  const idempotencyKey = useRef<string | null>(null);
  const items = lots.items.filter((lot) => lot.status === "actif");
  const selected = items.find((lot) => lot.id === lotId) ?? items[0];
  const value = draft && draft.lotId === selected?.id ? draft.value : String(selected?.quantity ?? "");

  function reset() {
    idempotencyKey.current = null;
    setMessage(null);
    setError(null);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!selected) return;
    setMessage(null);
    setError(null);
    setPending(true);
    try {
      idempotencyKey.current ??= crypto.randomUUID();
      await api("/stock/movements", {
        method: "POST",
        headers: { "Idempotency-Key": idempotencyKey.current },
        body: JSON.stringify({
          lotId: selected.id,
          type: "ajustement",
          quantityAfter: Number(value),
        }),
      });
      idempotencyKey.current = null;
      setDraft(null);
      setMessage("Ajustement enregistré.");
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Enregistrement impossible");
    } finally {
      setPending(false);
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
          setDraft(null);
          reset();
        }}
      />
      {!canWrite && <p className="text-sm text-muted">Seul un employé ou un gérant peut ajuster un lot.</p>}
      <Status loading={lots.loading} error={lots.error}>
        <form className="flex flex-col gap-4" onSubmit={submit}>
          <label className="flex flex-col gap-2 text-sm font-medium">
            Lot
            <select
              className={fieldClass}
              value={selected?.id ?? ""}
              onChange={(event) => {
                setLotId(event.target.value);
                setDraft(null);
                reset();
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
              value={value}
              onChange={(event) => {
                if (selected) setDraft({ lotId: selected.id, value: event.target.value });
                reset();
              }}
              required
            />
          </label>
          {canWrite && <Button type="submit" disabled={pending || !selected}>Enregistrer</Button>}
        </form>
      </Status>
      {message && <StatusBadge>{message}</StatusBadge>}
      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  );
}

const NO_THRESHOLD: Threshold = { minStock: 0, reorderPoint: 0, defaultOrderQuantity: 0 };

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
      : Promise.resolve(NO_THRESHOLD),
    `seuils:${canEdit}:${selectedProductId}:${siteId}`,
  );
  const [draft, setDraft] = useState<Partial<Record<keyof Threshold, string>>>({});
  const threshold = thresholds.data ?? NO_THRESHOLD;
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    try {
      const saved = await api<Threshold>(`/products/${selectedProductId}/thresholds?siteId=${siteId}`, {
        method: "PUT",
        body: JSON.stringify({
          minStock: Number(draft.minStock ?? threshold.minStock),
          reorderPoint: Number(draft.reorderPoint ?? threshold.reorderPoint),
          defaultOrderQuantity: Number(draft.defaultOrderQuantity ?? threshold.defaultOrderQuantity),
        }),
      });
      thresholds.setData(saved);
      setDraft({});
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
            setDraft({});
            setMessage(null);
            setError(null);
          }}
        />
        <label className="flex min-w-0 flex-1 basis-60 flex-col gap-2 text-sm font-medium">
          Produit
          <select
            className={fieldClass}
            value={selectedProductId}
            onChange={(event) => {
              setProductId(event.target.value);
              setDraft({});
              setMessage(null);
              setError(null);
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
                  value={draft[key] ?? threshold[key]}
                  onChange={(event) => setDraft({ ...draft, [key]: event.target.value })}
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
