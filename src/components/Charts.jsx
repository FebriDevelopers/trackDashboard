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
import { Bar, Line, Pie } from 'react-chartjs-2';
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
        backgroundColor: 'rgba(34, 197, 94, 0.7)',
      },
      {
        label: 'Pengeluaran',
        data: expense,
        backgroundColor: 'rgba(239, 68, 68, 0.7)',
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
  const { labels, data: values } = getCategoryData(transactions);
  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
        '#22c55e',
        '#ef4444',
        '#3b82f6',
        '#f59e0b',
        '#8b5cf6',
        '#ec4899',
        '#14b8a6',
        '#f97316',
      ],
      },
    ],
  };
  return (
    <div className="card chart-card">
      <h2>Kategori Pengeluaran</h2>
      <div className="chart-wrapper">
        <Pie data={data} options={commonOptions} />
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
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34, 197, 94, 0.2)',
        fill: true,
        tension: 0.3,
      },
      {
        label: 'Pengeluaran',
        data: expense,
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.2)',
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
        borderColor: '#22c55e',
        backgroundColor: '#22c55e',
        pointRadius: 3,
      },
      {
        label: 'Pengeluaran',
        data: expense,
        borderColor: '#ef4444',
        backgroundColor: '#ef4444',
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
