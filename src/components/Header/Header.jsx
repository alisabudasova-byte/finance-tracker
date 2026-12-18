import { useLocation } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  const location = useLocation();

  const titles = {
    "/": "Обзор финансов",
    "/add": "Новая операция",
    "/analytics": "Финансовая аналитика",
  };

  const title = location.pathname.startsWith("/transaction/")
    ? "Детали операции"
    : titles[location.pathname] || "FinTrack";

  return (
    <header className={styles.header}>
      <div>
        <h1>{title}</h1>
        <p>Управляй своими финансами разумно</p>
      </div>

      <div className={styles.profile}>
        <div className={styles.avatar}>F</div>
        <div className={styles.profileInfo}>
          <span>Мой профиль</span>
          <small>Личный кабинет</small>
        </div>
      </div>
    </header>
  );
}

export default Header;
