import { Container } from "@/components/Container";
import { GradientButton } from "@/components/GradientButton";

// El backend devuelve 404 si el slug no existe o el promotor ya no está activo.
export default function PromoterNotFound() {
  return (
    <Container size="narrow" className="flex flex-col items-center py-24 text-center sm:py-32">
      <h1 className="text-balance text-4xl font-extrabold tracking-tight text-white">
        Este enlace de promotor no existe o ya no está activo.
      </h1>
      <p className="mt-5 max-w-sm text-nv-muted">
        Pide a quien te lo pasó que te mande el enlace bueno.
      </p>
      <GradientButton href="/" className="mt-10">
        Ir a la home
      </GradientButton>
    </Container>
  );
}
