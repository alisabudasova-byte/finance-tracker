import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";
import { fetchTransactionById } from "../api/client";
import { formatCurrency, formatDate } from "../utils/formatters";
import CategoryIcon from "../components/TransactionItem/CategoryIcon";
import StatusView from "../components/StatusView/StatusView";
import styles from "./TransactionPage.module.css";

function TransactionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { transactions, deleteTransaction } = useFinance();

  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTransaction = async (signal) => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchTransactionById(id, transactions, signal);

      if (!signal.aborted) {
        setTransaction(data);
      }
    } catch (err) {
      if (err.name !== "AbortError" && !signal.aborted) {
        setError("Не удалось загрузить информацию об операции.");
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    loadTransaction(controller.signal);

    return () => controller.abort();
  }, [id, transactions]);

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Вы действительно хотите удалить эту операцию?",
    );

    if (!confirmed) return;

    deleteTransaction(id);
    navigate("/");
  };

  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate("/");
    }
  };

  if (loading) {
    return (
      <StatusView
        type="loading"
        title="Загружаем операцию..."
        description="Получаем информацию о финансовой записи."
      />
    );
  }

  if (error) {
    return (
      <StatusView
        type="error"
        title="Не удалось загрузить операцию"
        description={error}
        onRetry={() => {
          const controller = new AbortController();
          loadTransaction(controller.signal);
        }}
      />
    );
  }

  if (!transaction) {
    return (
      <StatusView
        type="empty"
        title="Операция не найдена"
        description="Возможно, она была удалена или ссылка устарела."
        action={
          <button
            type="button"
            className={styles.backButton}
            onClick={() => navigate("/")}
          >
            Вернуться на главную
          </button>
        }
      />
    );
  }

  const isIncome = transaction.type === "income";
  const isPlanned = transaction.status === "planned";

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>ФИНАНСОВАЯ ИСТОРИЯ</span>
          <h1>Детали операции</h1>
          <p>Подробная информация о выбранной записи.</p>
        </div>

        <button
          type="button"
          className={styles.backButton}
          onClick={handleBack}
        >
          ← Назад
        </button>
      </div>

      <article className={styles.card}>
        <div className={styles.cardTop}>
          <div
            className={`${styles.categoryIcon} ${
              isIncome ? styles.incomeIcon : styles.expenseIcon
            }`}
          >
            <CategoryIcon category={transaction.category} />
          </div>

          <span
            className={`${styles.status} ${
              isPlanned ? styles.planned : styles.completed
            }`}
          >
            <span className={styles.statusDot} />
            {isPlanned ? "Запланирована" : "Выполнена"}
          </span>
        </div>

        <div className={styles.mainInfo}>
          <span className={styles.category}>{transaction.category}</span>

          <h2>{transaction.title}</h2>

          <div
            className={`${styles.amount} ${
              isIncome ? styles.positive : styles.negative
            }`}
          >
            {isIncome ? "+" : "−"}
            {formatCurrency(transaction.amount)}
          </div>

          <span className={styles.type}>
            {isIncome ? "Поступление средств" : "Списание средств"}
          </span>
        </div>

        <div className={styles.divider} />

        <div className={styles.details}>
          <div className={styles.detailRow}>
            <span>Дата операции</span>
            <strong>{formatDate(transaction.date)}</strong>
          </div>

          <div className={styles.detailRow}>
            <span>Категория</span>
            <strong>{transaction.category}</strong>
          </div>

          <div className={styles.detailRow}>
            <span>Тип операции</span>
            <strong>{isIncome ? "Доход" : "Расход"}</strong>
          </div>

          <div className={styles.detailRow}>
            <span>Статус</span>
            <strong>{isPlanned ? "Запланирована" : "Выполнена"}</strong>
          </div>
        </div>

        {transaction.note && (
          <>
            <div className={styles.divider} />

            <div className={styles.note}>
              <span>Комментарий</span>
              <p>{transaction.note}</p>
            </div>
          </>
        )}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.deleteButton}
            onClick={handleDelete}
          >
            Удалить операцию
          </button>

          <button
            type="button"
            className={styles.editButton}
            onClick={() =>
              navigate("/add", {
                state: {
                  transactionId: transaction.id,
                  from: `/transaction/${transaction.id}`,
                },
              })
            }
          >
            Редактировать операцию
          </button>
        </div>
      </article>
    </section>
  );
}

export default TransactionPage;
