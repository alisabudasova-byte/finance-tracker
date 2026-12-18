import styles from "./FilterBar.module.css";

function FilterBar({ filters, onChange, onReset }) {
  return (
    <section className={styles.filters}>
      <div className={styles.search}>
        <span>⌕</span>
        <input
          type="search"
          placeholder="Поиск по операциям..."
          value={filters.search}
          onChange={(event) => onChange("search", event.target.value)}
          aria-label="Поиск операций"
        />
      </div>

      <select
        value={filters.type}
        onChange={(event) => onChange("type", event.target.value)}
        aria-label="Тип операции"
      >
        <option value="all">Все операции</option>
        <option value="income">Доходы</option>
        <option value="expense">Расходы</option>
      </select>

      <select
        value={filters.category}
        onChange={(event) => onChange("category", event.target.value)}
        aria-label="Категория операции"
      >
        <option value="all">Все категории</option>
        <option value="Зарплата">Зарплата</option>
        <option value="Подработка">Подработка</option>
        <option value="Продукты">Продукты</option>
        <option value="Жильё">Жильё</option>
        <option value="Кафе">Кафе</option>
        <option value="Развлечения">Развлечения</option>
        <option value="Покупки">Покупки</option>
        <option value="Транспорт">Транспорт</option>
        <option value="Здоровье">Здоровье</option>
        <option value="Образование">Образование</option>
        <option value="Другое">Другое</option>
      </select>

      <select
        value={filters.status}
        onChange={(event) => onChange("status", event.target.value)}
        aria-label="Статус операции"
      >
        <option value="all">Все статусы</option>
        <option value="completed">Проведена</option>
        <option value="planned">Запланирована</option>
      </select>

      {/* Лабораторная работа №10: фильтрация по диапазону сумм */}
      <div className={styles.amountFilters}>
        <span>Сумма, ₽</span>

        <input
          type="number"
          min="0"
          step="any"
          placeholder="От"
          value={filters.minAmount}
          onChange={(event) => onChange("minAmount", event.target.value)}
          aria-label="Минимальная сумма"
        />

        <span className={styles.rangeSeparator}>—</span>

        <input
          type="number"
          min="0"
          step="any"
          placeholder="До"
          value={filters.maxAmount}
          onChange={(event) => onChange("maxAmount", event.target.value)}
          aria-label="Максимальная сумма"
        />
      </div>

      <button type="button" className={styles.reset} onClick={onReset}>
        Сбросить
      </button>
    </section>
  );
}

export default FilterBar;
