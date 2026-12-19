import { useState } from 'react';
import { trimString, findSubstring, matchPattern, capitalize, reverseString } from '../utils/stringHelpers';

const GREETING = '  Hello, World!  ';

export default function StringDemo() {
  const [text, setText] = useState('React — это круто');

  return (
    <section className="demo">
      <h2>🔤 Строки</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Константа: "{trimString(GREETING)}"</p>
      <p>Длина (.length): {text.length}</p>
      <p>Верхний регистр (.toUpperCase()): {text.toUpperCase()}</p>
      <p>Нижний регистр (.toLowerCase()): {text.toLowerCase()}</p>
      <p>.replace('React', 'Vue'): {text.replace('React', 'Vue')}</p>
      <p>.split(' '): {JSON.stringify(text.split(' '))}</p>
      <p>Есть ли "React" (.includes): {findSubstring(text, 'React') ? 'Да' : 'Нет'}</p>
      <p>Совпадения по /\w+/g (.match): {JSON.stringify(matchPattern(text, /\w+/g))}</p>
      <p>С капитализацией: {capitalize(text)}</p>
      <p>Наоборот (reverseString): {reverseString(text)}</p>
    </section>
  );
}
