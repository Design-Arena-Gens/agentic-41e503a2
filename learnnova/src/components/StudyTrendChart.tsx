"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  PointElement,
  LineElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Filler,
} from "chart.js";
import { useMemo } from "react";
import styles from "./StudyTrendChart.module.css";

ChartJS.register(PointElement, LineElement, LinearScale, CategoryScale, Tooltip, Filler);

type StudyTrendChartProps = {
  data: { date: string; minutes: number }[];
  targetMinutes: number;
};

export function StudyTrendChart({ data, targetMinutes }: StudyTrendChartProps) {
  const highestDataValue = useMemo(
    () => data.reduce((max, item) => Math.max(max, item.minutes), 0),
    [data],
  );
  const suggestedMax = Math.max(targetMinutes, highestDataValue) + 30;

  const chartData = useMemo(
    () => ({
      labels: data.map((item) => item.date),
      datasets: [
        {
          label: "मिनिट्स",
          data: data.map((item) => item.minutes),
          fill: true,
          tension: 0.45,
          pointRadius: 4.5,
          pointHoverRadius: 6,
          borderColor: "#ffd166",
          backgroundColor: "rgba(255, 209, 102, 0.17)",
          pointBackgroundColor: "#ffd166",
        },
        {
          label: "लक्ष्य",
          data: data.map(() => targetMinutes),
          borderDash: [6, 6],
          borderColor: "rgba(90, 114, 188, 0.6)",
          pointRadius: 0,
        },
      ],
    }),
    [data, targetMinutes],
  );

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          labels: {
            color: "rgba(226, 230, 255, 0.75)",
            font: {
              family: "var(--font-learnnova-body)",
            },
          },
        },
        tooltip: {
          backgroundColor: "rgba(8, 16, 40, 0.9)",
          titleColor: "#ffd166",
          bodyColor: "rgba(238, 241, 255, 0.9)",
          padding: 12,
          borderColor: "rgba(255, 209, 102, 0.25)",
          borderWidth: 1,
        },
      },
      scales: {
        x: {
          grid: {
            color: "rgba(64, 79, 122, 0.25)",
          },
          ticks: {
            color: "rgba(201, 208, 244, 0.7)",
            font: {
              family: "var(--font-learnnova-body)",
              size: 12,
            },
          },
        },
        y: {
          beginAtZero: true,
          suggestedMax,
          grid: {
            color: "rgba(64, 79, 122, 0.2)",
          },
          ticks: {
            color: "rgba(201, 208, 244, 0.7)",
            font: {
              family: "var(--font-learnnova-body)",
              size: 12,
            },
            callback(value: string | number) {
              return `${value} मिनि`;
            },
          },
        },
      },
    }),
    [suggestedMax],
  );

  return (
    <div className={styles.wrapper}>
      <Line options={chartOptions} data={chartData} />
    </div>
  );
}
