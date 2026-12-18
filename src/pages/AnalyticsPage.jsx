import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";
import {
  calculateFinance,
  calculateCategorySummary,
} from "../utils/calculations";
import { formatCurrency } from "../utils/formatters";
import StatusView from "../components/StatusView/StatusView";
import styles from "./AnalyticsPage.module.css";

function AnalyticsPage() {
  const { transactions, loading, error } = useFinance();

  const finance = useMemo(() => calculateFinance(transactions), [transactions]);

  const incomeCategories = useMemo(
    () => calculateCategorySummary(transactions, "income"),
    [transactions],
  );

  const expenseCategories = useMemo(
    () => calculateCategorySummary(transactions, "expense"),
    [transactions],
  );

  const plannedTransactions = useMemo(
    () => transactions.filter((item) => item.status === "planned"),
    [transactions],
  );

  const plannedTotal = useMemo(
    () => plannedTransactions.reduce((sum, item) => sum + item.amount, 0),
    [plannedTransactions],
  );

  if (loading) {
    return (
      <StatusView
        type="loading"
        title="Формируем аналитику..."
        description="Подготавливаем статистику ваших финансов."
      />
    );
  }

  if (error) {
    return (
      <StatusView
        type="error"
        title="Не удалось загрузить аналитику"
        description={error}
      />
    );
  }

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>ФИНАНСОВАЯ СТАТИСТИКА</span>
          <h1>Аналитика</h1>
          <p>Изучайте структуру доходов и расходов.</p>
        </div>

        <Link to="/" className={styles.backButton}>
          ← На главную
        </Link>
      </div>

      <div className={styles.summaryGrid}>
        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Общий доход</span>
          <strong className={styles.income}>
            {formatCurrency(finance.income)}
          </strong>
          <span className={styles.summaryDescription}>
            Все проведённые поступления
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Общие расходы</span>
          <strong className={styles.expense}>
            {formatCurrency(finance.expenses)}
          </strong>
          <span className={styles.summaryDescription}>
            Все проведённые списания
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Текущий баланс</span>
          <strong className={styles.balance}>
            {formatCurrency(finance.balance)}
          </strong>
          <span className={styles.summaryDescription}>
            Разница между доходами и расходами
          </span>
        </article>

        <article className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Запланировано</span>
          <strong className={styles.planned}>
            {formatCurrency(plannedTotal)}
          </strong>
          <span className={styles.summaryDescription}>
            {plannedTransactions.length} операций ожидают выполнения
          </span>
        </article>
      </div>

      <div className={styles.analyticsGrid}>
        <CategorySection
          title="Структура расходов"
          description="Распределение расходов по категориям"
          categories={expenseCategories}
          type="expense"
        />

        <CategorySection
          title="Структура доходов"
          description="Распределение доходов по категориям"
          categories={incomeCategories}
          type="income"
        />
      </div>

      <div className={styles.bottomInfo}>
        <div>
          <span className={styles.bottomLabel}>Всего операций</span>
          <strong>{finance.count}</strong>
        </div>

        <div>
          <span className={styles.bottomLabel}>Проведено операций</span>
          <strong>
            {transactions.filter((item) => item.status === "completed").length}
          </strong>
        </div>

        <div>
          <span className={styles.bottomLabel}>Запланировано операций</span>
          <strong>{plannedTransactions.length}</strong>
        </div>
      </div>
    </section>
  );
}

function CategorySection({ title, description, categories, type }) {
  const isIncome = type === "income";

  return (
    <article className={styles.categoryCard}>
      <div className={styles.categoryHeader}>
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

        <span
          className={`${styles.categoryBadge} ${
            isIncome ? styles.incomeBadge : styles.expenseBadge
          }`}
        >
          {categories.length}
        </span>
      </div>

      {categories.length === 0 ? (
        <div className={styles.empty}>
          <span>Пока нет данных</span>
          <p>Добавьте операции, чтобы увидеть статистику.</p>
        </div>
      ) : (
        <div className={styles.categoryList}>
          {categories.map((category) => (
            <div className={styles.categoryItem} key={category.category}>
              <div className={styles.categoryInfo}>
                <span className={styles.categoryName}>{category.category}</span>

                <strong>{formatCurrency(category.total)}</strong>
              </div>

              <div className={styles.progressTrack}>
                <div
                  className={`${styles.progressBar} ${
                    isIncome ? styles.incomeBar : styles.expenseBar
                  }`}
                  style={{
                    width: `${category.percent}%`,
                  }}
                />
              </div>

              <div className={styles.categoryFooter}>
                <span>{category.count} операций</span>
                <strong>
                  {category.percent.toLocaleString("ru-RU", {
                    maximumFractionDigits: 1,
                  })}
                  %
                </strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

export default AnalyticsPage;
