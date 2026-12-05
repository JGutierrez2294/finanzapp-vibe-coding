import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FinanzApp — Gestor de Finanzas Personales',
  description: 'Aplicación de control de presupuesto, ingresos y gastos desarrollada mediante Vibe Coding con Next.js 16.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}