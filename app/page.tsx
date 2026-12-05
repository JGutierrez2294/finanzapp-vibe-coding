import { FinanceDashboard } from '@/components/FinanceDashboard';

export default function HomePage() {
  const appName = process.env.NEXT_PUBLIC_APP_NAME ?? 'FinanzApp';
  const currency = process.env.NEXT_PUBLIC_APP_CURRENCY ?? 'USD';
  const defaultBudget = Number(process.env.NEXT_PUBLIC_DEFAULT_MONTHLY_BUDGET ?? 1200);

  return (
    <FinanceDashboard
      appName={appName}
      currency={currency}
      defaultBudget={Number.isNaN(defaultBudget) ? 1200 : defaultBudget}
    />
  );
}