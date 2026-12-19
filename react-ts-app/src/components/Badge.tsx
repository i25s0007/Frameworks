import type { SensorStatus } from '../types';
import './Badge.css';

interface BadgeProps {
  status: SensorStatus;
  onClick?: () => void;
}

const STATUS_META: Record<SensorStatus, { label: string; className: string }> = {
  active: { label: 'Активен', className: 'badge--active' },
  warning: { label: 'Внимание', className: 'badge--warning' },
  offline: { label: 'Не в сети', className: 'badge--offline' },
};

export default function Badge({ status, onClick }: BadgeProps) {
  const meta = STATUS_META[status];
  return (
    <span
      className={`badge ${meta.className}`}
      onClick={onClick}
      title={onClick ? 'Нажмите, чтобы сменить статус' : undefined}
      role={onClick ? 'button' : undefined}
    >
      {meta.label}
    </span>
  );
}
