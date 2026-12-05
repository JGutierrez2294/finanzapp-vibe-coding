# FinanzApp — Control de Finanzas Personales (Next.js 16 + Vibe Coding)

Aplicación web responsiva desarrollada con **Next.js 16 (App Router)**, **TypeScript** y **Tailwind CSS** mediante el flujo de **Vibe Coding**, enfocada en el control de ingresos, gastos por categoría, presupuesto mensual y exportación de movimientos a CSV.

- **Aplicación en producción (Vercel):** https://finanzapp-vibe-coding.vercel.app
- **Documentación del proceso de Vibe Coding:** ver [VIBE_CODING.md](./VIBE_CODING.md)

## Funcionalidades
- Registro de ingresos y gastos con fecha y categoría.
- 4 KPIs en vivo: balance neto, ingresos, gastos y tasa de ahorro.
- Barra de presupuesto mensual editable con alertas visuales (verde, ámbar ≥ 80 %, rojo ≥ 100 %).
- Distribución visual de gastos por categoría.
- Búsqueda, filtros por tipo y exportación a CSV.
- Persistencia automática en el navegador (`localStorage`).

## Variables de entorno (`.env.example`)

```env
NEXT_PUBLIC_APP_NAME="FinanzApp"
NEXT_PUBLIC_APP_CURRENCY="USD"
NEXT_PUBLIC_DEFAULT_MONTHLY_BUDGET="1200"