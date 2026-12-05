# Proceso de Vibe Coding — FinanzApp (Next.js 16)

Este documento registra el flujo de desarrollo asistido por IA (**Vibe Coding**) seguido para diseñar, iterar, depurar y desplegar **FinanzApp** en producción.

## 1. Prompts principales utilizados

### Prompt 1 — Arquitectura inicial y diseño del MVP
> "Diseña la estructura de una aplicación en Next.js 16 (App Router) con TypeScript y Tailwind CSS para gestionar finanzas personales. Necesito registrar ingresos y gastos con categoría y fecha, ver 4 KPIs (balance, ingresos, gastos y porcentaje de ahorro) y un código limpio separado en types/, lib/ y components/."

### Prompt 2 — Presupuesto mensual, gráfica por categoría y exportación CSV
> "Agrega al dashboard una barra de progreso de presupuesto mensual editable con alertas visuales al 80% y 100%, un gráfico de barras en CSS con el desglose de gastos por categoría, filtros de búsqueda y un botón para exportar los movimientos a CSV."

### Prompt 3 — Persistencia local y variables de entorno
> "Haz que los movimientos y el límite de presupuesto persistan en localStorage sin causar errores de hidratación en Next.js, y lee el nombre de la app, la moneda y el presupuesto inicial desde variables de entorno documentadas en .env.example."

### Prompt 4 — Validación de build de producción y despliegue en Vercel
> "Revisa el proyecto para garantizar que `npm run build` compile sin errores de TypeScript ni incompatibilidades con Next.js 16.5, y prepara los pasos para desplegarlo en Vercel con las variables de entorno configuradas."

## 2. Iteraciones realizadas con la IA

| Iteración | Objetivo | Resultado de la IA | Ajuste / Validación humana |
| :--- | :--- | :--- | :--- |
| **Iteración 1** | Base del proyecto y modelos | Generó `types/finance.ts`, `lib/finance.ts` y el layout oscuro con Tailwind CSS v4. | Se verificó el formato de moneda en dólares (`es-SV` / `USD`) y se agregaron 5 movimientos iniciales realistas. |
| **Iteración 2** | Dashboard interactivo | Implementó formulario de ingresos/gastos, KPIs, filtros y eliminación de registros. | Se añadió validación en el formulario para bloquear descripciones vacías o montos menores o iguales a 0. |
| **Iteración 3** | Presupuesto y exportación | Añadió barra de progreso dinámica (verde/ámbar/rojo), distribución por categoría y exportación CSV. | Se probó que el CSV escape correctamente las comillas en descripciones. |
| **Iteración 4** | Producción y despliegue | Configuró `.env.example`, `next.config.ts` y checklist de despliegue en Vercel. | Se ejecutó `npm run build` local antes de subir a GitHub para asegurar cero errores en Vercel. |

## 3. Decisiones técnicas tomadas

- **Next.js 16 (App Router) + TypeScript:** Permite leer variables de entorno de forma segura en `app/page.tsx` (Server Component) y pasarlas tipadas al componente interactivo `FinanceDashboard`.
- **Separación de responsabilidades:** Los tipos (`types/finance.ts`), formateadores/CSV (`lib/finance.ts`) y la interfaz (`components/FinanceDashboard.tsx`) viven separados para facilitar mantenimiento.
- **Gráficos nativos con Tailwind CSS:** En lugar de cargar librerías pesadas de gráficos, se usaron barras proporcionales en Tailwind para mantener el bundle ligero y un excelente tiempo de carga.
- **Persistencia en `localStorage`:** Permite que cualquier usuario que abra la URL en Vercel pruebe la aplicación al instante sin necesidad de crear cuenta ni configurar credenciales privadas.

## 4. Desafíos encontrados y cómo se resolvieron con apoyo de IA

1. **Hidratación en Next.js con `localStorage`:**
   - *Problema:* Leer `localStorage` directamente durante el render inicial provocaba desajustes entre el HTML del servidor y el cliente.
   - *Solución:* Con apoyo de la IA se introdujo un estado `hydrated` controlado mediante `useEffect`, cargando y guardando los datos solo en el cliente tras montar el componente.
2. **`.env.example` oculto por el `.gitignore` de Next.js:**
   - *Problema:* La regla `.env*` incluida por defecto ignoraba también `.env.example`.
   - *Solución:* Se añadió la excepción `!.env.example` al final de `.gitignore` para versionar únicamente la plantilla sin exponer `.env.local`.
3. **Compatibilidad con Next.js 16.5 (`cacheComponents`) y Tailwind v4:**
   - *Problema:* Al compilar con Turbopack podían faltar `@tailwindcss/postcss` o surgir avisos de `cacheComponents`.
   - *Solución:* Se configuró explícitamente `postcss.config.mjs`, `@import "tailwindcss";` y `cacheComponents: false` en `next.config.ts`.