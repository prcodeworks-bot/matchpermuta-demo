export default function ProductCard({ product }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
      <img
        src={product.image}
        alt={product.title}
        className="h-52 w-full object-cover"
      />

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {product.category}
          </span>

          <span className="text-sm font-bold text-emerald-600">
            {product.value}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-slate-900">
          {product.title}
        </h3>

        <p className="mt-2 text-sm text-slate-500">{product.location}</p>

        <p className="mt-4 line-clamp-2 text-sm text-slate-600">
          {product.description}
        </p>

        <div className="mt-5">
          <p className="text-xs font-bold uppercase text-slate-400">
            Acepta permutar por:
          </p>

          <div className="mt-2 flex flex-wrap gap-2">
            {product.accepts.map((item) => (
              <span
                key={item}
                className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}