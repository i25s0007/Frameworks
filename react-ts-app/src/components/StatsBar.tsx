import type { Sensor } from '../types';
import './StatsBar.css';

interface StatsBarProps {
  sensors: Sensor[];
}

export default function StatsBar({ sensors }: StatsBarProps) {
  const total = sensors.length;
  const activeTemps = sensors.filter((s) => s.type === 'temperature' && s.status === 'active');
  const avgTemp =
    activeTemps.length > 0
      ? activeTemps.reduce((acc, s) => acc + s.value, 0) / activeTemps.length
      : null;

  return (
    <footer className="stats-bar">
      <span>Всего датчиков: {total}</span>
      <span>
        Средняя температура (активные):{' '}
        {avgTemp === null ? '—' : `${avgTemp.toFixed(1)} °C`}
      </span>
    </footer>
  );
}
