export type SensorType = 'temperature' | 'humidity' | 'wind';
export type SensorStatus = 'active' | 'warning' | 'offline';

export interface Sensor {
  id: string;
  type: SensorType;
  value: number;
  status: SensorStatus;
}

export interface SensorTypeConfig {
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  decimals: number;
}

export const SENSOR_TYPES: Record<SensorType, SensorTypeConfig> = {
  temperature: { label: 'Температура', unit: '°C', min: -50, max: 60, step: 0.5, decimals: 1 },
  humidity: { label: 'Влажность', unit: '%', min: 0, max: 100, step: 1, decimals: 0 },
  wind: { label: 'Ветер', unit: 'м/с', min: 0, max: 50, step: 0.1, decimals: 1 },
};

export const SENSOR_TYPE_ORDER: SensorType[] = ['temperature', 'humidity', 'wind'];

export const STATUS_ORDER: SensorStatus[] = ['active', 'warning', 'offline'];
