import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";
import { CATEGORIES } from "../utils/constants";
import { validateTransaction } from "../utils/validators";
import styles from "./AddPage.module.css";

const getToday = () => {
  const today = new Date();
  const offset = today.getTimezoneOffset();

  return new Date(today.getTime() - offset * 60000).toISOString().slice(0, 10);
};

const initialValues = {
  title: "",
  type: "expense",
  category: "",
  amount: "",
  date: getToday(),
  status: "completed",
  note: "",
};

function AddPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { addTransaction, updateTransaction, getTransaction } = useFinance();

  const transactionId = location.state?.transactionId;
  const editingTransaction = transactionId
    ? getTransaction(transactionId)
    : null;

  const [values, setValues] = useState(() =>
    editingTransaction
      ? {
          ...editingTransaction,
          amount: String(editingTransaction.amount),
        }
      : initialValues,
  );

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isEditing = Boolean(editingTransaction);

  const updateField = (field, value) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));

    const validationErrors = validateTransaction(values);

    setErrors((prev) => ({
      ...prev,
      [field]: validationErrors[field] || "",
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateTransaction(values);

    setErrors(validationErrors);

    setTouched({
      title: true,
      category: true,
      amount: true,
      date: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const transaction = {
      ...values,
      title: values.title.trim(),
      amount: Number(values.amount),
      note: values.note.trim(),
    };

    let id;

    if (isEditing) {
      updateTransaction(transactionId, transaction);
      id = transactionId;
    } else {
      id = addTransaction(transaction);
    }

    navigate(`/transaction/${id}`);
  };

  return (
    <section className={styles.page}>
      <div className={styles.pageHeading}>
        <div>
          <span className={styles.eyebrow}>УЧЁТ ФИНАНСОВ</span>

          <h1>{isEditing ? "Редактирование операции" : "Новая операция"}</h1>

          <p>
            {isEditing
              ? "Измените необходимые данные финансовой записи."
              : "Добавьте доход или расход в свою финансовую историю."}
          </p>
        </div>

        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate(-1)}
        >
          ← Назад
        </button>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.formHeader}>
          <div>
            <h2>Информация об операции</h2>
            <p>Заполните основные данные</p>
          </div>

          <span className={styles.required}>* Обязательные поля</span>
        </div>

        <div className={styles.typeSection}>
          <label className={styles.label}>Тип операции</label>

          <div className={styles.typeSwitch}>
            <button
              type="button"
              className={`${styles.typeButton} ${
                values.type === "expense" ? styles.activeExpense : ""
              }`}
              onClick={() => updateField("type", "expense")}
            >
              <span className={styles.typeIcon}>−</span>
              Расход
            </button>

            <button
              type="button"
              className={`${styles.typeButton} ${
                values.type === "income" ? styles.activeIncome : ""
              }`}
              onClick={() => updateField("type", "income")}
            >
              <span className={styles.typeIcon}>+</span>
              Доход
            </button>
          </div>
        </div>

        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor="title" className={styles.label}>
              Название операции *
            </label>

            <input
              id="title"
              type="text"
              placeholder="Например, покупка продуктов"
              value={values.title}
              onChange={(event) => updateField("title", event.target.value)}
              onBlur={() => handleBlur("title")}
              maxLength={60}
              aria-invalid={Boolean(touched.title && errors.title)}
              aria-describedby={errors.title ? "title-error" : undefined}
              className={touched.title && errors.title ? styles.invalid : ""}
            />

            {touched.title && errors.title && (
              <span id="title-error" className={styles.error} role="alert">
                {errors.title}
              </span>
            )}

            <span className={styles.counter}>{values.title.length}/60</span>
          </div>

          <div className={styles.field}>
            <label htmlFor="category" className={styles.label}>
              Категория *
            </label>

            <select
              id="category"
              value={values.category}
              onChange={(event) => updateField("category", event.target.value)}
              onBlur={() => handleBlur("category")}
              aria-invalid={Boolean(touched.category && errors.category)}
              aria-describedby={errors.category ? "category-error" : undefined}
              className={
                touched.category && errors.category ? styles.invalid : ""
              }
            >
              <option value="">Выберите категорию</option>

              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {touched.category && errors.category && (
              <span id="category-error" className={styles.error} role="alert">
                {errors.category}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="amount" className={styles.label}>
              Сумма, ₽ *
            </label>

            <div className={styles.amountInput}>
              <input
                id="amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0"
                value={values.amount}
                onChange={(event) => updateField("amount", event.target.value)}
                onBlur={() => handleBlur("amount")}
                aria-invalid={Boolean(touched.amount && errors.amount)}
                aria-describedby={errors.amount ? "amount-error" : undefined}
                className={
                  touched.amount && errors.amount ? styles.invalid : ""
                }
              />

              <span>₽</span>
            </div>

            {touched.amount && errors.amount && (
              <span id="amount-error" className={styles.error} role="alert">
                {errors.amount}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="date" className={styles.label}>
              Дата операции *
            </label>

            <input
              id="date"
              type="date"
              value={values.date}
              onChange={(event) => updateField("date", event.target.value)}
              onBlur={() => handleBlur("date")}
              aria-invalid={Boolean(touched.date && errors.date)}
              aria-describedby={errors.date ? "date-error" : undefined}
              className={touched.date && errors.date ? styles.invalid : ""}
            />

            {touched.date && errors.date && (
              <span id="date-error" className={styles.error} role="alert">
                {errors.date}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="status" className={styles.label}>
              Статус операции
            </label>

            <select
              id="status"
              value={values.status}
              onChange={(event) => updateField("status", event.target.value)}
            >
              <option value="completed">Выполнена</option>
              <option value="planned">Запланирована</option>
            </select>
          </div>

          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label htmlFor="note" className={styles.label}>
              Комментарий
            </label>

            <textarea
              id="note"
              rows="4"
              maxLength={500}
              placeholder="Добавьте дополнительную информацию об операции..."
              value={values.note}
              onChange={(event) => updateField("note", event.target.value)}
            />

            <div className={styles.noteFooter}>
              <span>Необязательное поле</span>

              <span
                className={
                  values.note.length > 180 ? styles.counterWarning : ""
                }
              >
                {values.note.length}/180
              </span>
            </div>
          </div>
        </div>

        <div className={styles.formFooter}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={() => navigate(-1)}
          >
            Отмена
          </button>

          <button type="submit" className={styles.submitButton}>
            {isEditing ? "Сохранить изменения" : "Сохранить операцию"}
            <span>→</span>
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddPage;
