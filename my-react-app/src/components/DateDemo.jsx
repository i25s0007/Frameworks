import { useState, useEffect } from 'react';

const WEEKDAYS = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

const BIRTHDAY = new Date(2007, 4, 15); // 15 мая 2007

export default function DateDemo() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const daysDiff = Math.floor((now - BIRTHDAY) / (1000 * 60 * 60 * 24));

  return (
    <section className="demo">
      <h2>📅 Даты</h2>
      <p>Сейчас: {now.toLocaleTimeString('ru-RU')}</p>
      <p>Год (getFullYear): {now.getFullYear()}</p>
      <p>Месяц: {MONTHS[now.getMonth()]}</p>
      <p>День недели: {WEEKDAYS[now.getDay()]}</p>
      <p>Дата (toLocaleDateString): {now.toLocaleDateString('ru-RU')}</p>
      <p>
        Дней с 15 мая 2007: {daysDiff}
      </p>
    </section>
  );
}
