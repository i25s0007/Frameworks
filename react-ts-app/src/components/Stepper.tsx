import Button from './Button';
import './Stepper.css';

interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
}

function round(value: number): number {
  return Number(value.toFixed(6));
}

export default function Stepper({ value, onChange, min, max, step }: StepperProps) {
  const clamp = (v: number) => Math.min(max, Math.max(min, round(v)));

  return (
    <div className="stepper">
      <Button variant="ghost" disabled={value <= min} onClick={() => onChange(clamp(value - step))}>
        −
      </Button>
      <span className="stepper__value">{value}</span>
      <Button variant="ghost" disabled={value >= max} onClick={() => onChange(clamp(value + step))}>
        +
      </Button>
    </div>
  );
}
