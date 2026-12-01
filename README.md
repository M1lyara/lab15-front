# Лаба 12: стили MUI (carfront)

Запуск:
1. Запустить MariaDB и Spring Boot (порт 8085, как в `.env`).
2. В этой папке: `npm install`, затем `npm run dev` и открыть http://localhost:5173

## Что изменено по сравнению с лабой 11
| Файл | Изменение |
|---|---|
| `package.json` | добавлен `@mui/icons-material` |
| `components/EditCar.tsx` | `Button Edit` -> `IconButton` + `EditIcon` внутри `Tooltip` ("Edit car") |
| `components/Carlist.tsx` | `Button Delete` -> `IconButton` + `DeleteIcon`, `aria-label="delete"` |
| `components/Carlist.tsx` | исправлен порядок проверок: сначала `error`, потом `!isSuccess` (раньше ошибка не показывалась) |
| `components/AddCar.tsx` | начальные значения Year и Price = 0 (раньше `' '`, не подходило под тип number) |

`Button` (New Car, Cancel, Save), `TextField` и `Stack` в `CarDialogContent.tsx` уже были в вашем коде.

## Что показать
1. Таблица: вместо слов Edit/Delete иконки карандаша и корзины.
2. Наведите мышь на карандаш: подсказка "Edit car" (Tooltip).
3. New Car: форма с полями TextField (подписи Brand, Model, ...), кнопки Cancel и Save.
4. Тулбар таблицы: столбцы, фильтр, экспорт (Download as CSV), поиск.
