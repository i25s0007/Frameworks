import type { Sensor } from '../types';
import { SENSOR_TYPES } from '../types';
import Badge from './Badge';
import Stepper from './Stepper';
import Button from './Button';
import './SensorCard.css';

interface SensorCardProps {
  sensor: Sensor;
  onChange: (id: string, value: number) => void;
  onRemove: (id: string) => void;
  onCycleStatus: (id: string) => void;
}

export default function SensorCard({ sensor, onChange, onRemove, onCycleStatus }: SensorCardProps) {
  const config = SENSOR_TYPES[sensor.type];
  const displayValue = sensor.value.toFixed(config.decimals);

  return (
    <article className="sensor-card">
      <header className="sensor-card__header">
        <h3 className="sensor-card__title">{config.label}</h3>
        <Badge status={sensor.status} onClick={() => onCycleStatus(sensor.id)} />
      </header>
      <p className="sensor-card__value">
        {displayValue}
        <span className="sensor-card__unit">{config.unit}</span>
      </p>
      <Stepper
        value={sensor.value}
        onChange={(value) => onChange(sensor.id, value)}
        min={config.min}
        max={config.max}
        step={config.step}
      />
      <Button variant="danger" className="sensor-card__remove" onClick={() => onRemove(sensor.id)}>
        Удалить
      </Button>
    </article>
  );
}
