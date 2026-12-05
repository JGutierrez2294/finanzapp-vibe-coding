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

## Instalación y ejecución local
## Clonar el repositorio:

git clone [https://github.com/JGutierrez2294/finanzapp-vibe-coding.git](https://github.com/JGutierrez2294/finanzapp-vibe-coding.git)
cd finanzapp-vibe-coding

## Instalar dependencias:

npm install

## Copiar las variables de entorno:

cp .env.example .env.local

## Ejecutar en desarrollo:

npm run dev

## Abrir http://localhost:3000.

---

### Paso 6: Probar, hacer Commits descriptivos y desplegar en Vercel

<Sequence>
<Step title="Prueba en local y valida el build de producción">
En la terminal de VS Code ejecuta `npm run dev` y prueba en `http://localhost:3000` (agregar un ingreso/gasto, cambiar el presupuesto, filtrar y exportar CSV). Luego presiona `Ctrl + C` y valida que compile limpio para Vercel con `npm run build`.
</Step>
<Step title="Crea el repositorio público y sube commits descriptivos">
Crea un repositorio **Public** vacío llamado **`finanzapp-vibe-coding`** en `[github.com/new](https://github.com/new)` (sin marcar README ni `.gitignore`) y ejecuta:
- `git init && git branch -M main`
- `git add .gitignore .env.example next.config.ts postcss.config.mjs package.json package-lock.json tsconfig.json eslint.config.mjs app/globals.css`
- `git commit -m "chore: inicializar proyecto Next.js 16 con Tailwind v4 y .env.example"`
- `git add types/ lib/`
- `git commit -m "feat: agregar modelos de finanzas, formateo de moneda y exportacion CSV"`
- `git add components/ app/layout.tsx app/page.tsx`
- `git commit -m "feat: implementar dashboard interactivo de presupuesto, KPIs y filtros"`
- `git add VIBE_CODING.md README.md .`
- `git commit -m "docs: documentar proceso de Vibe Coding e instrucciones en README"`
- `git remote add origin [https://github.com/JGutierrez2294/finanzapp-vibe-coding.git](https://github.com/JGutierrez2294/finanzapp-vibe-coding.git)`
- `git push -u origin main`
</Step>
<Step title="Despliega en producción en Vercel (2 minutos)">
Entra a `vercel.com` — **Add New...** — **Project** — importa **`finanzapp-vibe-coding`**. Antes de hacer clic en **Deploy**, abre **Environment Variables** y agrega las 3 variables de `.env.example`:
- `NEXT_PUBLIC_APP_NAME` = `FinanzApp`
- `NEXT_PUBLIC_APP_CURRENCY` = `USD`
- `NEXT_PUBLIC_DEFAULT_MONTHLY_BUDGET` = `1200`
Haz clic en **Deploy**. Cuando termine, copia tu URL real de producción, actualiza el enlace en `README.md` y haz `git add README.md && git commit -m "docs: agregar URL de produccion en Vercel" && git push`.
</Step>
</Sequence>