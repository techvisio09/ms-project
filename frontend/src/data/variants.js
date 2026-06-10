// Variant resolution: groups products into families (Office 2021, Word 2021, Windows 11, ...)
// so the product page can offer Edition / Operating-system selectors that navigate
// to the real matching product in the catalog.
import { products, businessProducts, allProducts } from "../mock";

const norm = (s) => s.toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ");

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

export const parseVariant = (p) => {
  const n = norm(p.name);
  const year = (n.match(/\b(20\d{2})\b/) || [])[1] || null;
  const os = p.platform === "Mac" ? "Mac" : "PC";
  let family = null;
  let edition = null;
  let editionLabel = "Edition";

  if (n.includes("project")) {
    family = "project";
    edition = year;
    editionLabel = "Version";
  } else if (n.includes("visio")) {
    family = "visio";
    edition = year;
    editionLabel = "Version";
  } else if (n.startsWith("windows")) {
    const v = n.includes("11") ? "11" : n.includes("10") ? "10" : null;
    if (v) {
      family = `windows-${v}`;
      edition = n.includes("pro") ? "Pro" : "Home";
    }
  } else if (n.includes("word") && year) {
    family = `word-${year}`;
  } else if (n.includes("excel") && year) {
    family = `excel-${year}`;
  } else if (n.includes("office") && year) {
    family = `office-${year}`;
    if (n.includes("professional plus")) edition = "Professional Plus";
    else if (n.includes("home and business")) edition = "Home and Business";
    else if (n.includes("home and student")) edition = "Home and Student";
    else if (n.includes("home")) edition = "Home";
  }

  return { ...p, os, year, family, edition, editionLabel };
};

const EDITION_ORDER = ["Home and Business", "Professional Plus", "Home and Student", "Home", "Pro", "2024", "2021", "2019"];

export const getVariantGroup = (product) => {
  const cur = parseVariant(product);
  if (!cur.family) return { cur, editions: [], osOptions: [], group: [] };
  const group = catalog.map(parseVariant).filter((p) => p.family === cur.family);
  let editions = [...new Set(group.map((p) => p.edition).filter(Boolean))].sort(
    (a, b) => EDITION_ORDER.indexOf(a) - EDITION_ORDER.indexOf(b)
  );
  let osOptions = [...new Set(group.map((p) => p.os))].sort((a) => (a === "PC" ? -1 : 1));
  if (editions.length < 2) editions = [];
  if (osOptions.length < 2) osOptions = [];
  return { cur, editions, osOptions, group };
};
