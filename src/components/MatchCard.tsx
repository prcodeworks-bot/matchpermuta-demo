export default function MatchCard({ product, score }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
      <img
        src={product.image}
        alt={product.title}
        className="h-56 w-full object-cover"
      />

      <div className="p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">
            {score}% match
          </span>

          <span className="text-sm font-semibold text-slate-500">
            {product.type}
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-bold text-slate-900">
          {product.title}
        </h3>

        <p className="mt-1 text-slate-500">{product.location}</p>

        <p className="mt-4 text-slate-600">{product.description}</p>

        <div className="mt-5 rounded-2xl bg-slate-50 p-4">
          <p className="text-sm font-bold text-slate-700">
            Este usuario acepta:
          </p>

          <div className="mt-2 flex flex-wrap gap-2">
            {product.accepts.map((item) => (
              <span
                key={item}
                className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <button className="mt-6 w-full rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700">
          Contactar interesado
        </button>
      </div>
    </article>
  );
}