const initialTransactions = [
  {
    id: "1",
    title: "Заработная плата",
    type: "income",
    category: "Зарплата",
    amount: 85000,
    date: "2026-12-01",
    status: "completed",
    note: "Основная заработная плата",
  },
  {
    id: "2",
    title: "Продукты",
    type: "expense",
    category: "Продукты",
    amount: 4250,
    date: "2026-12-03",
    status: "completed",
    note: "Покупки в супермаркете",
  },
  {
    id: "3",
    title: "Аренда квартиры",
    type: "expense",
    category: "Жильё",
    amount: 25000,
    date: "2026-12-05",
    status: "completed",
    note: "Ежемесячная оплата аренды",
  },
  {
    id: "4",
    title: "Фриланс",
    type: "income",
    category: "Подработка",
    amount: 15000,
    date: "2026-12-07",
    status: "completed",
    note: "Оплата за проект",
  },
  {
    id: "5",
    title: "Кофейня",
    type: "expense",
    category: "Кафе",
    amount: 850,
    date: "2026-12-09",
    status: "completed",
    note: "Кофе и завтрак",
  },
  {
    id: "6",
    title: "Подписки",
    type: "expense",
    category: "Развлечения",
    amount: 1290,
    date: "2026-12-12",
    status: "completed",
    note: "Ежемесячные подписки",
  },
  {
    id: "7",
    title: "Покупка одежды",
    type: "expense",
    category: "Покупки",
    amount: 5600,
    date: "2026-12-15",
    status: "completed",
    note: "Зимняя одежда",
  },
  {
    id: "8",
    title: "Оплата интернета",
    type: "expense",
    category: "Жильё",
    amount: 750,
    date: "2026-12-20",
    status: "planned",
    note: "Следующий платёж",
  },
];

const delay = (ms, signal) =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Запрос отменён", "AbortError"));
      return;
    }

    const timer = setTimeout(resolve, ms);

    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Запрос отменён", "AbortError"));
      },
      { once: true },
    );
  });

export async function fetchTransactions(signal) {
  await delay(500, signal);

  return initialTransactions;
}

export async function searchTransactions(transactions, query, signal) {
  await delay(300, signal);

  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return transactions;
  }

  return transactions.filter(
    (transaction) =>
      transaction.title.toLowerCase().includes(normalizedQuery) ||
      transaction.note.toLowerCase().includes(normalizedQuery),
  );
}

export async function fetchTransactionById(id, transactions, signal) {
  await delay(300, signal);

  return transactions.find((transaction) => transaction.id === id) || null;
}
