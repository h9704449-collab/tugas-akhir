import { Link, useParams } from 'react-router-dom'

function TaskDetail({ tasks }) {
  const { id } = useParams()
  const taskId = Number(id)
  const task = Number.isFinite(taskId)
    ? tasks.find((item) => item.id === taskId)
    : undefined

  if (!task) {
    return (
      <main className="mx-auto min-h-[calc(100svh-72px)] w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm sm:p-10">
          <h1 className="mb-5 text-2xl font-extrabold text-slate-900">
            Tugas dengan ID tersebut tidak ditemukan
          </h1>
          <Link
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:ring-offset-2"
            to="/explore"
          >
            Kembali ke daftar tugas
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="mx-auto min-h-[calc(100svh-72px)] w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <Link
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
        to="/explore"
      >
        ← Kembali ke daftar tugas
      </Link>
      <article
        className={`rounded-2xl border border-slate-200/80 border-l-4 bg-white p-6 shadow-sm sm:p-8 ${
          task.prioritas ? 'border-l-amber-400' : 'border-l-transparent'
        }`}
      >
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
          Detail Tugas
        </p>
        <h1 className="mb-7 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {task.judul}
        </h1>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Mata pelajaran
            </dt>
            <dd className="font-semibold text-slate-900">{task.mapel}</dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Tenggat waktu
            </dt>
            <dd className="font-semibold text-slate-900">
              {task.deadline || 'Belum ditentukan'}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Status pengerjaan
            </dt>
            <dd
              className={`font-semibold ${
                task.selesai ? 'text-emerald-700' : 'text-slate-900'
              }`}
            >
              {task.selesai ? 'Selesai' : 'Belum selesai'}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Prioritas
            </dt>
            <dd
              className={`font-semibold ${
                task.prioritas ? 'text-amber-700' : 'text-slate-900'
              }`}
            >
              {task.prioritas ? 'Prioritas tinggi' : 'Normal'}
            </dd>
          </div>
        </dl>
      </article>
    </main>
  )
}

export default TaskDetail
