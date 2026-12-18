export function validateTransaction(values) {
  const errors = {};

  if (!values.title.trim()) {
    errors.title = "Введите название операции";
  } else if (values.title.trim().length > 60) {
    errors.title = "Название не должно превышать 60 символов";
  }

  if (!values.category) {
    errors.category = "Выберите категорию";
  }

  if (values.amount === "" || Number(values.amount) <= 0) {
    errors.amount = "Сумма должна быть больше нуля";
  } else if (!Number.isFinite(Number(values.amount))) {
    errors.amount = "Введите корректную сумму";
  }

  if (!values.date) {
    errors.date = "Укажите дату операции";
  } else if (Number.isNaN(new Date(`${values.date}T00:00:00`).getTime())) {
    errors.date = "Укажите корректную дату";
  }

  return errors;
}
