"use client";

import { useEffect, useState } from "react";
import { GhostButton } from "@/components/GhostButton";

// Copia el código del promotor. Si el portapapeles no está disponible (navegador
// dentro de una app antigua), el código sigue siendo seleccionable a mano.
export function CopyCodeButton({ code }: { code: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const id = window.setTimeout(() => setState("idle"), 2200);
    return () => window.clearTimeout(id);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <>
      <GhostButton onClick={copy} className="w-full sm:w-auto">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
          {state === "copied" ? (
            <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <>
              <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
              <path d="M15.5 8.5V6.5A2 2 0 0013.5 4.5h-7a2 2 0 00-2 2v7a2 2 0 002 2h2" stroke="currentColor" strokeWidth="1.8" />
            </>
          )}
        </svg>
        {state === "copied" ? "Copiado" : "Copiar código"}
      </GhostButton>
      <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-nv-muted">
        {state === "failed" ? "No se ha podido copiar. Mantén pulsado el código para copiarlo." : ""}
      </p>
    </>
  );
}
