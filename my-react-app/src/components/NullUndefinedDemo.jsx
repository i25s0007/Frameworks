import { useState } from 'react';

export default function NullUndefinedDemo() {
  const user = { name: 'Иван' }; // нет address
  const fallback = null;
  const [value, setValue] = useState(undefined);

  return (
    <section className="demo">
      <h2>🕳️ null / undefined</h2>
      <p>Город (user?.address?.city ?? 'не указан'): {user?.address?.city ?? 'не указан'}</p>
      <p>Значение (fallback ?? 'по умолчанию'): {fallback ?? 'по умолчанию'}</p>
      <p>value (state = undefined): {value ?? 'undefined → по умолчанию'}</p>
      <p>typeof undefined: {typeof undefined}</p>
      <p>typeof null: {typeof null}</p>
      <p>value == null: {String(value == null)}</p>
      <p>value === undefined: {String(value === undefined)}</p>
      <button onClick={() => setValue('теперь строка')}>Задать значение</button>
    </section>
  );
}
