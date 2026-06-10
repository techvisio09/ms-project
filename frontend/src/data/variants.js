// Variant resolution: groups products into bases (office, word, excel, windows, project, visio)
// with version (2024/2021/2019 or 11/10), edition and OS — so the product page can offer
// Version / Edition / OS selectors that navigate to the real matching product in the catalog.
import { products, businessProducts, allProducts } from "../mock";

const norm = (s) => s.toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ");
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Deduped merged catalog (mock.js has overlapping entries across arrays)
export const catalog = (() => {
  const seen = new Set();
  const out = [];
  [...products, ...businessProducts, ...allProducts].forEach((p) => {
    const k = norm(p.name);
    if (!seen.has(k)) {
      seen.add(k);
      out.push(p);
    }
  });
  return out;
})();

// Resolves a route id to a product — supports both original ids and name-slug ids
// (mega-menu links use slugged names; dedupe may have kept an entry with a different id)
export const findProduct = (id) =>
  catalog.find((p) => p.id === id) || catalog.find((p) => slug(p.name) === id) || null;

export const parseVariant = (p) => {
  const n = norm(p.name);
  const year = (n.match(/\b(20\d{2})\b/) || [])[1] || null;
  // OS: prefer the platform field, fall back to detecting "(Mac)" in the name
  const os = p.platform === "Mac" || (!p.platform && n.includes("mac")) ? "Mac" : "PC";
  let base = null;
  let version = null;
  let edition = null;

  if (n.includes("project")) {
    base = "project";
    version = year;
  } else if (n.includes("visio")) {
    base = "visio";
    version = year;
  } else if (n.startsWith("windows")) {
    const v = n.includes("11") ? "11" : n.includes("10") ? "10" : null;
    if (v) {
      base = "windows";
      version = v;
      edition = n.includes("pro") ? "Pro" : "Home";
    }
  } else if (n.includes("word") && year) {
    base = "word";
    version = year;
  } else if (n.includes("excel") && year) {
    base = "excel";
    version = year;
  } else if (n.includes("office") && year) {
    base = "office";
    version = year;
    if (n.includes("professional plus")) edition = "Professional Plus";
    else if (n.includes("home and business")) edition = "Home and Business";
    else if (n.includes("home and student")) edition = "Home and Student";
    else if (n.includes("home")) edition = "Home";
  }

  return { ...p, os, year, base, version, edition };
};

const EDITION_ORDER = ["Home and Business", "Professional Plus", "Home and Student", "Home", "Pro"];

export const getVariantGroup = (product) => {
  const cur = parseVariant(product);
  if (!cur.base) return { cur, versions: [], editions: [], osOptions: [], baseGroup: [] };

  const baseGroup = catalog.map(parseVariant).filter((p) => p.base === cur.base);

  let versions = [...new Set(baseGroup.map((p) => p.version).filter(Boolean))].sort((a, b) => Number(b) - Number(a));
  // Editions: union across the whole base so unavailable ones render blurred (not hidden)
  let editions = [...new Set(baseGroup.map((p) => p.edition).filter(Boolean))].sort(
    (a, b) => EDITION_ORDER.indexOf(a) - EDITION_ORDER.indexOf(b)
  );
  let osOptions = [...new Set(baseGroup.map((p) => p.os))].sort((a) => (a === "PC" ? -1 : 1));

  if (versions.length < 2) versions = [];
  if (editions.length < 2) editions = [];
  if (osOptions.length < 2) osOptions = [];

  return { cur, versions, editions, osOptions, baseGroup };
};
