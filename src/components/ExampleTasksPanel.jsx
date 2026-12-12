import { useEffect, useState } from 'react'

const EXAMPLE_TASKS_URL =
  'https://jsonplaceholder.typicode.com/users/1/todos?_limit=5'
const LOAD_ERROR =
  'Gagal memuat data dari API. Tugas lokal tetap dapat dikelola.'

function ExampleTasksPanel() {
  const [examples, setExamples] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadExamples() {
      try {
        const response = await fetch(EXAMPLE_TASKS_URL, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request contoh tugas gagal: ${response.status}`)
        }

        const result = await response.json()
        if (!Array.isArray(result)) {
          throw new Error('Respons contoh tugas bukan daftar.')
        }

        setExamples(result)
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        console.error('Gagal mengambil contoh tugas dari API.', error)
        setHasError(true)
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadExamples()

    return () => controller.abort()
  }, [])

  return (
    <section
      className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:shadow-md sm:p-6"
      aria-labelledby="example-panel-title"
    >
      <h2 className="mb-4 text-lg font-bold text-slate-900" id="example-panel-title">
        Inspirasi dari Contoh Tugas
      </h2>
      {isLoading ? (
        <p className="text-sm text-slate-500" role="status">
          Memuat contoh tugas...
        </p>
      ) : null}
      {hasError ? (
        <p className="rounded-xl bg-rose-50 p-4 text-sm font-medium text-rose-700" role="alert">
          {LOAD_ERROR}
        </p>
      ) : null}
      {!isLoading && !hasError ? (
        examples.length > 0 ? (
          <ul className="divide-y divide-slate-100">
            {examples.map((example) => (
              <li className="flex items-center justify-between gap-4 py-3" key={example.id}>
                <span className="text-sm font-medium text-slate-700">{example.title}</span>
                <span
                  className={
                    example.completed
                      ? 'rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700'
                      : 'rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600'
                  }
                >
                  {example.completed ? 'Selesai' : 'Belum selesai'}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-500">Belum ada contoh tugas dari API.</p>
        )
      ) : null}
    </section>
  )
}

export default ExampleTasksPanel
