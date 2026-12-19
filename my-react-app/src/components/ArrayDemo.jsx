import { useState } from 'react';
import { DEFAULT_ITEMS } from '../data/mockData';

export default function ArrayDemo() {
  const [items, setItems] = useState(DEFAULT_ITEMS);
  const [newItem, setNewItem] = useState('');

  const totalLength = items.reduce((acc, i) => acc + i.length, 0);
  const sorted = [...items].sort();
  const longItems = items.filter((i) => i.length > 4);

  const addItem = () => {
    const trimmed = newItem.trim();
    if (trimmed && !items.includes(trimmed)) {
      setItems([...items, trimmed]);
      setNewItem('');
    }
  };

  const removeItem = (item) => setItems(items.filter((i) => i !== item));

  return (
    <section className="demo">
      <h2>📚 Массивы</h2>
      <ul>
        {items.map((i) => (
          <li key={i}>
            {i} <button onClick={() => removeItem(i)}>✕</button>
          </li>
        ))}
      </ul>
      <input
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        placeholder="Новый элемент"
      />
      <button onClick={addItem}>Добавить</button>
      <p>Длина массива (.length): {items.length}</p>
      <p>Всего символов (reduce): {totalLength}</p>
      <p>Отсортировано (spread + sort): {sorted.join(', ')}</p>
      <p>Длиннее 4 букв (filter): {longItems.join(', ') || '—'}</p>
      <p>Есть ли Svelte (includes): {items.includes('Svelte') ? 'Да' : 'Нет'}</p>
      <p>Первое длинное (find): {items.find((i) => i.length > 4) ?? '—'}</p>
    </section>
  );
}
