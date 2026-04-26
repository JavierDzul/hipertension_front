interface PressureGaugeProps {
  systolic: number;
  diastolic: number;
}

export default function PressureGauge({
  systolic,
  diastolic,
}: PressureGaugeProps) {
  return (
    <div className="pressure-gauge">
      <div className="pressure-gauge-arc" />
      <div className="pressure-gauge-content">
        <div className="pressure-reading">
          {systolic}/{diastolic}
        </div>
        <div className="pressure-unit">mmHg</div>
      </div>
    </div>
  );
}