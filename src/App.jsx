import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import {
  BookOpenCheck,
  LayoutDashboard,
  ListTodo,
  NotebookPen,
  Info,
} from 'lucide-react'
import initialTasks from './data/initialTasks.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import Dashboard from './pages/Dashboard.jsx'
import Explore from './pages/Explore.jsx'
import Manage from './pages/Manage.jsx'
import About from './pages/About.jsx'
import TaskDetail from './pages/TaskDetail.jsx'

const isTaskList = (value) =>
  Array.isArray(value) &&
  value.every(
    (task) =>
      task !== null &&
      typeof task === 'object' &&
      Number.isFinite(task.id) &&
      typeof task.judul === 'string' &&
      task.judul.trim() !== '' &&
      typeof task.mapel === 'string' &&
      task.mapel.trim() !== '' &&
      typeof task.deadline === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(task.deadline) &&
      typeof task.selesai === 'boolean' &&
      typeof task.prioritas === 'boolean',
  )

function NotFound() {
  return (
    <main className="mx-auto min-h-[calc(100svh-72px)] w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm sm:p-10">
        <h1 className="mb-5 text-2xl font-extrabold text-slate-900">
          Halaman tidak ditemukan
        </h1>
        <NavLink
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:ring-offset-2"
          to="/"
        >
          Kembali ke Dashboard
        </NavLink>
      </section>
    </main>
  )
}

function AppContent() {
  const [tasks, setTasks] = useLocalStorage(
    'studytrack_tasks',
    initialTasks,
    isTaskList,
  )

  function addTask(taskData) {
    const newTask = { ...taskData, id: Date.now() }
    setTasks((currentTasks) => [...currentTasks, newTask])
  }

  function updateTask(updatedTask) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      ),
    )
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, selesai: !task.selesai } : task,
      ),
    )
  }

  function togglePriority(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, prioritas: !task.prioritas }
          : task,
      ),
    )
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
          aria-label="Navigasi utama"
        >
          <NavLink
            className="flex shrink-0 items-center gap-3 rounded-xl text-slate-900 no-underline"
            to="/"
            end
          >
            <span className="rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 p-2 text-white shadow-sm">
              <BookOpenCheck size={21} aria-hidden="true" />
            </span>
            <span className="text-lg font-extrabold tracking-tight sm:text-xl">
              StudyTrack
            </span>
          </NavLink>
          <div className="flex items-center gap-1 overflow-x-auto">
            <NavLink
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm transition-colors sm:px-4 ${
                  isActive
                    ? 'bg-indigo-50 font-semibold text-indigo-700'
                    : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
              to="/"
              end
            >
              <LayoutDashboard size={17} aria-hidden="true" />
              <span className="hidden sm:inline">Dashboard</span>
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm transition-colors sm:px-4 ${
                  isActive
                    ? 'bg-indigo-50 font-semibold text-indigo-700'
                    : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
              to="/explore"
            >
              <ListTodo size={17} aria-hidden="true" />
              <span className="hidden sm:inline">Jelajahi</span>
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm transition-colors sm:px-4 ${
                  isActive
                    ? 'bg-indigo-50 font-semibold text-indigo-700'
                    : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
              to="/manage"
            >
              <NotebookPen size={17} aria-hidden="true" />
              <span className="hidden sm:inline">Kelola</span>
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm transition-colors sm:px-4 ${
                  isActive
                    ? 'bg-indigo-50 font-semibold text-indigo-700'
                    : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
              to="/about"
            >
              <Info size={17} aria-hidden="true" />
              <span className="hidden sm:inline">Tentang</span>
            </NavLink>
          </div>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Dashboard tasks={tasks} />} />
        <Route
          path="/explore"
          element={
            <Explore tasks={tasks} onTogglePriority={togglePriority} />
          }
        />
        <Route
          path="/explore/:id"
          element={<TaskDetail tasks={tasks} />}
        />
        <Route path="/about" element={<About />} />
        <Route
          path="/manage"
          element={
            <Manage
              tasks={tasks}
              onAddTask={addTask}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
              onToggleTask={toggleTask}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
