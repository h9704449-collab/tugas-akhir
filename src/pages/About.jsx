function About() {
  return (
    <main className="mx-auto min-h-[calc(100svh-72px)] w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all hover:shadow-md">
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 p-6 text-white sm:p-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-100">
            Tentang StudyTrack
          </p>
          <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Belajar lebih teratur, satu tugas setiap kali.
          </h1>
        </div>
        <div className="space-y-4 p-6 text-sm leading-7 text-slate-600 sm:p-9 sm:text-base">
          <p>
          StudyTrack adalah planner belajar sederhana untuk membantu pelajar
          SMA/SMK mencatat tugas, mengingat tenggat waktu, dan menentukan
          prioritas.
          </p>
          <p>
          Tugas disimpan di browser menggunakan localStorage, jadi perubahan
          tetap tersedia saat halaman dibuka kembali di browser yang sama.
          </p>
        </div>
      </article>
    </main>
  )
}

export default About
