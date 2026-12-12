import { useState } from 'react'
import { SearchX } from 'lucide-react'
import TaskCard from '../components/TaskCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import ExampleTasksPanel from '../components/ExampleTasksPanel.jsx'

function Explore({ tasks, onTogglePriority }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const normalizedQuery = query.trim().toLocaleLowerCase()

  const filteredTasks = tasks.filter((task) => {
    const matchesQuery = task.judul.toLocaleLowerCase().includes(normalizedQuery)
    const matchesFilter =
      filter === 'all' ||
      (filter === 'completed' && task.selesai) ||
      (filter === 'pending' && !task.selesai) ||
      (filter === 'priority' && task.prioritas)

    return matchesQuery && matchesFilter
  })

  function resetFilters() {
    setQuery('')
    setFilter('all')
  }

  return (
    <main className="mx-auto min-h-[calc(100svh-72px)] w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <header className="mb-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
          Area Belajar
        </p>
        <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Jelajahi Tugas
        </h1>
        <p className="text-sm text-slate-500 sm:text-base">
          Cari tugas berdasarkan judul atau saring berdasarkan statusnya.
        </p>
      </header>

      <SearchBar
        query={query}
        filter={filter}
        onQueryChange={setQuery}
        onFilterChange={setFilter}
      />

      {filteredTasks.length === 0 ? (
        <section
          className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center"
          aria-live="polite"
        >
          <SearchX className="text-slate-400" size={28} aria-hidden="true" />
          <p className="font-semibold text-slate-700">Belum ada tugas yang sesuai</p>
          <button
            className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            type="button"
            onClick={resetFilters}
          >
            Reset filter
          </button>
        </section>
      ) : (
        <section aria-label="Hasil tugas">
          <p className="mb-3 text-sm font-medium text-slate-500">
            Menampilkan {filteredTasks.length} dari {tasks.length} tugas
          </p>
          <div className="flex flex-col gap-3">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onTogglePriority={onTogglePriority}
                detailPath={`/explore/${task.id}`}
              />
            ))}
          </div>
        </section>
      )}

      <ExampleTasksPanel />
    </main>
  )
}

export default Explore
