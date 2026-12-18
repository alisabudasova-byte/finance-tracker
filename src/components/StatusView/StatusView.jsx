import styles from "./StatusView.module.css";

function StatusView({ type = "empty", title, description, onRetry, action }) {
  const icons = {
    loading: "◌",
    error: "!",
    empty: "⌕",
  };

  return (
    <div className={styles.container}>
      <div className={`${styles.icon} ${styles[type]}`}>{icons[type]}</div>

      <h2>{title}</h2>

      {description && <p>{description}</p>}

      {type === "error" && onRetry && (
        <button className={styles.button} onClick={onRetry}>
          Попробовать снова
        </button>
      )}

      {action}
    </div>
  );
}

export default StatusView;
