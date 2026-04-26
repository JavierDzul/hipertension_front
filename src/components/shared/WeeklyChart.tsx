import { useMemo } from "react";
import type { Evaluation } from "../../types";

interface WeeklyChartProps {
  evaluations: Evaluation[];
}

export default function WeeklyChart({ evaluations }: WeeklyChartProps) {
  const points = useMemo(() => {
    const recent = evaluations.slice(0, 7).reverse();

    if (recent.length === 0) {
      return {
        systolic: "20,80 50,70 80,78 110,72 140,84 170,76 200,68",
        diastolic: "20,100 50,98 80,102 110,96 140,108 170,100 200,92",
      };
    }

    const buildLine = (values: number[]) =>
      values
        .map((value, index) => {
          const x = 20 + index * 30;
          const y = 118 - Math.min(Math.max((value - 70) * 0.65, 0), 80);
          return `${x},${y}`;
        })
        .join(" ");

    return {
      systolic: buildLine(recent.map((item) => item.systolic)),
      diastolic: buildLine(recent.map((item) => item.diastolic)),
    };
  }, [evaluations]);

  return (
    <div className="weekly-chart">
      <div className="weekly-chart-bg">
        <svg viewBox="0 0 220 130" className="weekly-chart-svg">
          <polyline points={points.systolic} className="line-dark" />
          <polyline points={points.diastolic} className="line-light" />
        </svg>
      </div>

      <div className="weekly-days">
        <span>L</span>
        <span>M</span>
        <span>M</span>
        <span>J</span>
        <span>V</span>
        <span>S</span>
        <span>D</span>
      </div>

      <div className="chart-legend">
        <span><i className="legend-dot dark" /> Sistólica</span>
        <span><i className="legend-dot light" /> Diastólica</span>
      </div>
    </div>
  );
}