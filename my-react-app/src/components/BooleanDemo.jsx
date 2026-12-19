import { useState } from 'react';

export default function BooleanDemo() {
  const [isVisible, setIsVisible] = useState(true);
  const [isDark, setIsDark] = useState(false);

  return (
    <section className={`demo ${isDark ? 'demo-dark' : ''}`}>
      <h2>✅ Булевы значения</h2>
      <button onClick={() => setIsVisible((v) => !v)}>Toggle видимости</button>
      <button onClick={() => setIsDark((d) => !d)}>Toggle темы</button>
      {isVisible && <p>Видимый блок (isVisible && ...)</p>}
      {!isVisible && <p>Блок скрыт</p>}
      <p>{isDark ? '🌙 Тёмная тема' : '☀️ Светлая тема'}</p>
      <p>!isVisible = {String(!isVisible)}</p>
      <p>isVisible || isDark = {String(isVisible || isDark)}</p>
      <p>isVisible && isDark = {String(isVisible && isDark)}</p>
    </section>
  );
}
