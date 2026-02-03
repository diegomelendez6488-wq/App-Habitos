import "./globals.css";
import type { ReactNode } from "react";
import { ServiceWorker } from "@/components/ServiceWorker";

export const metadata = {
  title: "RITMO — Tu mejor versión. Cada día.",
  description: "Hábitos diarios con loops éticos, recompensas variables y diseño premium."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <div className="app-shell">{children}</div>
        <ServiceWorker />
      </body>
    </html>
  );
}
