import { Link } from "react-router-dom";
import { formatCurrency, formatShortDate } from "../../utils/formatters";
import CategoryIcon from "./CategoryIcon";
import styles from "./TransactionItem.module.css";

function TransactionItem({ transaction }) {
  const isIncome = transaction.type === "income";

  return (
    <Link to={`/transaction/${transaction.id}`} className={styles.item}>
      <div className={styles.left}>
        <div
          className={`${styles.icon} ${
            isIncome ? styles.income : styles.expense
          }`}
        >
          <CategoryIcon category={transaction.category} />
        </div>

        <div className={styles.info}>
          <span className={styles.title}>{transaction.title}</span>

          <span className={styles.category}>{transaction.category}</span>
        </div>
      </div>

      <div className={styles.right}>
        <span
          className={`${styles.amount} ${
            isIncome ? styles.positive : styles.negative
          }`}
        >
          {isIncome ? "+" : "−"}
          {formatCurrency(transaction.amount)}
        </span>

        <span className={styles.date}>{formatShortDate(transaction.date)}</span>
      </div>
    </Link>
  );
}

export default TransactionItem;
