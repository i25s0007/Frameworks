# frameworks

Работы по предмету frontend frameworks (React).

## Структура

- `my-react-app/` — React + Webpack (ручная настройка: babel, loaders, dev-server)
  - `src/components/` — 8 компонентов-демонстраций типов данных JS
  - `src/utils/stringHelpers.js`, `src/data/mockData.js` — именованные экспорты
- `react-ts-app/` — React + TypeScript + Vite
  - `src/components/` — UI-компоненты дашборда (Button, Badge, Stepper, SensorCard и др.)
  - `src/pages/Dashboard.tsx` — мини-дашборд «Погодная станция»
  - `src/types.ts` — типы Sensor/SensorStatus/SensorType

## Запуск

```bash
# my-react-app
cd my-react-app && npm install && npm start

# react-ts-app
cd react-ts-app && npm install && npm run dev
```
