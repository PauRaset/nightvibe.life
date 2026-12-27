// REVISAR POR ASESOR LEGAL ANTES DE PUBLICAR
import type { Metadata } from "next";
import { LegalLayout, type LegalSection } from "@/components/legal/LegalLayout";
import { CONTACT_EMAIL, accountDeletionLink, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

// Google Play exige que esta página sea pública: no depende de legalPagesReady
// (siempre indexable, en el footer y en el sitemap).
export const metadata: Metadata = pageMetadata({
  title: "Eliminar tu cuenta",
  description: `Cómo eliminar tu cuenta de ${siteConfig.name}, qué datos se borran y cuáles se conservan seudonimizados.`,
  path: accountDeletionLink.href,
});

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const sections: LegalSection[] = [
  {
    id: "desde-la-app",
    title: "Cómo eliminarla desde la app (inmediato)",
    content: (
      <>
        <ol className="mt-4 list-decimal pl-5">
          <li>Abre {siteConfig.name} y ve a tu Perfil.</li>
          <li>Entra en Ajustes → Eliminar cuenta.</li>
          <li>Escribe ELIMINAR y confirma tu número de teléfono con el código SMS.</li>
        </ol>
        <p>
          <strong>La eliminación es inmediata y no se puede deshacer.</strong>
        </p>
      </>
    ),
  },
  {
    id: "sin-la-app",
    title: "Si ya no tienes la app",
    content: (
      <p>
        Escribe a {mail} desde cualquier correo indicando el número de teléfono de tu cuenta. Por
        seguridad, podemos pedirte que confirmes que el número es tuyo. La atendemos en un máximo de
        30 días.
      </p>
    ),
  },
  {
    id: "que-se-elimina",
    title: "Qué se elimina",
    content: (
      <ul>
        <li>
          Tu perfil: teléfono, fecha de nacimiento, nombre de usuario, nombre, biografía, foto de
          perfil, usuario de Instagram y preferencias.
        </li>
        <li>Tus seguidores, seguidos, solicitudes y bloqueos.</li>
        <li>Tus asistencias a eventos («Quién va»).</li>
        <li>Las fotos que has subido a eventos, y tus reacciones.</li>
        <li>Tus notificaciones y tu progreso en promociones de clubs.</li>
        <li>Tu inscripción en listas de eventos que aún no han empezado.</li>
        <li>Tu cuenta de inicio de sesión.</li>
      </ul>
    ),
  },
  {
    id: "que-se-conserva",
    title: "Qué se conserva, con los pedidos seudonimizados",
    content: (
      <ul>
        <li>
          Los pedidos de entradas: se eliminan tu nombre, email, teléfono e IP, y se conservan solo
          los datos de la compra (evento, importe, fecha) con una referencia interna que no te
          identifica, por obligaciones contables y fiscales y para gestionar reembolsos.
        </li>
        <li>
          Las entradas ya pagadas de eventos futuros siguen siendo válidas en la puerta con el QR que
          recibiste por email, pero dejan de aparecer en la app.
        </li>
        <li>Los registros de acceso de los clubs no contienen datos personales.</li>
        <li>
          Los datos de pago los gestiona Stripe, que los conserva según su propia política de
          privacidad.
        </li>
        <li>
          Las copias de seguridad se renuevan automáticamente: los datos eliminados desaparecen de
          ellas en un máximo de 30 días.
        </li>
      </ul>
    ),
  },
  {
    id: "cuentas-de-club",
    title: "Cuentas de club",
    content: <p>Las cuentas de club se dan de baja escribiendo a {mail}.</p>,
  },
];

export default function EliminarCuentaPage() {
  return (
    <LegalLayout
      title={`Eliminar tu cuenta de ${siteConfig.name}`}
      lastUpdated="diciembre de 2026"
      sections={sections}
    />
  );
}
