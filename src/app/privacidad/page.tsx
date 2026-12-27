// REVISAR POR ASESOR LEGAL ANTES DE PUBLICAR
import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, type LegalSection } from "@/components/legal/LegalLayout";
import { CONTACT_EMAIL, accountDeletionLink, privacyLink, siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

// App Store y Google Play enlazan a esta página: no depende de legalPagesReady
// (siempre indexable, en el footer y en el sitemap).
export const metadata: Metadata = pageMetadata({
  title: "Política de privacidad",
  description: `Cómo trata ${siteConfig.name} tus datos personales en la app, en la web y en el portal para locales.`,
  path: privacyLink.href,
});

const { legal } = siteConfig;
const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
const deletion = <Link href={accountDeletionLink.href}>Eliminar tu cuenta</Link>;

// La parte de la web se basa en lo que hace el código (octubre de 2026):
// - el formulario de /locales envía nombre, local, ciudad, email, teléfono y
//   mensaje por email con SendGrid; no se guarda en ninguna base de datos;
// - la web no usa cookies, analítica ni recursos de terceros.
const sections: LegalSection[] = [
  {
    id: "responsable",
    title: "Quién es el responsable",
    content: (
      <p>
        El responsable del tratamiento de tus datos es <strong>{legal.holder}</strong>, persona
        física y titular de {siteConfig.name}. Puedes escribir para cualquier cuestión de privacidad
        a {mail}.
      </p>
    ),
  },
  {
    id: "ambito",
    title: "A qué se aplica",
    content: (
      <p>
        A la app {siteConfig.name} para iPhone y Android, a la web nightvibe.life y al portal para
        locales clubs.nightvibe.life.
      </p>
    ),
  },
  {
    id: "datos",
    title: "Qué datos tratamos",
    content: (
      <>
        <h3>En la app</h3>
        <ul>
          <li>
            <strong>Cuenta</strong>: número de teléfono, fecha de nacimiento, nombre, nombre de
            usuario, foto de perfil, biografía, usuario de Instagram (si lo añades) y tus ajustes de
            privacidad y notificaciones.
          </li>
          <li>
            <strong>Actividad</strong>: eventos a los que marcas que vas, seguidores y seguidos,
            solicitudes y bloqueos, fotos que subes a eventos y tus reacciones, progreso en
            promociones de los clubs e inscripción en listas.
          </li>
          <li>
            <strong>Compras</strong>: correo electrónico, pedidos y entradas (evento, tipo de
            entrada, importe y fecha), la declaración de edad del evento y la IP desde la que
            compras. Los datos de la tarjeta los introduces directamente en Stripe:{" "}
            {siteConfig.name} no los recibe.
          </li>
          <li>
            <strong>Ubicación</strong>: solo si das permiso, para mostrarte eventos cercanos y tu
            ciudad. No la guardamos en tu perfil.
          </li>
          <li>
            <strong>Dispositivo y uso técnico</strong>: identificador para notificaciones push,
            dirección IP y datos técnicos necesarios para que la app funcione. No usamos herramientas
            de analítica ni de publicidad.
          </li>
          <li>
            <strong>Denuncias y comunicaciones</strong>: las denuncias que envías o recibes y los
            correos que nos escribes.
          </li>
        </ul>

        <h3>En el portal para locales</h3>
        <p>
          Datos de contacto y de acceso de las personas que gestionan un local y de su personal.
        </p>

        <h3>En la web</h3>
        <p>
          Al navegar por la web no te pedimos ningún dato ni usamos cookies ni herramientas de
          analítica. El servidor que la aloja registra datos técnicos de cada conexión (como la
          dirección IP y el navegador) para poder servirla y mantenerla segura.
        </p>
        <p>Si envías el formulario de contacto para locales, recogemos lo que escribes en él:</p>
        <ul>
          <li>tu nombre, tu email y tu teléfono;</li>
          <li>el nombre del local y la ciudad;</li>
          <li>el mensaje que nos escribes;</li>
          <li>y la constancia de que has aceptado esta política, con la fecha y la hora del envío.</li>
        </ul>
        <p>
          Para evitar envíos masivos, el formulario usa tu dirección IP de forma temporal: solo se
          mantiene en la memoria del servidor durante unos minutos y no se guarda.
        </p>
      </>
    ),
  },
  {
    id: "finalidad",
    title: "Para qué los usamos y con qué base legal",
    content: (
      <ul>
        <li>
          <strong>Prestar el servicio</strong> (tu cuenta, el feed, el mapa, «Quién va», las fotos y
          las promociones): ejecución del contrato que aceptas al registrarte.
        </li>
        <li>
          <strong>Vender y gestionar entradas</strong>, enviártelas por correo con su QR, permitir el
          acceso en la puerta y gestionar reembolsos: ejecución del contrato.
        </li>
        <li>
          <strong>Cumplir obligaciones contables y fiscales</strong>: obligación legal.
        </li>
        <li>
          <strong>Seguridad</strong>, prevención de fraude, moderación de contenido y control de la
          edad mínima: interés legítimo en mantener una plataforma segura.
        </li>
        <li>
          <strong>Ubicación, notificaciones, cámara y fotos</strong>: tu consentimiento, que das con
          los permisos del móvil y puedes retirar en cualquier momento desde los ajustes del
          dispositivo.
        </li>
        <li>
          <strong>Responder al formulario de contacto para locales</strong> y, si lo deseas,
          concertar una reunión contigo: tu consentimiento, que das al marcar la casilla antes de
          enviarlo. Puedes retirarlo en cualquier momento escribiendo a {mail}, sin que ello afecte a
          lo tratado antes de retirarlo.
        </li>
      </ul>
    ),
  },
  {
    id: "moderacion",
    title: "Moderación automática de fotos",
    content: (
      <>
        <p>
          Las fotos que se suben a un evento las analiza automáticamente un sistema de inteligencia
          artificial (proveedor: Anthropic) para comprobar que cumplen las normas y, en las misiones,
          que corresponden a lo que pide el club.
        </p>
        <p>
          El sistema puede aprobar o rechazar una foto sin intervención humana; los casos dudosos los
          revisa el club. Solo se le envían la imagen reducida y las instrucciones de la misión, sin
          tu nombre, teléfono ni identificador.
        </p>
        <p>
          Si no estás de acuerdo con una decisión, escríbenos a {mail} y la revisará una persona.
        </p>
      </>
    ),
  },
  {
    id: "destinatarios",
    title: "Quién puede ver tus datos",
    content: (
      <>
        <h3>Otros usuarios</h3>
        <p>
          Ven tu nombre, tu usuario y tu foto. Si tu perfil es público, también tus planes y tus
          fotos, según tus ajustes de privacidad. Si es privado, solo los ven tus seguidores
          aprobados.
        </p>
        <p>
          Las fotos aprobadas de un evento son públicas: pueden verlas otras personas, aunque no
          asistan al evento y aunque tu perfil sea privado.
        </p>

        <h3>Los clubs</h3>
        <p>
          Cuando compras una entrada o te apuntas a una lista de un club, el club recibe los datos
          necesarios para gestionar tu entrada y tu acceso (como el nombre del titular). También
          revisa las fotos de sus eventos. Los cobros se hacen en nombre del club a través de Stripe
          Connect.
        </p>

        <h3>Proveedores que trabajan para nosotros</h3>
        <p>
          Son encargados del tratamiento y solo reciben los datos necesarios para su función:
        </p>
        <ul>
          <li>
            <strong>Google Firebase</strong>: inicio de sesión por SMS, base de datos de perfiles (en
            la UE) y notificaciones push. UE y EE. UU.
          </li>
          <li>
            <strong>Apple</strong>: notificaciones en iPhone. EE. UU.
          </li>
          <li>
            <strong>MongoDB Atlas</strong>, sobre AWS: base de datos principal. París, UE.
          </li>
          <li>
            <strong>Hetzner</strong>: servidor y copias de seguridad. Alemania, UE.
          </li>
          <li>
            <strong>Stripe</strong>: pagos, reembolsos y cobros de los clubs. Irlanda y EE. UU.
          </li>
          <li>
            <strong>Twilio SendGrid</strong>: envío de correos y entradas, y de los mensajes del
            formulario de la web. EE. UU.
          </li>
          <li>
            <strong>Anthropic</strong>: moderación de fotos. EE. UU.
          </li>
          <li>
            <strong>Google Maps</strong>: mapa de la app. Global.
          </li>
          <li>
            <strong>Apple (iPhone) o Google (Android)</strong>: geocodificación del sistema, para
            saber tu ciudad a partir de la ubicación, solo si das permiso. Global.
          </li>
          <li>
            <strong>Google Fonts</strong>: la app descarga las tipografías y Google recibe tu
            dirección IP. Global.
          </li>
          <li>
            <strong>Vercel</strong>: alojamiento de la web y del portal. EE. UU. y global.
          </li>
          <li>
            <strong>Microsoft</strong>: correo de {CONTACT_EMAIL}. UE y EE. UU.
          </li>
        </ul>
        <p>No vendemos tus datos ni los cedemos con fines publicitarios.</p>
      </>
    ),
  },
  {
    id: "transferencias",
    title: "Transferencias fuera de la UE",
    content: (
      <p>
        Algunos proveedores tratan datos en Estados Unidos. Lo hacen al amparo del Marco de
        Privacidad de Datos UE-EE. UU. o de las cláusulas contractuales tipo aprobadas por la
        Comisión Europea.
      </p>
    ),
  },
  {
    id: "conservacion",
    title: "Cuánto tiempo los conservamos",
    content: (
      <ul>
        <li>
          <strong>Tu cuenta y tu contenido</strong>: mientras tengas la cuenta. Al eliminarla se
          borran de inmediato (consulta {deletion}).
        </li>
        <li>
          <strong>Pedidos</strong>: se seudonimizan al eliminar la cuenta y se conservan durante los
          plazos que exige la normativa contable y fiscal (hasta 6 años).
        </li>
        <li>
          <strong>Copias de seguridad</strong>: se renuevan automáticamente; los datos eliminados
          desaparecen de ellas en un máximo de 30 días.
        </li>
        <li>
          <strong>Registros técnicos del servidor</strong>: un máximo de 30 días.
        </li>
        <li>
          <strong>Formulario de contacto para locales</strong>: el tiempo necesario para atender tu
          solicitud. Si después no se inicia ninguna relación con tu local, suprimimos los datos como
          máximo a los 12 meses del envío.
        </li>
      </ul>
    ),
  },
  {
    id: "edad",
    title: "Edad mínima",
    content: (
      <>
        <p>
          Para usar {siteConfig.name} debes tener 16 años o más: al registrarte tienes que indicar tu
          fecha de nacimiento. Si sabemos que una cuenta pertenece a un menor de 16 años, la
          eliminaremos.
        </p>
        <p>
          Cada evento tiene además su propia edad mínima (16, 18 o 21 años), que el club comprueba en
          la puerta.
        </p>
      </>
    ),
  },
  {
    id: "derechos",
    title: "Tus derechos",
    content: (
      <>
        <p>
          Puedes acceder a tus datos, rectificarlos, eliminarlos, oponerte a su tratamiento,
          limitarlo, pedir su portabilidad y retirar tu consentimiento, escribiendo a {mail}.
        </p>
        <p>
          Puedes eliminar tu cuenta desde la app (Perfil → Ajustes → Eliminar cuenta) o como se
          explica en {deletion}.
        </p>
        <p>
          Si crees que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española
          de Protección de Datos (
          <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
            www.aepd.es
          </a>
          ).
        </p>
      </>
    ),
  },
  {
    id: "seguridad",
    title: "Seguridad",
    content: (
      <p>
        Toda la comunicación entre la app y nuestros servidores va cifrada (HTTPS). El acceso a los
        datos está limitado a lo necesario para prestar el servicio.
      </p>
    ),
  },
  {
    id: "cambios",
    title: "Cambios",
    content: (
      <p>
        Si cambiamos esta política, actualizaremos la fecha y, si el cambio es importante, te
        avisaremos en la app.
      </p>
    ),
  },
];

export default function PrivacidadPage() {
  return (
    <LegalLayout
      title={`Política de privacidad de ${siteConfig.name}`}
      lastUpdated="diciembre de 2026"
      sections={sections}
    />
  );
}
