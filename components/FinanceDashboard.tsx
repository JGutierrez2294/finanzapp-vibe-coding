'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Transaction, TransactionType } from '@/types/finance';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  INITIAL_TRANSACTIONS,
  exportTransactionsToCsv,
  formatMoney,
} from '@/lib/finance';

const STORAGE_KEY = 'finanzapp_transactions_v1';
const BUDGET_KEY = 'finanzapp_budget_v1';

interface Props {
  appName: string;
  currency: string;
  defaultBudget: number;
}

export function FinanceDashboard({ appName, currency, defaultBudget }: Props) {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [monthlyBudget, setMonthlyBudget] = useState<number>(defaultBudget);
  const [hydrated, setHydrated] = useState(false);

  // Estado del formulario
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState('2026-12-05');
  const [formError, setFormError] = useState('');

  // Filtros
  const [filterType, setFilterType] = useState<'all' | TransactionType>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    try {
      const savedTx = localStorage.getItem(STORAGE_KEY);
      if (savedTx) setTransactions(JSON.parse(savedTx));

      const savedBudget = localStorage.getItem(BUDGET_KEY);
      if (savedBudget) setMonthlyBudget(Number(savedBudget));
    } catch {
      // Ignorar errores de almacenamiento
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    localStorage.setItem(BUDGET_KEY, String(monthlyBudget));
  }, [transactions, monthlyBudget, hydrated]);

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleTypeChange = (nextType: TransactionType) => {
    setType(nextType);
    setCategory(nextType === 'expense' ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);

    if (!description.trim()) {
      setFormError('Escribe una descripción para el movimiento.');
      return;
    }
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setFormError('Ingresa un monto mayor a 0.');
      return;
    }

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      description: description.trim(),
      amount: numericAmount,
      type,
      category,
      date,
    };

    setTransactions((prev) => [newTx, ...prev]);
    setDescription('');
    setAmount('');
    setFormError('');
  };

  const handleDelete = (id: string) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expense;
    const savingsRate = income > 0 ? Math.max(0, ((income - expense) / income) * 100) : 0;
    const budgetPercent = monthlyBudget > 0 ? Math.min(100, (expense / monthlyBudget) * 100) : 0;

    return { income, expense, balance, savingsRate, budgetPercent };
  }, [transactions, monthlyBudget]);

  const expensesByCategory = useMemo(() => {
    const map = new Map<string, number>();
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => map.set(t.category, (map.get(t.category) ?? 0) + t.amount));

    return Array.from(map.entries())
      .map(([cat, total]) => ({ category: cat, total }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesType = filterType === 'all' || tx.type === filterType;
      const matchesQuery =
        !search.trim() ||
        tx.description.toLowerCase().includes(search.toLowerCase()) ||
        tx.category.toLowerCase().includes(search.toLowerCase());
      return matchesType && matchesQuery;
    });
  }, [transactions, filterType, search]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            Vibe Coding · Next.js 16 + TypeScript
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-white">{appName}</h1>
          <p className="text-sm text-slate-400">
            Control de ingresos, gastos por categoría y presupuesto mensual en tiempo real.
          </p>
        </div>

        <button
          type="button"
          onClick={() => exportTransactionsToCsv(transactions)}
          className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-400 hover:text-white"
        >
          Exportar CSV
        </button>
      </header>

      {/* KPIs */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
          <p className="text-xs font-medium text-slate-400">Balance neto</p>
          <p className={`mt-2 text-2xl font-extrabold ${totals.balance >= 0 ? 'text-white' : 'text-rose-400'}`}>
            {formatMoney(totals.balance, currency)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
          <p className="text-xs font-medium text-slate-400">Ingresos totales</p>
          <p className="mt-2 text-2xl font-extrabold text-emerald-400">
            {formatMoney(totals.income, currency)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
          <p className="text-xs font-medium text-slate-400">Gastos totales</p>
          <p className="mt-2 text-2xl font-extrabold text-rose-400">
            {formatMoney(totals.expense, currency)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
          <p className="text-xs font-medium text-slate-400">Tasa de ahorro</p>
          <p className="mt-2 text-2xl font-extrabold text-sky-400">
            {totals.savingsRate.toFixed(1)}%
          </p>
        </div>
      </section>

      {/* Barra de presupuesto mensual */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-white">Presupuesto mensual de gastos</h2>
            <p className="text-xs text-slate-400">
              Has utilizado {formatMoney(totals.expense, currency)} de {formatMoney(monthlyBudget, currency)} ({totals.budgetPercent.toFixed(0)}%)
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <label htmlFor="budget" className="text-slate-400">Límite ({currency}):</label>
            <input
              id="budget"
              type="number"
              min={50}
              step={50}
              value={monthlyBudget}
              onChange={(e) => setMonthlyBudget(Math.max(1, Number(e.target.value)))}
              className="w-28 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-right text-white"
            />
          </div>
        </div>
        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className={`h-full transition-all ${
              totals.budgetPercent >= 100
                ? 'bg-rose-500'
                : totals.budgetPercent >= 80
                  ? 'bg-amber-400'
                  : 'bg-emerald-500'
            }`}
            style={{ width: `${totals.budgetPercent}%` }}
          />
        </div>
      </section>

      {/* Formulario + Gastos por categoría */}
      <section className="grid gap-6 lg:grid-cols-5">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 lg:col-span-2"
        >
          <h2 className="text-lg font-bold text-white">Registrar movimiento</h2>

          {formError && (
            <p className="rounded-xl border border-rose-800 bg-rose-950/40 p-3 text-xs text-rose-300">
              {formError}
            </p>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={`rounded-xl py-2 text-sm font-semibold transition ${
                type === 'expense'
                  ? 'bg-rose-500 text-slate-950'
                  : 'border border-slate-700 text-slate-300'
              }`}
            >
              Gasto
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={`rounded-xl py-2 text-sm font-semibold transition ${
                type === 'income'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-700 text-slate-300'
              }`}
            >
              Ingreso
            </button>
          </div>

          <div>
            <label htmlFor="desc" className="block text-xs font-medium text-slate-400">
              Descripción
            </label>
            <input
              id="desc"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ej. Pago de internet, almuerzo..."
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="amount" className="block text-xs font-medium text-slate-400">
                Monto ({currency})
              </label>
              <input
                id="amount"
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label htmlFor="date" className="block text-xs font-medium text-slate-400">
                Fecha
              </label>
              <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label htmlFor="category" className="block text-xs font-medium text-slate-400">
              Categoría
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-sky-500 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-sky-400"
          >
            Guardar movimiento
          </button>
        </form>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 lg:col-span-3">
          <h2 className="text-lg font-bold text-white">Distribución de gastos por categoría</h2>
          {expensesByCategory.length === 0 ? (
            <p className="mt-6 text-sm text-slate-400">Aún no hay gastos registrados.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {expensesByCategory.map((item) => {
                const pct = totals.expense > 0 ? (item.total / totals.expense) * 100 : 0;
                return (
                  <div key={item.category}>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-slate-200">{item.category}</span>
                      <span className="text-slate-400">
                        {formatMoney(item.total, currency)} ({pct.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-sky-400" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Historial y filtros */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-white">Historial de movimientos</h2>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar descripción o categoría..."
              className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-white"
            />
            {(['all', 'income', 'expense'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterType(tab)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  filterType === tab
                    ? 'bg-sky-500 text-slate-950'
                    : 'border border-slate-700 text-slate-300'
                }`}
              >
                {tab === 'all' ? 'Todos' : tab === 'income' ? 'Ingresos' : 'Gastos'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 divide-y divide-slate-800">
          {filteredTransactions.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-400">
              No se encontraron movimientos con ese filtro.
            </p>
          ) : (
            filteredTransactions.map((tx) => (
              <div key={tx.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                <div>
                  <p className="font-semibold text-white">{tx.description}</p>
                  <p className="text-xs text-slate-400">
                    {tx.category} · {tx.date}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={`font-bold ${
                      tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}
                    {formatMoney(tx.amount, currency)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(tx.id)}
                    className="text-xs text-slate-400 hover:text-rose-400"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
