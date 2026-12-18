import type { FieldDef } from "pivotloom";

export interface Sale {
  region: string;
  country: string;
  city: string;
  category: string;
  product: string;
  channel: string;
  year: number;
  units: number;
  revenue: number;
  profit: number;
}

const places: Record<string, Record<string, string[]>> = {
  Asia: { India: ["Mumbai", "Pune", "Delhi"], Japan: ["Tokyo", "Osaka"], Singapore: ["Singapore"] },
  Europe: { Germany: ["Berlin", "Munich"], France: ["Paris", "Lyon"], Spain: ["Madrid", "Sevilla"] },
  Americas: { Brazil: ["São Paulo"], Canada: ["Toronto", "Vancouver"], "United States": ["Austin", "Boston", "Chicago"] },
  Africa: { Egypt: ["Cairo"], Kenya: ["Nairobi", "Mombasa"] },
};
const products: Record<string, string[]> = {
  Electronics: ["Phone", "Laptop", "Tablet", "Headphones"],
  Furniture: ["Chair", "Desk", "Shelf"],
  Office: ["Pen", "Notebook", "Printer"],
  Sports: ["Bike", "Tent", "Shoes"],
};
const channels = ["Online", "Retail", "Partner"];

// A small seeded generator, so that everyone sees the same numbers.
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeSales(count: number): Sale[] {
  const rand = rng(7);
  const pick = <T,>(list: T[]) => list[Math.floor(rand() * list.length)];
  const out: Sale[] = new Array(count);
  for (let i = 0; i < count; i++) {
    const region = pick(Object.keys(places));
    const country = pick(Object.keys(places[region]));
    const category = pick(Object.keys(products));
    const units = 1 + Math.floor(rand() * 20);
    const revenue = Math.round(units * (20 + rand() * 480));
    out[i] = {
      region,
      country,
      city: pick(places[region][country]),
      category,
      product: pick(products[category]),
      channel: pick(channels),
      year: 2022 + Math.floor(rand() * 4),
      units,
      revenue,
      profit: Math.round(revenue * (0.05 + rand() * 0.35)),
    };
  }
  return out;
}

export const fields: FieldDef<Sale>[] = [
  { id: "region", label: "Region" },
  { id: "country", label: "Country" },
  { id: "city", label: "City" },
  { id: "category", label: "Category" },
  { id: "product", label: "Product" },
  { id: "channel", label: "Channel" },
  { id: "year", label: "Year" },
  { id: "units", label: "Units" },
  { id: "revenue", label: "Revenue", format: { style: "currency", currency: "USD", maximumFractionDigits: 0 } },
  { id: "profit", label: "Profit", format: { style: "currency", currency: "USD", maximumFractionDigits: 0 } },
];
