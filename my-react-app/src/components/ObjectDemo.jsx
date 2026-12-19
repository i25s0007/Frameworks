import { useState } from 'react';
import { DEFAULT_USER } from '../data/mockData';

export default function ObjectDemo() {
  const [user, setUser] = useState(DEFAULT_USER);
  const [cityInput, setCityInput] = useState('');

  const { name, age } = user;

  const updateCity = () => {
    if (cityInput.trim()) {
      setUser({ ...user, city: cityInput.trim() });
      setCityInput('');
    }
  };

  return (
    <section className="demo">
      <h2>🧱 Объекты</h2>
      <p>
        {name}, {age} лет, {user.city}
      </p>
      <p>Ключи (Object.keys): {Object.keys(user).join(', ')}</p>
      <p>Значения (Object.values): {Object.values(user).join(', ')}</p>
      <p>
        Пары (Object.entries):{' '}
        {Object.entries(user)
          .map(([k, v]) => `${k}=${v}`)
          .join('; ')}
      </p>
      <p>Количество ключей: {Object.keys(user).length}</p>
      <button onClick={() => setUser({ ...user, age: age + 1 })}>+1 год</button>
      <input
        value={cityInput}
        onChange={(e) => setCityInput(e.target.value)}
        placeholder="Новый город"
      />
      <button onClick={updateCity}>Сменить город</button>
    </section>
  );
}
