import { useState } from 'react'
import { ClipboardList, Plus } from 'lucide-react'
import TaskCard from '../components/TaskCard.jsx'
import TaskForm from '../components/TaskForm.jsx'

const emptyForm = {
  judul: '',
  mapel: '',
  deadline: '',
  selesai: false,
  prioritas: false,
}

function Manage({ tasks, onAddTask, onUpdateTask, onDeleteTask, onToggleTask }) {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [editingId, setEditingId] = useState(null)

  function handleChange(event) {
    const { name, type, checked, value } = event.target
    setValues((currentValues) => ({
      ...currentValues,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
  }

  function handleEdit(task) {
    setEditingId(task.id)
    setValues({
      judul: task.judul,
      mapel: task.mapel,
      deadline: task.deadline,
      selesai: task.selesai,
      prioritas: task.prioritas,
    })
    setErrors({})
  }

  function resetForm() {
    setValues(emptyForm)
    setErrors({})
    setEditingId(null)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!values.judul.trim()) {
      nextErrors.judul = 'Judul tugas wajib diisi.'
    }
    if (!values.mapel.trim()) {
      nextErrors.mapel = 'Mata pelajaran wajib diisi.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const taskData = {
      ...values,
      judul: values.judul.trim(),
      mapel: values.mapel.trim(),
    }

    if (editingId === null) {
      onAddTask(taskData)
    } else {
      onUpdateTask({ ...taskData, id: editingId })
    }

    resetForm()
  }

  function handleDelete(taskId) {
    const confirmed = window.confirm('Yakin ingin menghapus tugas ini?')
    if (confirmed) {
      onDeleteTask(taskId)
      if (editingId === taskId) {
        resetForm()
      }
    }
  }

  return (
    <main className="mx-auto min-h-[calc(100svh-72px)] w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <header className="mb-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
          Pengelolaan
        </p>
        <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Kelola Tugas
        </h1>
        <p className="text-sm text-slate-500 sm:text-base">
          Tambah, ubah, atau perbarui status tugas belajarmu.
        </p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)]">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:shadow-md sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
              <Plus size={19} aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold text-slate-900">
              {editingId === null ? 'Tambah Tugas' : 'Edit Tugas'}
            </h2>
          </div>
          <TaskForm
            values={values}
            errors={errors}
            isEditing={editingId !== null}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={resetForm}
          />
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:shadow-md sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
              <ClipboardList size={19} aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold text-slate-900">
              Daftar Tugas ({tasks.length})
            </h2>
          </div>
          {tasks.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
              Belum ada tugas. Tambahkan tugas baru.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggle={onToggleTask}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Manage
