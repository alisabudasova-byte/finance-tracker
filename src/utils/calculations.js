export function calculateFinance(transactions) {
  const completed = transactions.filter(
    (transaction) => transaction.status === "completed",
  );

  const income = completed
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const expenses = completed
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  return {
    income,
    expenses,
    balance: income - expenses,
    count: transactions.length,
  };
}

export function calculateCategorySummary(transactions, type) {
  const filtered = transactions.filter(
    (transaction) =>
      transaction.type === type && transaction.status === "completed",
  );

  const total = filtered.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );

  const categories = {};

  filtered.forEach((transaction) => {
    categories[transaction.category] =
      (categories[transaction.category] || 0) + transaction.amount;
  });

  return Object.entries(categories)
    .map(([category, amount]) => ({
      category,
      total: amount,
      percent: total > 0 ? (amount / total) * 100 : 0,
      count: filtered.filter((transaction) => transaction.category === category)
        .length,
    }))
    .sort((a, b) => b.total - a.total);
}
