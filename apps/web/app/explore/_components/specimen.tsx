import type * as React from "react";

type SpecimenProps = {
  label: string;
  hint?: string;
  children: React.ReactNode;
};

export function Specimen({ label, hint, children }: SpecimenProps) {
  return (
    <section className="rounded-xl border border-gray-iron-200 bg-white">
      <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-gray-iron-200 border-b px-5 py-3">
        <h2 className="font-medium text-gray-iron-900 text-sm">{label}</h2>
        {hint ? <p className="text-gray-iron-500 text-xs">{hint}</p> : null}
      </header>
      <div className="flex flex-wrap items-center gap-4 p-6">{children}</div>
    </section>
  );
}
