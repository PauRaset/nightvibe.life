import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { GradientButton } from "@/components/GradientButton";
import { CopyCodeButton } from "@/components/promoter/CopyCodeButton";
import { siteConfig } from "@/config/site";
import { ogImage } from "@/lib/metadata";
import {
  getPromoterPage,
  guestListStatus,
  normalizeSlug,
  type PromoterEvent,
} from "@/lib/promoter";
import { formatEventDate } from "@/lib/ticketClaim";

// Página pública de un promotor: /p/<slug>. Se comparte por WhatsApp e Instagram
// y, con la app instalada, la abre la propia app (Universal Links, ver
// src/app/.well-known/apple-app-site-association/route.ts).
//
// ISR: se genera en la primera visita y se regenera como mucho cada 60 s.
// revalidate tiene que ser un literal: mantenlo igual que PROMOTER_REVALIDATE
// (src/lib/promoter.ts), que es el de la petición al backend.
export const revalidate = 60;
// Ningún promotor se genera en el build; [] activa el ISR bajo demanda.
export function generateStaticParams() {
  return [];
}

/** URL de la App Store. Sin ella, no se enseña el botón de descarga. */
function appStoreUrl(): string | null {
  return process.env.NEXT_PUBLIC_APP_STORE_URL?.trim() || siteConfig.stores.appStore || null;
}

export async function generateMetadata({ params }: PageProps<"/p/[slug]">): Promise<Metadata> {
  const slug = normalizeSlug((await params).slug);
  const data = await getPromoterPage(slug);
  if (!data) return { title: "Enlace no disponible", robots: { index: false, follow: true } };

  const { promoter, club, events } = data;
  const path = `/p/${encodeURIComponent(slug)}`;
  const title = `Apúntate a la lista de ${promoter.name} · ${siteConfig.name}`;
  const next = events[0];
  const nextDate = next ? formatEventDate(next.startAt) : null;
  const description = next
    ? `${club.name}. Próximo evento: ${[next.title, nextDate].filter(Boolean).join(", ")}. Apúntate con el código ${promoter.code}.`
    : `${club.name}. Apúntate a la lista con el código ${promoter.code} en ${siteConfig.name}.`;

  // Imagen del próximo evento o, si no tiene, la de marca. El avatar del club no:
  // es demasiado pequeño para la vista previa grande de WhatsApp.
  const images = [next?.imageUrl ? { url: next.imageUrl, alt: next.title } : ogImage];
  const appStoreId = process.env.APP_STORE_ID?.trim();

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    // Páginas de personas concretas con contenido que cambia cada noche: se
    // comparten por enlace, no hace falta que salgan en buscadores.
    robots: { index: false, follow: true },
    // Smart App Banner de Safari (iOS). app-argument: la URL completa de la página.
    ...(appStoreId && {
      itunes: { appId: appStoreId, appArgument: `${siteConfig.siteUrl}${path}` },
    }),
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "es_ES",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function PromoterPageRoute({ params }: PageProps<"/p/[slug]">) {
  const slug = normalizeSlug((await params).slug);
  const data = await getPromoterPage(slug);
  if (!data) notFound();

  const { promoter, club, events } = data;
  const storeUrl = appStoreUrl();

  return (
    <article className="mx-auto w-full max-w-md px-5 pt-8 pb-20 sm:pt-14">
      <header className="flex items-center gap-4">
        <ClubAvatar name={club.name} url={club.avatarUrl} />
        <div className="min-w-0">
          <h1 className="text-balance text-3xl leading-[1.1] font-extrabold tracking-tight text-white">
            Lista de {promoter.name}
          </h1>
          <p className="mt-1 truncate text-lg font-bold text-nv-muted">{club.name}</p>
        </div>
      </header>

      <section aria-labelledby="codigo" className="mt-8 rounded-[2rem] bg-nv-surface px-6 pt-8 pb-5 text-center">
        <h2 id="codigo" className="text-base font-bold text-nv-muted">
          Código de {promoter.name}
        </h2>
        <p className="mt-3 font-mono text-5xl font-extrabold tracking-[0.12em] break-all text-white select-all sm:text-6xl">
          {promoter.code}
        </p>
        <div className="mt-7">
          <CopyCodeButton code={promoter.code} />
        </div>
      </section>

      <section aria-labelledby="eventos" className="mt-14">
        <h2 id="eventos" className="text-2xl font-extrabold tracking-tight text-white">
          Próximas listas
        </h2>
        {events.length > 0 ? (
          <ul className="mt-5 flex flex-col gap-4">
            {events.map((event) => (
              <li key={event._id}>
                <EventItem event={event} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-lg text-nv-muted">
            {promoter.name} no tiene listas abiertas ahora mismo.
          </p>
        )}
      </section>

      <section aria-labelledby="como" className="mt-14">
        <h2 id="como" className="text-2xl font-extrabold tracking-tight text-white">
          Cómo apuntarte
        </h2>
        <ol className="mt-5 flex flex-col gap-4">
          <Step n={1}>Descarga {siteConfig.name}.</Step>
          <Step n={2}>Abre el evento.</Step>
          <Step n={3}>
            Pestaña «Lista» y pon el código{" "}
            <code className="font-mono font-bold text-white">{promoter.code}</code>.
          </Step>
        </ol>
        {storeUrl && (
          <GradientButton href={storeUrl} className="mt-8 w-full">
            Descargar {siteConfig.name}
          </GradientButton>
        )}
      </section>

      <p className="mt-14 text-sm leading-relaxed text-nv-dim">
        La lista y los eventos son de {club.name}. {siteConfig.name} es la plataforma con la que te
        apuntas.
      </p>
    </article>
  );
}

function ClubAvatar({ name, url }: { name: string; url: string | null | undefined }) {
  if (url) {
    return (
      // Imagen del backend en un host que no controlamos: <img> directo, sin
      // pasar por el optimizador de next/image (que exigiría remotePatterns).
      // eslint-disable-next-line @next/next/no-img-element
      <img src={url} alt="" className="size-16 shrink-0 rounded-full bg-nv-surface-strong object-cover" />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="flex size-16 shrink-0 items-center justify-center rounded-full bg-nv-surface-strong text-2xl font-extrabold text-white"
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

function EventItem({ event }: { event: PromoterEvent }) {
  const date = formatEventDate(event.startAt);
  const list = guestListStatus(event);

  return (
    <article className="overflow-hidden rounded-3xl bg-nv-surface">
      {event.imageUrl && (
        <div className="relative aspect-[16/9] w-full bg-nv-surface-strong">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={event.imageUrl} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        </div>
      )}
      <div className="px-5 pt-4 pb-5">
        <h3 className="text-xl leading-tight font-extrabold text-white">{event.title}</h3>
        {date && <p className="mt-1 text-nv-muted">{date}</p>}
        {(list.text || list.full || list.closed) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            {list.text && !list.full && !list.closed && (
              <p className="font-bold text-white">{list.text}</p>
            )}
            {list.full && <Tag>Lista completa</Tag>}
            {list.closed && <Tag>Lista cerrada</Tag>}
          </div>
        )}
      </div>
    </article>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-nv-warning/10 px-3 py-1 text-sm font-bold text-nv-warning">
      {children}
    </span>
  );
}

function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-nv-surface-strong text-sm font-extrabold text-white"
      >
        {n}
      </span>
      <span className="pt-1 text-lg text-nv-text">{children}</span>
    </li>
  );
}
