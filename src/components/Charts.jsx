import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';
import {
  getMonthlyData,
  getCategoryData,
  getWeeklyData,
  getDailyData,
} from '../utils/aggregations';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
);

const COLORS = {
  teal: '#157A7A',
  darkTeal: '#0B4352',
  navy: '#0F1C38',
  orange: '#FA932C',
  income: '#157A7A',
  expense: '#FA932C',
};

const chartPalette = [
  '#157A7A',
  '#FA932C',
  '#0B4352',
  '#0F1C38',
  '#2AA8A8',
  '#FBBF78',
  '#0E5C6E',
  '#1A2B4A',
];

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: 'bottom' } },
};

export function MonthlyChart({ transactions }) {
  const { labels, income, expense } = getMonthlyData(transactions);
  const data = {
    labels,
    datasets: [
      {
        label: 'Pemasukan',
        data: income,
        backgroundColor: `${COLORS.income}B3`,
      },
      {
        label: 'Pengeluaran',
        data: expense,
        backgroundColor: `${COLORS.expense}B3`,
      },
    ],
  };
  return (
    <div className="card chart-card">
      <h2>Bulanan</h2>
      <div className="chart-wrapper">
        <Bar data={data} options={commonOptions} />
      </div>
    </div>
  );
}

export function CategoryChart({ transactions }) {
  const { labels, expense } = getCategoryData(transactions);
  const data = {
    labels,
    datasets: [
      {
        label: 'Pengeluaran',
        data: expense,
        backgroundColor: chartPalette,
      },
    ],
  };
  const options = {
    ...commonOptions,
    indexAxis: 'y',
    plugins: {
      ...commonOptions.plugins,
      legend: { display: false },
    },
    scales: {
      x: { beginAtZero: true },
    },
  };
  return (
    <div className="card chart-card">
      <h2>Kategori Pengeluaran</h2>
      <div className="chart-wrapper">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}

export function WeeklyChart({ transactions }) {
  const { labels, income, expense } = getWeeklyData(transactions);
  const data = {
    labels,
    datasets: [
      {
        label: 'Pemasukan',
        data: income,
        borderColor: COLORS.income,
        backgroundColor: `${COLORS.income}33`,
        fill: true,
        tension: 0.3,
      },
      {
        label: 'Pengeluaran',
        data: expense,
        borderColor: COLORS.expense,
        backgroundColor: `${COLORS.expense}33`,
        fill: true,
        tension: 0.3,
      },
    ],
  };
  return (
    <div className="card chart-card">
      <h2>Mingguan</h2>
      <div className="chart-wrapper">
        <Line data={data} options={commonOptions} />
      </div>
    </div>
  );
}

export function DailyChart({ transactions }) {
  const { labels, income, expense } = getDailyData(transactions);
  const data = {
    labels,
    datasets: [
      {
        label: 'Pemasukan',
        data: income,
        borderColor: COLORS.income,
        backgroundColor: COLORS.income,
        pointRadius: 3,
      },
      {
        label: 'Pengeluaran',
        data: expense,
        borderColor: COLORS.expense,
        backgroundColor: COLORS.expense,
        pointRadius: 3,
      },
    ],
  };
  return (
    <div className="card chart-card">
      <h2>Harian</h2>
      <div className="chart-wrapper">
        <Line data={data} options={commonOptions} />
      </div>
    </div>
  );
}
