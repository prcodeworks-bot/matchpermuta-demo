import Link from "next/link";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/mockProducts";

export default function Home() {
  const destacados = products.slice(0, 3);

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              Plataforma inteligente de permutas
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
              Encontrá personas que realmente aceptarían lo que tenés.
            </h1>

            <p className="mt-6 text-lg text-slate-600">
              Publicá tu producto, indicá qué aceptarías a cambio y nuestro
              sistema te muestra posibles coincidencias reales.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/publicar"
                className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow hover:bg-emerald-700"
              >
                Publicar producto
              </Link>

              <Link
                href="/matches"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-100"
              >
                ¿Qué hay para mí?
              </Link>
            </div>
          </div>

          <div className="rounded-[32px] bg-white p-6 shadow-xl">
            <div className="rounded-[24px] bg-gradient-to-br from-emerald-500 to-teal-600 p-8 text-white">
              <h2 className="text-2xl font-bold">Match inteligente</h2>
              <p className="mt-3 text-emerald-50">
                El sistema cruza lo que ofrecés con lo que otros usuarios
                aceptarían como permuta.
              </p>

              <div className="mt-8 rounded-2xl bg-white/15 p-4">
                <p className="text-sm">Ejemplo:</p>
                <p className="mt-2 font-semibold">
                  Ofrecés un auto y aceptás terreno.
                </p>
                <p className="mt-1 font-semibold">
                  Otro usuario ofrece terreno y acepta auto.
                </p>
                <p className="mt-4 rounded-xl bg-white px-4 py-3 text-center font-bold text-emerald-700">
                  MATCH POSIBLE
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-20">
          <h2 className="text-2xl font-bold text-slate-900">
            Publicaciones destacadas
          </h2>
          <p className="mt-2 text-slate-600">
            Ejemplos cargados para mostrar el funcionamiento de la demo.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {destacados.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}