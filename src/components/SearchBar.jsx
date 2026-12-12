function SearchBar({ query, filter, onQueryChange, onFilterChange }) {
  return (
    <div className="grid gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:grid-cols-[1fr_240px] sm:p-5">
      <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700" htmlFor="task-search">
        <span>Cari judul tugas</span>
        <input
          id="task-search"
          type="search"
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Contoh: React"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700" htmlFor="task-filter">
        <span>Filter tugas</span>
        <select
          id="task-filter"
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          value={filter}
          onChange={(event) => onFilterChange(event.target.value)}
        >
          <option value="all">Semua</option>
          <option value="completed">Selesai</option>
          <option value="pending">Belum Selesai</option>
          <option value="priority">Prioritas</option>
        </select>
      </label>
    </div>
  )
}

export default SearchBar
