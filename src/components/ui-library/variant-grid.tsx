import type { ComparisonRow } from "@/lib/ui-library/component-types";

type VariantGridProps = {
  rows: ComparisonRow[];
};

export function VariantGrid({ rows }: VariantGridProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[880px] border-separate border-spacing-y-4">
        <thead className="font-body">
          <tr className="text-left text-[11px] uppercase tracking-widest text-foreground-muted">
            <th className="px-4 pb-6 font-semibold">Component State</th>
            <th className="px-4 pb-6 font-semibold">Primary Variant</th>
            <th className="px-4 pb-6 font-semibold">Secondary Variant</th>
            <th className="px-4 pb-6 font-semibold">Ghost / Tertiary</th>
          </tr>
        </thead>
        <tbody className="text-foreground">
          {rows.map((row) => (
            <tr
              className={[
                "rounded-xl bg-surface-low/40 shadow-[0_10px_30px_-26px_rgba(42,52,57,0.3)]",
                row.muted ? "opacity-50" : "",
              ].join(" ")}
              key={row.state}
            >
              <td
                className={[
                  "border-l-4 py-6 pl-6 pr-4 font-medium",
                  row.active ? "border-accent" : "border-transparent",
                ].join(" ")}
              >
                {row.state}
              </td>
              {row.cells.map((cell) => (
                <td className="px-4 py-6" key={cell.key}>
                  {cell.preview}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
