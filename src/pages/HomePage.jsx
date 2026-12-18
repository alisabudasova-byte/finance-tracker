import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";
import { calculateFinance } from "../utils/calculations";
import { searchTransactions } from "../api/client";
import useDebounce from "../hooks/useDebounce";
import { formatCurrency } from "../utils/formatters";
import StatCard from "../components/StatCard/StatCard";
import TransactionItem from "../components/TransactionItem/TransactionItem";
import FilterBar from "../components/FilterBar/FilterBar";
import styles from "./HomePage.module.css";

function HomePage() {
  const { transactions, loading, error } = useFinance();

  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    category: "all",
    status: "all",
    minAmount: "",
    maxAmount: "",
  });

  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(false);

  const debouncedSearch = useDebounce(filters.search, 300);

  const finance = useMemo(() => calculateFinance(transactions), [transactions]);

  useEffect(() => {
    const controller = new AbortController();

    async function performSearch() {
      try {
        setSearchLoading(true);
        setSearchError(false);

        const result = await searchTransactions(
          transactions,
          debouncedSearch,
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setSearchResults(result);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setSearchError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearchLoading(false);
        }
      }
    }

    performSearch();

    return () => controller.abort();
  }, [transactions, debouncedSearch]);

  // Лабораторная работа №10: фильтрация операций
  const filteredTransactions = useMemo(() => {
    return searchResults.filter((transaction) => {
      const matchesType =
        filters.type === "all" || transaction.type === filters.type;

      const matchesCategory =
        filters.category === "all" || transaction.category === filters.category;

      const matchesStatus =
        filters.status === "all" || transaction.status === filters.status;

      const amount = Number(transaction.amount);

      const minAmount =
        filters.minAmount === "" ? null : Number(filters.minAmount);

      const maxAmount =
        filters.maxAmount === "" ? null : Number(filters.maxAmount);

      const matchesMinAmount = minAmount === null || amount >= minAmount;

      const matchesMaxAmount = maxAmount === null || amount <= maxAmount;

      return (
        matchesType &&
        matchesCategory &&
        matchesStatus &&
        matchesMinAmount &&
        matchesMaxAmount
      );
    });
  }, [
    searchResults,
    filters.type,
    filters.category,
    filters.status,
    filters.minAmount,
    filters.maxAmount,
  ]);

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      type: "all",
      category: "all",
      status: "all",
      minAmount: "",
      maxAmount: "",
    });
  };

  if (loading) {
    return <div className={styles.message}>Загружаем финансовые данные...</div>;
  }

  if (error) {
    return (
      <div className={styles.message} role="alert">
        {error}
        <button onClick={() => window.location.reload()}>
          Повторить загрузку
        </button>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <section className={styles.welcome}>
        <div>
          <h2>Добро пожаловать!</h2>
          <p>Вот что происходит с твоими финансами.</p>
        </div>

        <Link to="/add" className={styles.addButton}>
          <span>+</span> Добавить операцию
        </Link>
      </section>

      <section className={styles.stats}>
        <StatCard
          title="Общий баланс"
          amount={finance.balance}
          icon="◈"
          type="balance"
          description="Доходы минус расходы"
        />

        <StatCard
          title="Общие доходы"
          amount={finance.income}
          icon="↗"
          type="income"
          description="Все проведённые поступления"
        />

        <StatCard
          title="Общие расходы"
          amount={finance.expenses}
          icon="↙"
          type="expense"
          description="Все проведённые списания"
        />

        <StatCard
          title="Операции"
          amount={finance.count}
          icon="▤"
          type="count"
          description="Всего записей в системе"
          currency={false}
        />
      </section>

      <section className={styles.transactionSection}>
        <div className={styles.sectionHeader}>
          <div>
            <h2>История операций</h2>
            <p>Контролируй все свои финансовые движения</p>
          </div>

          <span className={styles.count}>
            {filteredTransactions.length} операций
          </span>
        </div>

        <FilterBar
          filters={filters}
          onChange={handleFilterChange}
          onReset={resetFilters}
        />

        <div className={styles.transactionList}>
          {searchLoading ? (
            <div className={styles.empty}>Поиск операций...</div>
          ) : searchError ? (
            <div className={styles.empty} role="alert">
              Не удалось выполнить поиск. Попробуй ещё раз.
            </div>
          ) : filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction) => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))
          ) : (
            <div className={styles.empty}>
              <span>⌕</span>
              <h3>Операции не найдены</h3>
              <p>Попробуй изменить параметры поиска.</p>
            </div>
          )}
        </div>
      </section>

      <section className={styles.bottomInfo}>
        <div>
          <span>Текущий баланс</span>
          <strong>{formatCurrency(finance.balance)}</strong>
        </div>

        <Link to="/analytics">Посмотреть аналитику →</Link>
      </section>
    </div>
  );
}

export default HomePage;
