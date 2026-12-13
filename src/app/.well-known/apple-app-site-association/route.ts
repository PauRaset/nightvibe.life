// Universal Links de iOS: Apple descarga este archivo (desde su CDN,
// app-site-association.cdn-apple.com) para saber qué rutas abre la app.
// Requisitos de Apple: sin extensión, HTTP 200 directo (sin redirecciones),
// Content-Type application/json y JSON válido.
//
// Route handler en vez de archivo en public/: así el Content-Type y el contenido
// los fija el código y los IDs salen de variables de entorno (APPLE_TEAM_ID,
// IOS_BUNDLE_ID). Se genera en el build (force-static): cambiar las variables en
// Vercel exige volver a desplegar.
//
// Las rutas de FASE 2 (/e, /c, /u) se añadirán aquí cuando existan.

export const dynamic = "force-static";

export function GET() {
  const teamId = process.env.APPLE_TEAM_ID?.trim();
  // Varios bundle IDs separados por comas (p. ej. el provisional y el definitivo
  // mientras dure el cambio): un appID por cada uno.
  const bundleIds = [
    ...new Set(
      (process.env.IOS_BUNDLE_ID ?? "")
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean),
    ),
  ];

  // Sin IDs no se sirve un archivo con placeholders: Apple lo cachearía y la
  // asociación fallaría igualmente. Mejor un 404 claro.
  if (!teamId || bundleIds.length === 0) {
    console.error("[aasa] Faltan APPLE_TEAM_ID o IOS_BUNDLE_ID: se responde 404.");
    return new Response("Not found", { status: 404 });
  }

  const body = {
    applinks: {
      details: [
        {
          appIDs: bundleIds.map((bundleId) => `${teamId}.${bundleId}`),
          components: [{ "/": "/p/*", comment: "Enlaces de promotor" }],
        },
      ],
    },
  };

  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
