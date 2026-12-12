import { Link } from 'react-router-dom'
import { Check, Circle, Pencil, Star, Trash2 } from 'lucide-react'

function TaskCard({
  task,
  onEdit,
  onDelete,
  onToggle,
  onTogglePriority,
  detailPath,
}) {
  return (
    <article
      className={`flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/80 border-l-4 bg-white p-5 shadow-sm transition-all hover:shadow-md sm:flex-row sm:items-center ${
        task.prioritas ? 'border-l-amber-400' : 'border-l-transparent'
      }`}
    >
      <div className="min-w-0">
        <h3 className="mb-2 text-base font-bold text-slate-900">
          {detailPath ? (
            <Link
              className="transition-colors hover:text-indigo-700"
              to={detailPath}
            >
              {task.judul}
            </Link>
          ) : (
            task.judul
          )}
        </h3>
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            {task.mapel}
          </span>
          {task.deadline ? (
            <span className="text-xs text-slate-500">Tenggat {task.deadline}</span>
          ) : null}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              task.selesai
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {task.selesai ? 'Selesai' : 'Belum selesai'}
          </span>
          {task.prioritas ? (
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
              Prioritas
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {onTogglePriority ? (
          <button
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
              task.prioritas
                ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
            type="button"
            aria-pressed={task.prioritas}
            onClick={() => onTogglePriority(task.id)}
          >
            <Star size={15} fill={task.prioritas ? 'currentColor' : 'none'} aria-hidden="true" />
            {task.prioritas ? '★ Prioritas' : '☆ Tandai prioritas'}
          </button>
        ) : null}
        {onToggle ? (
          <button
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            type="button"
            onClick={() => onToggle(task.id)}
          >
            {task.selesai ? <Circle size={15} aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}
            {task.selesai ? 'Tandai belum selesai' : 'Tandai selesai'}
          </button>
        ) : null}
        {onEdit ? (
          <button
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            type="button"
            onClick={() => onEdit(task)}
          >
            <Pencil size={15} aria-hidden="true" />
            Edit
          </button>
        ) : null}
        {onDelete ? (
          <button
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
            type="button"
            onClick={() => onDelete(task.id)}
          >
            <Trash2 size={15} aria-hidden="true" />
            Hapus
          </button>
        ) : null}
      </div>
    </article>
  )
}

export default TaskCard
