import StatCard from '../components/StatCard.jsx'
import TaskChart from '../components/TaskChart.jsx'
import { BookOpenCheck, CheckCheck, Star } from 'lucide-react'

function Dashboard({ tasks }) {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.selesai).length
  const priorityTasks = tasks.filter((task) => task.prioritas).length
  const pendingTasks = totalTasks - completedTasks

  return (
    <main className="mx-auto min-h-[calc(100svh-72px)] w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <header className="relative mb-7 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 p-6 text-white shadow-md sm:p-8">
        <div className="absolute -right-10 -top-14 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-start justify-between gap-6">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-100">
              StudyTrack
            </p>
            <h1 className="mb-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Dashboard Belajar
            </h1>
            <p className="max-w-xl text-sm text-indigo-100 sm:text-base">
              Atur fokusmu, selesaikan satu tugas setiap kali.
            </p>
          </div>
          <span className="hidden rounded-2xl border border-white/20 bg-white/10 p-4 text-white sm:block">
            <BookOpenCheck size={30} aria-hidden="true" />
          </span>
        </div>
      </header>

      <section
        className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Ringkasan tugas"
      >
        <StatCard label="Total Tugas" value={totalTasks} accent="indigo" icon={BookOpenCheck} />
        <StatCard label="Tugas Selesai" value={completedTasks} accent="emerald" icon={CheckCheck} />
        <StatCard label="Tugas Prioritas" value={priorityTasks} accent="amber" icon={Star} />
      </section>

      <TaskChart completed={completedTasks} pending={pendingTasks} />
    </main>
  )
}

export default Dashboard
