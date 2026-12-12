import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

function TaskChart({ completed, pending }) {
  const chartData = {
    labels: ['Selesai', 'Belum Selesai'],
    datasets: [
      {
        data: [completed, pending],
        backgroundColor: ['#4f46e5', '#10b981'],
        borderColor: ['#ffffff', '#ffffff'],
        borderWidth: 3,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
    },
  }

  return (
    <section
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:shadow-md sm:p-6"
      aria-label="Grafik status tugas"
    >
      <h2 className="mb-1 text-lg font-bold text-slate-900">Status Tugas</h2>
      {completed === 0 && pending === 0 ? (
        <p className="text-center text-sm text-slate-500">
          Belum ada tugas untuk ditampilkan.
        </p>
      ) : null}
      <div className="mx-auto h-72 max-w-xl sm:h-80">
        <Doughnut data={chartData} options={options} />
      </div>
    </section>
  )
}

export default TaskChart
