import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

function Sidebar() {
  const links = [
    { path: "/", label: "Главная", icon: "⌂", end: true },
    { path: "/add", label: "Добавить операцию", icon: "+" },
    { path: "/analytics", label: "Аналитика", icon: "◷" },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>F</div>
        <span>FinTrack</span>
      </div>

      <div className={styles.sectionTitle}>МЕНЮ</div>

      <nav className={styles.navigation} aria-label="Основная навигация">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.end}
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            <span className={styles.navIcon}>{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.sidebarBottom}>
        <div className={styles.tipCard}>
          <div className={styles.tipIcon}>✦</div>
          <h3>Финансовая привычка</h3>
          <p>Контролируй расходы сегодня, чтобы достигать целей завтра.</p>
        </div>

        <div className={styles.version}>FinTrack · 1.0.0</div>
      </div>
    </aside>
  );
}

export default Sidebar;
