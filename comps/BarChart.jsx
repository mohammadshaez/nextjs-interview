import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Registering components required for a Bar Chart
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const BarChart = () => {
  const data = {
    labels: [" A", " B", " C", " D", " E"],
    datasets: [
      {
        label: "Revenue ($)",
        data: [10000, 17000, 24000, 35000, 45000],
        backgroundColor: "rgba(209, 179, 155)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true },
    },
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "600px",
        backgroundColor: "white",
        padding: "20px",
        // margin: "0 10px",
        borderRadius: "10px",
      }}
    >
      <Bar data={data} options={options} />
    </div>
  );
};

export default BarChart;
