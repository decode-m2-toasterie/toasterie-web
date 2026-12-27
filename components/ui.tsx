import Link from "next/link";
import { useId, type ReactNode } from "react";

export function Button({
  children,
  href,
  variant = "primary",
  type = "button",
  disabled,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  const className = `inline-flex min-h-12 items-center justify-center px-4 text-sm font-semibold disabled:opacity-50 ${
    variant === "primary"
      ? "bg-primary text-white"
      : "border border-border bg-surface text-foreground"
  }`;

  return href ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <button type={type} className={className} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

/** Champ de maquette : sans `name` ni `<form>`, rien n'est envoyé. */
export function Field({
  label,
  value,
  placeholder,
  select,
  readOnly,
  type = "text",
}: {
  label: string;
  value?: string;
  placeholder?: string;
  select?: boolean;
  readOnly?: boolean;
  type?: string;
}) {
  const id = useId();
  const className =
    "h-12 w-full border border-field-border bg-surface px-2 text-sm text-foreground";

  return (
    <div className="flex min-w-0 flex-1 basis-60 flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {select ? (
        <select id={id} className={className}>
          <option>{value}</option>
        </select>
      ) : (
        <input
          id={id}
          type={type}
          defaultValue={value}
          placeholder={placeholder}
          readOnly={readOnly}
          className={className}
        />
      )}
    </div>
  );
}

export function StatusBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex min-h-8 items-center bg-surface-subtle px-2 text-xs font-medium">
      {children}
    </span>
  );
}

export function Card({
  title,
  children,
  subtle,
}: {
  title: string;
  children?: ReactNode;
  subtle?: boolean;
}) {
  return (
    <section
      className={`flex flex-1 basis-60 flex-col gap-4 p-6 ${
        subtle ? "bg-surface-subtle" : "border border-border bg-surface"
      }`}
    >
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function DataTable({
  label,
  columns,
  rows,
  rowHref,
  badge = true,
}: {
  label: string;
  columns: string[];
  rows: string[][];
  rowHref?: string;
  /** Affiche la dernière colonne comme un statut. */
  badge?: boolean;
}) {
  return (
    <div className="overflow-x-auto border border-border bg-surface">
      <table aria-label={label} className="min-w-full text-left text-[13px]">
        <thead className="bg-surface-subtle">
          <tr className="h-14">
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="h-14 border-t border-surface-subtle">
              {row.map((cell, index) => (
                <td key={index} className="px-4">
                  {index === 0 && rowHref ? (
                    <Link href={rowHref} className="underline">
                      {cell}
                    </Link>
                  ) : badge && index === row.length - 1 ? (
                    <StatusBadge>{cell}</StatusBadge>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  breadcrumb,
  title,
  children,
}: {
  eyebrow: string;
  breadcrumb: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-2">
      <p className="text-xs font-medium uppercase text-muted">{eyebrow}</p>
      <p className="text-xs text-muted">{breadcrumb}</p>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[32px] font-semibold leading-10">{title}</h1>
        <div className="flex flex-wrap gap-4">{children}</div>
      </div>
    </header>
  );
}
