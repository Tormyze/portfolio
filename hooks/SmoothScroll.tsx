"use client";

import { ReactLenis } from "lenis/react";
import type { PropsWithChildren } from "react";

export function SmoothScroll({ children }: PropsWithChildren) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1, // Suavidade da inércia (0.08 = mais longo, 0.12 = mais responsivo)
        duration: 1.2, // Duração base da desaceleração
        smoothWheel: true,
        anchors: true, // Faz os links do Header (#projetos, #sobre, #contato) rolarem suavemente!
      }}
    >
      {children}
    </ReactLenis>
  );
}