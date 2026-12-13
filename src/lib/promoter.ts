import { cache } from "react";
import { z } from "zod";
import { formatTime } from "@/lib/ticketClaim";

// Página pública de un promotor (/p/[slug]). Se pide SIEMPRE desde el servidor de
// Next: GET {API_BASE}/api/public/promoters/:slug (sin auth).

const DEFAULT_API_BASE = "https://api.nightvibe.life";
const MAX_SLUG_LENGTH = 100;
const TIMEOUT_MS = 8000;
/** Segundos. La página y la petición se regeneran como mucho cada minuto. */
export const PROMOTER_REVALIDATE = 60;

// Una imagen rota no debe tumbar la página: si no es una URL http(s), se ignora.
const imageUrl = z.url({ protocol: /^https?$/ }).nullish().catch(null);

// Esquema tolerante: cualquier campo opcional que falte o llegue con otro tipo
// no rompe la página, solo deja de mostrarse.
const guestListSchema = z
  .object({
    enabled: z.boolean().nullish().catch(null),
    mode: z.string().nullish().catch(null),
    priceEUR: z.number().nullish().catch(null),
    closesAt: z.string().nullish().catch(null),
    isOpen: z.boolean().nullish().catch(null),
    isFull: z.boolean().nullish().catch(null),
  })
  .nullish()
  .catch(null);

const eventSchema = z.object({
  _id: z.string(),
  title: z.string(),
  startAt: z.string().nullish().catch(null),
  endAt: z.string().nullish().catch(null),
  imageUrl,
  guestList: guestListSchema,
  promoterFull: z.boolean().nullish().catch(null),
});

const promoterPageSchema = z.object({
  promoter: z.object({ name: z.string(), code: z.string() }),
  club: z.object({
    id: z.string().nullish().catch(null),
    name: z.string(),
    avatarUrl: imageUrl,
  }),
  events: z.array(eventSchema).catch([]),
});

export type PromoterPage = z.infer<typeof promoterPageSchema>;
export type PromoterEvent = PromoterPage["events"][number];

/** El slug no distingue mayúsculas: siempre se trabaja en minúsculas. */
export function normalizeSlug(slug: string): string {
  let value = slug;
  try {
    value = decodeURIComponent(slug);
  } catch {
    // Un "%" suelto: se usa tal cual (el backend responderá 404).
  }
  return value.trim().toLowerCase();
}

/**
 * null → el promotor no existe o ya no está activo (404 del backend).
 * Cualquier otro fallo lanza error y lo recoge error.tsx.
 * Envuelta en cache() para que generateMetadata y la página compartan petición.
 */
export const getPromoterPage = cache(async (slug: string): Promise<PromoterPage | null> => {
  if (!slug || slug.length > MAX_SLUG_LENGTH) return null;

  const apiBase = (process.env.API_BASE || DEFAULT_API_BASE).replace(/\/+$/, "");
  const url = `${apiBase}/api/public/promoters/${encodeURIComponent(slug)}`;
  const res = await fetch(url, {
    next: { revalidate: PROMOTER_REVALIDATE },
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`[promoter] El backend respondió ${res.status}.`);

  const parsed = promoterPageSchema.safeParse(await res.json());
  if (!parsed.success) throw new Error("[promoter] Respuesta del backend con formato inesperado.");

  // Orden cronológico: el primero es el "próximo evento" de la vista previa.
  const events = [...parsed.data.events].sort(
    (a, b) => timeOf(a.startAt) - timeOf(b.startAt),
  );
  return { ...parsed.data, events };
});

function timeOf(value: string | null | undefined): number {
  const t = value ? new Date(value).getTime() : NaN;
  return Number.isNaN(t) ? Number.POSITIVE_INFINITY : t;
}

export type GuestListStatus = {
  /** "Lista gratis · apúntate hasta las 01:30" */
  text: string | null;
  full: boolean;
  closed: boolean;
};

export function guestListStatus(event: PromoterEvent): GuestListStatus {
  const list = event.guestList;
  const full = Boolean(event.promoterFull || list?.isFull);
  if (!list || list.enabled === false) return { text: null, full, closed: false };

  const price = list.priceEUR ?? 0;
  const free = list.mode === "free" || price <= 0;
  const priceText = free
    ? "Lista gratis"
    : `Lista · ${new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(price)}`;
  const until = formatTime(list.closesAt);
  const text = until ? `${priceText} · apúntate hasta las ${until}` : priceText;

  return { text, full, closed: !full && list.isOpen === false };
}
