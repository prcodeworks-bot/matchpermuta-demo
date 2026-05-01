import Header from "@/components/Header";
import MatchCard from "@/components/MatchCard";
import { products } from "@/data/mockProducts";

export default function MatchesPage() {
  const myPublication = {
    title: "Ford Fiesta 2015",
    accepts: ["Terreno", "Departamento"],
  };

  const matches = [
    {
      product: products[1],
      score: 96,
      reason:
        "Este usuario ofrece un terreno y acepta vehículos como parte de pago.",
    },
    {
      product: products[2],
      score: 78,
      reason:
        "Este usuario ofrece un departamento y acepta vehículo + dinero.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-700 p-8 text-white">
          <p className="text-sm font-semibold text-emerald-300">
            Búsqueda personalizada
          </p>

          <h1 className="mt-3 text-3xl font-bold">
            ¿Qué hay para mí?
          </h1>

          <p className="mt-3 max-w-2xl text-slate-300">
            Basándonos en tu publicación:{" "}
            <strong>{myPublication.title}</strong>, encontramos usuarios que
            podrían aceptar lo que ofrecés y que además ofrecen algo compatible
            con tus intereses.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {myPublication.accepts.map((item) => (
              <span
                key={item}
                className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold"
              >
                Buscás: {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {matches.map((match) => (
            <div key={match.product.id}>
              <MatchCard product={match.product} score={match.score} />

              <div className="mt-3 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800">
                <strong>Motivo del match:</strong> {match.reason}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}