# My React App

React + Webpack проект, демонстрирующий типы данных JS в компонентах.

## Запуск

```bash
npm install
npm start        # dev-сервер: http://localhost:3000
npm run build    # production-сборка в dist/
```

## Мини-упражнение: default vs named import

**Случай 1 — неправильный default-импорт:**

```js
import trimString from '../utils/stringHelpers';
```

Webpack выдаёт **warning** (сборка не падает, но в рантайме `trimString` будет `undefined`):

```
WARNING in ./src/components/StringDemo.jsx
export 'default' (imported as 'trimString') was not found in '../utils/stringHelpers'
(possible exports: capitalize, findSubstring, matchPattern, reverseString, trimString)
```

**Случай 2 — правильный именованный импорт:**

```js
import { trimString } from '../utils/stringHelpers';
```

Сборка проходит без предупреждений, функция работает.

### Чем отличаются сообщения об ошибках

- **Default-импорт несуществующего экспорта** — это *warning* при сборке: webpack собирает бандл, но пишет `export 'default' ... was not found` и перечисляет реально существующие экспорты модуля. Ошибка проявится позже — в рантайме при вызове (`trimString is not a function`).
- **Именованный импорт несуществующего экспорта** (например `import { foo } from ...`, где `foo` нет) — тоже warning с текстом `export 'foo' was not found`. А если импортировать из модуля, который вообще не найден по пути — это уже *error* (`Module not found`), и сборка падает.

Итого: webpack не падает на отсутствующих именованных/default-экспортах, а лишь предупреждает и подставляет `undefined`; синтаксические ошибки и отсутствие файла — фатальные *error*.
