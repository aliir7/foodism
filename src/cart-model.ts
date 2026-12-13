import { lineKey, extras, type Line } from './order';
import { lookup, canCustomize } from './deals';
export type Lines = Record<string, Line>;
export const countItems = (lines: Lines) =>
  Object.values(lines).reduce((sum, line) => sum + line.quantity, 0);
export const countProduct = (lines: Lines, slug: string) =>
  Object.values(lines)
    .filter((line) => line.slug === slug)
    .reduce((sum, line) => sum + line.quantity, 0);
export function addLine(lines: Lines, slug: string, quantity = 1, options: string[] = []): Lines {
  if (!lookup(slug) || !Number.isFinite(quantity) || quantity < 1) return lines;
  const normalized = [...new Set(options)]
    .filter((id) => canCustomize(slug) && extras.some((e) => e.id === id))
    .sort();
  const key = lineKey(slug, normalized);
  const next = Math.min(99, (lines[key]?.quantity ?? 0) + Math.floor(quantity));
  if (next === lines[key]?.quantity) return lines;
  return { ...lines, [key]: { slug, extras: normalized, quantity: next } };
}
export function removeLine(lines: Lines, key: string, all = false): Lines {
  const line = lines[key];
  if (!line) return lines;
  const next = { ...lines };
  if (!all && line.quantity > 1) next[key] = { ...line, quantity: line.quantity - 1 };
  else delete next[key];
  return next;
}
