import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-black text-slate-900">
          Match<span className="text-emerald-600">Permuta</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
          <Link href="/">Inicio</Link>
          <Link href="/publicar">Publicar</Link>
          <Link href="/matches">Matches</Link>
        </nav>

        <Link
          href="/publicar"
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
        >
          Crear publicación
        </Link>
      </div>
    </header>
  );
}