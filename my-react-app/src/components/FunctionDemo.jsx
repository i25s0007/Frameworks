import { useState, useCallback } from 'react';

function Child({ onAction, label }) {
  return (
    <button onClick={() => onAction(`${label}: привет из дочернего компонента`)}>
      Вызвать callback ({label})
    </button>
  );
}

function makeGreet(name) {
  return `Привет, ${name}!`;
}

export default function FunctionDemo() {
  const [log, setLog] = useState([]);

  const handleAction = useCallback((msg) => {
    setLog((prev) => [...prev, msg]);
  }, []);

  const handleGreet = useCallback((name) => {
    setLog((prev) => [...prev, makeGreet(name)]);
  }, []);

  return (
    <section className="demo">
      <h2>⚙️ Функции</h2>
      <Child onAction={handleAction} label="callback 1" />
      <button onClick={() => handleGreet('мир')}>Поприветствовать (стрелочная)</button>
      <p>Обычная функция makeGreet('React'): {makeGreet('React')}</p>
      <button onClick={() => setLog([])}>Очистить лог</button>
      <ul>
        {log.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
      {log.length === 0 && <p>Лог пуст (null-подобный случай)</p>}
    </section>
  );
}
