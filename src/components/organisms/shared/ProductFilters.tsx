"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/molecules/ProductCard";
import { PRODUCT_CATEGORY_LABELS, USE_CASE_LABELS } from "@/data/products";
import { categoryVisual, toneStyle, USE_CASE_ICONS } from "@/lib/category-visuals";
import { cn } from "@/lib/utils";
import type { Product, ProductCategory, ProductUseCase } from "@/types";

type FiltersProps = {
  items: Product[];
  initialCategory?: "" | ProductCategory;
  initialUseCase?: "" | ProductUseCase;
};

const normalize = (value: string) => value.toLocaleLowerCase("tr");

export function ProductFilters({
  items,
  initialCategory = "",
  initialUseCase = "",
}: FiltersProps) {
  const [category, setCategory] = useState<"" | ProductCategory>(initialCategory);
  const [useCase, setUseCase] = useState<"" | ProductUseCase>(initialUseCase);
  const [brand, setBrand] = useState("");
  const [query, setQuery] = useState("");

  const brands = useMemo(
    () => [...new Set(items.map((i) => i.brand))].sort((a, b) => a.localeCompare(b, "tr")),
    [items],
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<ProductCategory, number>();
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return (Object.keys(PRODUCT_CATEGORY_LABELS) as ProductCategory[])
      .map((key) => ({ key, count: counts.get(key) ?? 0 }))
      .filter((entry) => entry.count > 0);
  }, [items]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return items.filter((item) => {
      const matchesCategory = !category || item.category === category;
      const matchesUse = !useCase || item.useCases.includes(useCase);
      const matchesBrand = !brand || item.brand === brand;
      const matchesQuery =
        !q ||
        normalize(item.title).includes(q) ||
        normalize(item.brand).includes(q) ||
        normalize(item.description).includes(q);
      return matchesCategory && matchesUse && matchesBrand && matchesQuery;
    });
  }, [items, category, useCase, brand, query]);

  const hasFilters = Boolean(category || useCase || brand || query);
  const clearAll = () => {
    setCategory("");
    setUseCase("");
    setBrand("");
    setQuery("");
  };

  return (
    <div>
      {/* Kategori şeridi: her kategori kendi ikon ve rengiyle */}
      <div
        className="scrollbar-none -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0 lg:grid-cols-6"
        role="group"
        aria-label="Kategoriye göre filtrele"
      >
        <button
          type="button"
          onClick={() => setCategory("")}
          aria-pressed={category === ""}
          className={cn(
            "flex min-w-[9.5rem] snap-start flex-col items-start gap-3 rounded-2xl border p-4 text-left transition md:min-w-0",
            category === ""
              ? "border-forest-800 bg-forest-800 text-white shadow-premium"
              : "border-earth-400/15 bg-white text-ink-900 hover:border-forest-700/30 hover:shadow-premium",
          )}
        >
          <span
            className={cn(
              "grid size-10 place-items-center rounded-xl",
              category === "" ? "bg-white/15" : "bg-forest-50 text-forest-800",
            )}
          >
            <LayoutGrid className="size-5" aria-hidden />
          </span>
          <span>
            <span className="block text-sm font-bold">Tüm ürünler</span>
            <span
              className={cn(
                "text-xs",
                category === "" ? "text-white/70" : "text-ink-500",
              )}
            >
              {items.length} ürün
            </span>
          </span>
        </button>
        {categoryCounts.map(({ key, count }) => {
          const visual = categoryVisual(key);
          const Icon = visual.icon;
          const active = category === key;
          return (
            <button
              key={key}
              type="button"
              style={toneStyle(key)}
              onClick={() => setCategory(active ? "" : key)}
              aria-pressed={active}
              className={cn(
                "flex min-w-[9.5rem] snap-start flex-col items-start gap-3 rounded-2xl border p-4 text-left transition md:min-w-0",
                active
                  ? "tone-solid border-transparent shadow-premium"
                  : "border-earth-400/15 bg-white text-ink-900 hover:-translate-y-0.5 hover:shadow-premium",
              )}
            >
              <span
                className={cn(
                  "grid size-10 place-items-center rounded-xl",
                  active ? "bg-white/20" : "tone-chip",
                )}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-bold leading-tight">
                  {PRODUCT_CATEGORY_LABELS[key]}
                </span>
                <span className={cn("text-xs", active ? "text-white/75" : "text-ink-500")}>
                  {count} ürün
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Araç çubuğu: arama, kullanım alanı, marka */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-earth-400/10 bg-white p-3 shadow-premium lg:flex-row lg:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Ürün ara</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-400"
            aria-hidden
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ürün veya marka ara: Permolit, EPS, OSB…"
            className="h-11 w-full rounded-xl bg-ivory-100 pl-11 pr-4 text-sm text-ink-900 placeholder:text-ink-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/30"
          />
        </label>

        <div
          className="scrollbar-none flex gap-1 overflow-x-auto rounded-xl bg-ivory-100 p-1"
          role="group"
          aria-label="Kullanım alanı"
        >
          {(["", ...Object.keys(USE_CASE_LABELS)] as ("" | ProductUseCase)[]).map((key) => {
            const UseIcon = key ? USE_CASE_ICONS[key] : null;
            const active = useCase === key;
            return (
              <button
                key={key || "all"}
                type="button"
                onClick={() => setUseCase(key)}
                aria-pressed={active}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition",
                  active
                    ? "bg-white text-forest-800 shadow-sm"
                    : "text-ink-500 hover:text-ink-900",
                )}
              >
                {UseIcon && <UseIcon className="size-3.5" aria-hidden />}
                {key ? USE_CASE_LABELS[key] : "Her alan"}
              </button>
            );
          })}
        </div>

        <label className="relative">
          <span className="sr-only">Marka seç</span>
          <SlidersHorizontal
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400"
            aria-hidden
          />
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="h-11 w-full appearance-none rounded-xl bg-ivory-100 pl-10 pr-9 text-sm font-semibold text-ink-900 focus:outline-none focus:ring-2 focus:ring-forest-700/30 lg:w-52"
          >
            <option value="">Tüm markalar</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-400">
            ▾
          </span>
        </label>
      </div>

      <div className="mt-6 mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-500" aria-live="polite">
          <span className="font-bold text-ink-900">{filtered.length}</span> ürün
          {category && ` · ${PRODUCT_CATEGORY_LABELS[category]}`}
          {useCase && ` · ${USE_CASE_LABELS[useCase]}`}
          {brand && ` · ${brand}`}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-sm transition hover:bg-forest-50 hover:text-forest-800"
          >
            <X className="size-3.5" aria-hidden />
            Filtreleri temizle
          </button>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-3xl border border-dashed border-earth-400/30 bg-white/70 p-10 text-center">
          <p className="font-display text-xl font-semibold text-ink-900">
            Bu filtrelere uygun ürün bulunamadı
          </p>
          <p className="mt-2 text-sm text-ink-500">
            Aradığınız ürün rafta olabilir; WhatsApp veya telefonla sorabilirsiniz.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-5 inline-flex h-10 items-center rounded-full bg-forest-800 px-5 text-sm font-semibold text-white transition hover:bg-forest-700"
          >
            Filtreleri temizle
          </button>
        </div>
      )}
    </div>
  );
}
