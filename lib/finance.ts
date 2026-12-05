import type { Transaction } from '@/types/finance';

export const EXPENSE_CATEGORIES = [
  'Alimentación',
  'Transporte',
  'Vivienda',
  'Salud',
  'Educación',
  'Entretenimiento',
  'Otros',
];

export const INCOME_CATEGORIES = ['Salario', 'Freelance', 'Inversiones', 'Otros'];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    description: 'Salario mensual',
    amount: 1600,
    type: 'income',
    category: 'Salario',
    date: '2026-12-01',
  },
  {
    id: 'tx-2',
    description: 'Proyecto freelance web',
    amount: 350,
    type: 'income',
    category: 'Freelance',
    date: '2026-12-02',
  },
  {
    id: 'tx-3',
    description: 'Alquiler y servicios',
    amount: 450,
    type: 'expense',
    category: 'Vivienda',
    date: '2026-12-02',
  },
  {
    id: 'tx-4',
    description: 'Supermercado semanal',
    amount: 145,
    type: 'expense',
    category: 'Alimentación',
    date: '2026-12-03',
  },
  {
    id: 'tx-5',
    description: 'Combustible y transporte',
    amount: 65,
    type: 'expense',
    category: 'Transporte',
    date: '2026-12-04',
  },
];

export function formatMoney(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('es-SV', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function exportTransactionsToCsv(transactions: Transaction[]): void {
  const headers = ['Fecha', 'Tipo', 'Categoría', 'Descripción', 'Monto'];
  const rows = transactions.map((tx) => [
    tx.date,
    tx.type === 'income' ? 'Ingreso' : 'Gasto',
    tx.category,
    `"${tx.description.replace(/"/g, '""')}"`,
    tx.amount.toFixed(2),
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'finanzapp-movimientos.csv';
  link.click();
  URL.revokeObjectURL(url);
}