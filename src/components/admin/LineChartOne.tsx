import Chart from "react-apexcharts";
import { type ApexOptions } from "apexcharts";

type LineChartProps = {
  filter: "day" | "week" | "month" | "year";
};

export default function LineChartOne({ filter }: LineChartProps) {
  // Dynamic Sales Data
  const salesData = {
    day: [180, 190, 170, 160, 175],
    week: [350, 400, 300, 450, 500, 550, 600],
    month: [180, 190, 170, 160, 175, 165, 170, 205, 230, 210, 240, 235],
    year: [1500, 2100, 1900, 2900, 3300, 2800, 3500],
  };

  // Dynamic Revenue Data
  const revenueData = {
    day: [30, 22, 44, 19, 25],
    week: [100, 150, 130, 180, 200, 230, 250],
    month: [40, 30, 50, 40, 55, 40, 70, 100, 110, 120, 150, 140],
    year: [1200, 1400, 1800, 2000, 2600, 2400, 3000],
  };

  const options: ApexOptions = {
    chart: {
      type: "area",
      height: 310,
      toolbar: { show: false },
      fontFamily: "Outfit, sans-serif",
    },
    colors: ["#ec4899", "#9c27b0"],
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2 },
    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 0.4,
        opacityTo: 0,
      },
    },
    tooltip: {
      theme: "dark",
    },
    grid: {
      borderColor: "#4443",
    },
    xaxis: {
      categories:
        filter === "day"
          ? ["9AM", "11AM", "1PM", "3PM", "6PM"]
          : filter === "week"
          ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
          : filter === "month"
          ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
          : ["2019", "2020", "2021", "2022", "2023", "2024", "2025"],
      labels: {
        style: { colors: "#888" },
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#888" },
      },
    },
  };

  return (
    <Chart
      options={options}
      series={[
        { name: "Sales", data: salesData[filter] },
        { name: "Revenue", data: revenueData[filter] },
      ]}
      type="area"
      height={310}
    />
  );
}
