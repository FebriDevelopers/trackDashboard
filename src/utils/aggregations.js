export function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value);
}

export function getSummary(transactions) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  return {
    income,
    expense,
    balance: income - expense,
    count: transactions.length,
  };
}

export function getMonthlyData(transactions) {
  const map = new Map();
  transactions.forEach((t) => {
    const key = t.date.slice(0, 7);
    const current = map.get(key) || { income: 0, expense: 0 };
    current[t.type] += t.amount;
    map.set(key, current);
  });
  const sorted = Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  return {
    labels: sorted.map(([key]) => key),
    income: sorted.map(([, v]) => v.income),
    expense: sorted.map(([, v]) => v.expense),
  };
}

export function getCategoryData(transactions, limit = 8) {
  const map = new Map();
  transactions.forEach((t) => {
    const key = t.description || 'Lainnya';
    const current = map.get(key) || { income: 0, expense: 0 };
    current[t.type] += t.amount;
    map.set(key, current);
  });

  const sorted = Array.from(map.entries()).sort((a, b) => b[1].expense - a[1].expense);

  if (sorted.length <= limit) {
    return {
      labels: sorted.map(([key]) => key),
      income: sorted.map(([, v]) => v.income),
      expense: sorted.map(([, v]) => v.expense),
    };
  }

  const top = sorted.slice(0, limit);
  const rest = sorted.slice(limit);
  const restTotal = rest.reduce((sum, [, v]) => sum + v.expense + v.income, 0);

  return {
    labels: [...top.map(([key]) => key), 'Lainnya'],
    income: [...top.map(([, v]) => v.income), 0],
    expense: [...top.map(([, v]) => v.expense), restTotal],
  };
}

export function getWeeklyData(transactions) {
  const map = new Map();
  transactions.forEach((t) => {
    const date = new Date(t.date);
    const year = date.getFullYear();
    const week = getWeekNumber(date);
    const key = `${year}-W${String(week).padStart(2, '0')}`;
    const current = map.get(key) || { income: 0, expense: 0 };
    current[t.type] += t.amount;
    map.set(key, current);
  });
  const sorted = Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  return {
    labels: sorted.map(([key]) => key),
    income: sorted.map(([, v]) => v.income),
    expense: sorted.map(([, v]) => v.expense),
  };
}

export function getDailyData(transactions) {
  const map = new Map();
  transactions.forEach((t) => {
    const key = t.date;
    const current = map.get(key) || { income: 0, expense: 0 };
    current[t.type] += t.amount;
    map.set(key, current);
  });
  const sorted = Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  return {
    labels: sorted.map(([key]) => key),
    income: sorted.map(([, v]) => v.income),
    expense: sorted.map(([, v]) => v.expense),
  };
}

function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}
