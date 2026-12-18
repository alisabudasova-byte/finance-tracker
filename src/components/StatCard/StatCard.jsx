import { formatCurrency } from "../../utils/formatters";
import styles from "./StatCard.module.css";

function StatCard({ title, amount, icon, type, description, currency = true }) {
  const formattedAmount = currency
    ? formatCurrency(amount)
    : amount.toLocaleString("ru-RU");

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.title}>{title}</span>

        <div className={`${styles.icon} ${styles[type]}`}>{icon}</div>
      </div>

      <div className={styles.amount}>{formattedAmount}</div>

      <div className={styles.description}>{description}</div>
    </article>
  );
}

export default StatCard;
