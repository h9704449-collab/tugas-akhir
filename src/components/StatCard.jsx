const accentStyles = {
  indigo: 'bg-indigo-50 text-indigo-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  amber: 'bg-amber-50 text-amber-600',
}

function StatCard({ label, value, accent, icon: Icon }) {
  return (
    <article className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <strong className="mt-3 block text-3xl font-extrabold tracking-tight text-slate-900">
            {value}
          </strong>
        </div>
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accentStyles[accent]}`}
        >
          <Icon size={22} aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}

export default StatCard
