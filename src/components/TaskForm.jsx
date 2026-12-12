function TaskForm({
  values,
  errors,
  isEditing,
  onChange,
  onSubmit,
  onCancel,
}) {
  const inputClassName =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'

  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700" htmlFor="task-title">
          Judul tugas
        </label>
      <input
        id="task-title"
        name="judul"
        type="text"
        className={inputClassName}
        value={values.judul}
        onChange={onChange}
        aria-invalid={Boolean(errors.judul)}
        aria-describedby={errors.judul ? 'task-title-error' : undefined}
      />
      {errors.judul ? (
        <p className="text-sm font-medium text-rose-600" id="task-title-error" role="alert">
          {errors.judul}
        </p>
      ) : null}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700" htmlFor="task-subject">
          Mata pelajaran
        </label>
      <input
        id="task-subject"
        name="mapel"
        type="text"
        className={inputClassName}
        value={values.mapel}
        onChange={onChange}
        aria-invalid={Boolean(errors.mapel)}
        aria-describedby={errors.mapel ? 'task-subject-error' : undefined}
      />
      {errors.mapel ? (
        <p className="text-sm font-medium text-rose-600" id="task-subject-error" role="alert">
          {errors.mapel}
        </p>
      ) : null}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700" htmlFor="task-deadline">
          Tenggat waktu
        </label>
      <input
        id="task-deadline"
        name="deadline"
        type="date"
        className={inputClassName}
        value={values.deadline}
        onChange={onChange}
      />
      </div>

      <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700" htmlFor="task-priority">
        <input
          id="task-priority"
          name="prioritas"
          type="checkbox"
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 accent-indigo-600 focus:ring-indigo-500/20"
          checked={values.prioritas}
          onChange={onChange}
        />
        Tandai sebagai prioritas
      </label>

      {isEditing ? (
        <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700" htmlFor="task-completed">
          <input
            id="task-completed"
            name="selesai"
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 accent-indigo-600 focus:ring-indigo-500/20"
            checked={values.selesai}
            onChange={onChange}
          />
          Tandai sebagai selesai
        </label>
      ) : null}

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:ring-offset-2"
          type="submit"
        >
          {isEditing ? 'Simpan Perubahan' : 'Tambah Tugas'}
        </button>
        {isEditing ? (
          <button
            className="inline-flex items-center justify-center rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            type="button"
            onClick={onCancel}
          >
            Batal
          </button>
        ) : null}
      </div>
    </form>
  )
}

export default TaskForm
