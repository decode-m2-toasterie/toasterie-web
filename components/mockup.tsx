import { Button, Card, DataTable, Field, PageHeader, StatusBadge } from "@/components/ui";
import type { Action, Page } from "@/lib/mockups";

function Actions({ items }: { items: Action[] }) {
  return (
    <div className="flex flex-wrap gap-4">
      {items.map(([label, href]) => (
        <Button key={label} href={href} variant="secondary">
          {label}
        </Button>
      ))}
    </div>
  );
}

/** Rend une page de maquette à partir de son contenu (données fictives). */
export function Mockup({ page }: { page: Page }) {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow={page.eyebrow} breadcrumb={page.breadcrumb} title={page.title}>
        {page.secondary && <Actions items={[page.secondary]} />}
        {page.action && <Button href={page.action[1]}>{page.action[0]}</Button>}
      </PageHeader>

      {page.intro && <p className="text-sm text-muted">{page.intro}</p>}

      {page.status && (
        <p className="flex flex-wrap items-center gap-3 text-sm">
          <StatusBadge>{page.status[0]}</StatusBadge>
          {page.status[1]}
        </p>
      )}

      {page.fields && (
        <div className="flex flex-wrap gap-4">
          {page.fields.map(([label, value, kind]) => (
            <Field
              key={label}
              label={label}
              value={kind === "search" ? undefined : value}
              placeholder={kind === "search" ? value : undefined}
              select={kind === "select"}
              readOnly={kind === "readonly"}
            />
          ))}
        </div>
      )}

      {page.stats && (
        <div className="flex flex-wrap gap-4">
          {page.stats.map(([label, value, hint]) => (
            <Card key={label} title={label}>
              {hint && <p className="text-sm text-muted">{hint}</p>}
              <p className="text-2xl font-semibold">{value}</p>
            </Card>
          ))}
        </div>
      )}

      {page.blocks && (
        <div className="flex flex-wrap gap-4">
          {page.blocks.map(([title, text]) => (
            <Card key={title} title={title} subtle>
              <p className="text-sm text-muted">{text}</p>
            </Card>
          ))}
        </div>
      )}

      {page.table && (
        <section className="flex flex-col gap-4">
          {page.table.title && <h2 className="text-xl font-semibold">{page.table.title}</h2>}
          <DataTable label={page.table.title ?? page.title} {...page.table} />
        </section>
      )}

      {page.pagination && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-muted">{page.pagination[0]}</p>
          <div className="flex items-center gap-4">
            <Button variant="secondary">Précédent</Button>
            <span className="text-sm">{page.pagination[1]}</span>
            <Button variant="secondary">Suivant</Button>
          </div>
        </div>
      )}

      {page.cards && (
        <div className="flex flex-wrap gap-4">
          {page.cards.map(([title, text, button]) => (
            <Card key={title} title={title}>
              <p className="text-sm text-muted">{text}</p>
              {button && <Actions items={[[button]]} />}
            </Card>
          ))}
        </div>
      )}

      {page.actions && <Actions items={page.actions} />}

      {page.history && (
        <section className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold">Historique</h2>
          <ul className="text-sm leading-6">
            {page.history.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      )}

      {page.note && <p className="text-xs text-muted">{page.note}</p>}
    </div>
  );
}
