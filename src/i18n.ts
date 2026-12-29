const uk = {
  search: 'Пошук', shelves: 'Мої полиці', goal: 'Мета', profile: 'Профіль',
  searchPlaceholder: 'Назва книги або автор',
  searchSoon: 'Пошук книг зʼявиться в наступному оновленні.',
  want: 'Хочу', reading: 'Читаю', read: 'Прочитано',
  emptyShelf: 'Тут поки порожньо. Книги можна буде додавати з пошуку.',
  goalTitle: 'Моя мета на 2027',
  books: 'Книжок на рік', less: 'Менше', more: 'Більше', save: 'Поставити мету',
  saved: 'Мету збережено на цьому пристрої.',
  perMonth: 'Приблизно на місяць',
  language: 'Мова', install: 'Як встановити на телефон',
  installText: 'iPhone: у Safari натисніть «Поділитися» → «На Початковий екран». Android: у Chrome меню ⋮ → «Додати на головний екран».',
  accountSoon: 'Вхід і вибір країни зʼявляться в наступному оновленні.',
}
const en: typeof uk = {
  search: 'Search', shelves: 'My shelves', goal: 'Goal', profile: 'Profile',
  searchPlaceholder: 'Book title or author',
  searchSoon: 'Book search is coming in the next update.',
  want: 'Want to read', reading: 'Reading', read: 'Read',
  emptyShelf: 'Nothing here yet. You will be able to add books from search.',
  goalTitle: 'My 2027 goal',
  books: 'Books this year', less: 'Fewer', more: 'More', save: 'Set goal',
  saved: 'Goal saved on this device.',
  perMonth: 'About per month',
  language: 'Language', install: 'Install on your phone',
  installText: 'iPhone: in Safari tap Share → Add to Home Screen. Android: in Chrome open ⋮ → Add to Home screen.',
  accountSoon: 'Sign-in and country choice are coming in the next update.',
}
export const dict = { uk, en }
export type Lang = keyof typeof dict
export type T = typeof uk
