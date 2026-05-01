import Header from "@/components/Header";

export default function PublicarPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <section className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Crear publicación
          </h1>
          <p className="mt-2 text-slate-600">
            En esta demo el formulario es visual. En la versión real guardará la
            publicación en la base de datos.
          </p>
        </div>

        <form className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="font-semibold text-slate-700">
                Título del producto
              </label>
              <input
                placeholder="Ej: Ford Fiesta 2015"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700">Categoría</label>
              <select className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500">
                <option>Vehículo</option>
                <option>Inmueble</option>
                <option>Moto</option>
                <option>Electrónica</option>
                <option>Otro</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700">
                Valor estimado
              </label>
              <input
                placeholder="Ej: USD 10.000"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700">Ubicación</label>
              <input
                placeholder="Ej: Córdoba Capital"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="font-semibold text-slate-700">Descripción</label>
            <textarea
              rows="4"
              placeholder="Describí estado, condiciones, detalles importantes..."
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
            />
          </div>

          <div className="mt-6">
            <label className="font-semibold text-slate-700">
              ¿Qué aceptarías como permuta?
            </label>
            <input
              placeholder="Ej: Terreno, auto, departamento, moto + dinero..."
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
            />
            <p className="mt-2 text-sm text-slate-500">
              Este campo será clave para que el algoritmo encuentre coincidencias.
            </p>
          </div>

          <div className="mt-6">
            <label className="font-semibold text-slate-700">
              Foto del producto
            </label>
            <div className="mt-2 flex h-40 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-500">
              Subir imagen
            </div>
          </div>

          <button
            type="button"
            className="mt-8 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            Publicar demo
          </button>
        </form>
      </section>
    </main>
  );
}