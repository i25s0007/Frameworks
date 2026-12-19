import { useState } from 'react';

export default function NumberDemo() {
  const [count, setCount] = useState(0);
  const [raw, setRaw] = useState('3.14');

  const parsedInt = parseInt(raw);
  const parsedFloat = parseFloat(raw);

  return (
    <section className="demo">
      <h2>🔢 Числа</h2>
      <p>Счётчик: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <p>toFixed(2): {(count / 3 || 0).toFixed(2)}</p>
      <p>Math.round({raw}): {Math.round(Number(raw))}</p>
      <p>Math.max(count, 10): {Math.max(count, 10)}</p>
      <label>
        raw = "
        <input value={raw} onChange={(e) => setRaw(e.target.value)} />"
      </label>
      <p>parseInt("{raw}"): {Number.isNaN(parsedInt) ? 'NaN' : parsedInt}</p>
      <p>parseFloat("{raw}"): {Number.isNaN(parsedFloat) ? 'NaN' : parsedFloat}</p>
      <p>Целое ли {raw}? {Number.isInteger(Number(raw)) ? 'Да' : 'Нет'}</p>
    </section>
  );
}
