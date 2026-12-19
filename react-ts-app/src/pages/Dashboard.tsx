import { useState } from 'react';
import type { Sensor, SensorStatus, SensorType } from '../types';
import { SENSOR_TYPES, SENSOR_TYPE_ORDER, STATUS_ORDER } from '../types';
import Header from '../components/Header';
import SensorGrid from '../components/SensorGrid';
import SensorCard from '../components/SensorCard';
import StatsBar from '../components/StatsBar';
import './Dashboard.css';

const INITIAL_SENSORS: Sensor[] = [
  { id: crypto.randomUUID(), type: 'temperature', value: 21.5, status: 'active' },
  { id: crypto.randomUUID(), type: 'humidity', value: 64, status: 'active' },
  { id: crypto.randomUUID(), type: 'wind', value: 3.2, status: 'warning' },
];

function nextStatus(status: SensorStatus): SensorStatus {
  return STATUS_ORDER[(STATUS_ORDER.indexOf(status) + 1) % STATUS_ORDER.length];
}

export default function Dashboard() {
  const [sensors, setSensors] = useState<Sensor[]>(INITIAL_SENSORS);

  const addSensor = () => {
    const type: SensorType = SENSOR_TYPE_ORDER[sensors.length % SENSOR_TYPE_ORDER.length];
    const config = SENSOR_TYPES[type];
    const sensor: Sensor = {
      id: crypto.randomUUID(),
      type,
      value: Number(((config.min + config.max) / 2).toFixed(config.decimals)),
      status: 'active',
    };
    setSensors((prev) => [...prev, sensor]);
  };

  const removeSensor = (id: string) => {
    setSensors((prev) => prev.filter((s) => s.id !== id));
  };

  const changeValue = (id: string, value: number) => {
    setSensors((prev) => prev.map((s) => (s.id === id ? { ...s, value } : s)));
  };

  const cycleStatus = (id: string) => {
    setSensors((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: nextStatus(s.status) } : s)),
    );
  };

  return (
    <div className="dashboard">
      <Header onAdd={addSensor} />
      <main className="dashboard__main">
        <SensorGrid>
          {sensors.map((sensor) => (
            <SensorCard
              key={sensor.id}
              sensor={sensor}
              onChange={changeValue}
              onRemove={removeSensor}
              onCycleStatus={cycleStatus}
            />
          ))}
        </SensorGrid>
        {sensors.length === 0 && <p className="dashboard__empty">Нет датчиков — добавьте первый</p>}
      </main>
      <StatsBar sensors={sensors} />
    </div>
  );
}
