const icons = {
  Зарплата: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="3" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
      <path d="M10 12v2h4v-2" />
    </>
  ),

  Подработка: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="m9 10 2 2 4-4" />
    </>
  ),

  Продукты: (
    <>
      <path d="M3 4h2l2.5 12h10l3-9H6" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
      <path d="M12 7c0-2 2-3 3-3" />
    </>
  ),

  Жильё: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </>
  ),

  Кафе: (
    <>
      <path d="M5 8h12v7a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
      <path d="M17 10h2a2 2 0 0 1 0 4h-2" />
      <path d="M8 4v2M12 3v3" />
    </>
  ),

  Развлечения: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m10 9 5 3-5 3V9Z" />
    </>
  ),

  Покупки: (
    <>
      <path d="M5 8h14l1 12H4L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),

  Транспорт: (
    <>
      <path d="M5 17h14l1-8H4l1 8Z" />
      <path d="M6 9l2-4h8l2 4" />
      <circle cx="8" cy="17" r="1.5" />
      <circle cx="16" cy="17" r="1.5" />
    </>
  ),

  Здоровье: (
    <>
      <path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" />
      <path d="M8 12h3l1-3 2 6 1-3h1" />
    </>
  ),

  Образование: (
    <>
      <path d="m3 8 9-5 9 5-9 5-9-5Z" />
      <path d="M7 11v5c3 3 7 3 10 0v-5" />
      <path d="M21 8v7" />
    </>
  ),

  Другое: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <circle cx="8" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="16" cy="12" r="1" />
    </>
  ),
};

function CategoryIcon({ category }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[category] || icons.Другое}
    </svg>
  );
}

export default CategoryIcon;
