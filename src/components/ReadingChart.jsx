import { useEffect, useRef } from "react";
import {
  Chart,
  DoughnutController,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

function ReadingChart({ readBooks, unreadBooks, isDark = false }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(chartRef.current, {
      type: "doughnut",
      data: {
        labels: ["Sudah Dibaca", "Belum Dibaca"],
        datasets: [
          {
            data: [readBooks, unreadBooks],
            backgroundColor: ["#2563eb", "#fb923c"],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: isDark ? "#cbd5e1" : "#64748b", padding: 20 },
          },
        },
      },
    });

    return () => {
      chartInstance.current?.destroy();
      chartInstance.current = null;
    };
  }, [readBooks, unreadBooks, isDark]);

  return (
    <div className="mx-auto h-64 max-w-sm">
      <canvas ref={chartRef}></canvas>
    </div>
  );
}

export default ReadingChart;
