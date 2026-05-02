"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { PROPERTY_TYPES, CITIES } from "@/lib/constants";

export default function PublicarPage() {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [city, setCity] = useState("");

  // 🔹 autocomplete ubicación
  const [cityInput, setCityInput] = useState("");
  const [showCitySuggestions, setShowCitySuggestions] = useState(false);

  // 🔹 permuta
  const [desiredTypes, setDesiredTypes] = useState<string[]>([]);
  const [desiredCities, setDesiredCities] = useState<string[]>([]);
  const [citySearch, setCitySearch] = useState("");

  // 🔹 filtros
  const filteredCities = CITIES.filter((c) =>
    c.toLowerCase().includes(cityInput.toLowerCase())
  );

  function toggleType(t: string) {
    if (desiredTypes.includes(t)) {
      setDesiredTypes(desiredTypes.filter((x) => x !== t));
    } else {
      setDesiredTypes([...desiredTypes, t]);
    }
  }

  function toggleCity(c: string) {
    if (desiredCities.includes(c)) {
      setDesiredCities(desiredCities.filter((x) => x !== c));
    } else {
      if (desiredCities.length >= 3) return;
      setDesiredCities([...desiredCities, c]);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <Header />

      <section className="mx-auto max-w-3xl px-6 py-10">
        {/* Título */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Publicar propiedad
          </h1>
          <p className="text-slate-600 mt-2">
            Cargá tu propiedad y definí qué tipo de permuta estás buscando.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white p-6 rounded-2xl shadow-md">

          {/* DATOS PRINCIPALES */}
          <div className="grid gap-4 md:grid-cols-2">

            {/* Título */}
            <div>
              <label className="font-semibold text-slate-700">
                Título
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej: Casa en Córdoba"
                className="mt-2 w-full border rounded-xl px-4 py-2"
              />
            </div>

            {/* Tipo */}
            <div>
              <label className="font-semibold text-slate-700">
                Tipo
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="mt-2 w-full border rounded-xl px-4 py-2"
              >
                <option value="">Seleccionar</option>
                {PROPERTY_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            {/* UBICACIÓN CON AUTOCOMPLETE */}
            <div className="relative md:col-span-2">
              <label className="font-semibold text-slate-700">
                Ubicación
              </label>

              <input
                value={cityInput}
                onChange={(e) => {
                  setCityInput(e.target.value);
                  setShowCitySuggestions(true);
                }}
                placeholder="Ej: Córdoba, Rosario..."
                className="mt-2 w-full border rounded-xl px-4 py-2"
              />

              {showCitySuggestions && cityInput && (
                <div className="absolute z-10 w-full border rounded-xl mt-1 bg-white shadow max-h-40 overflow-y-auto">
                  {filteredCities.map((c) => (
                    <div
                      key={c}
                      onClick={() => {
                        setCity(c);
                        setCityInput(c);
                        setShowCitySuggestions(false);
                      }}
                      className="px-4 py-2 hover:bg-slate-100 cursor-pointer"
                    >
                      {c}
                    </div>
                  ))}

                  {!CITIES.includes(cityInput) && (
                    <div
                      onClick={() => {
                        setCity(cityInput);
                        setShowCitySuggestions(false);
                      }}
                      className="px-4 py-2 text-blue-600 cursor-pointer"
                    >
                      Usar "{cityInput}"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* PERMUTA TIPOS */}
          <div className="mt-8">
            <h2 className="font-bold text-lg text-slate-800 mb-3">
              ¿Qué aceptás como permuta?
            </h2>

            <div className="flex flex-wrap gap-2">
              {PROPERTY_TYPES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => toggleType(t.value)}
                  className={`px-3 py-1 rounded-full border ${
                    desiredTypes.includes(t.value)
                      ? "bg-emerald-600 text-white"
                      : "bg-white text-slate-700"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* PERMUTA CIUDADES */}
          <div className="mt-8">
            <h2 className="font-bold text-lg text-slate-800 mb-3">
              ¿Dónde aceptás la permuta? (máx 3)
            </h2>

            <input
              value={citySearch}
              onChange={(e) => setCitySearch(e.target.value)}
              placeholder="Escribí una ciudad..."
              className="w-full border rounded-xl px-4 py-2 mb-3"
            />

            <div className="flex flex-wrap gap-2">
              {CITIES.filter((c) =>
                c.toLowerCase().includes(citySearch.toLowerCase())
              ).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggleCity(c)}
                  className={`px-3 py-1 rounded-full border ${
                    desiredCities.includes(c)
                      ? "bg-blue-600 text-white"
                      : "bg-white"
                  }`}
                >
                  {c}
                </button>
              ))}

              {citySearch &&
                !CITIES.includes(citySearch) &&
                desiredCities.length < 3 && (
                  <button
                    type="button"
                    onClick={() => toggleCity(citySearch)}
                    className="px-3 py-1 rounded-full border bg-green-100"
                  >
                    + {citySearch}
                  </button>
                )}
            </div>

            {/* seleccionadas */}
            <div className="mt-3 flex flex-wrap gap-2">
              {desiredCities.map((c) => (
                <span
                  key={c}
                  className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {c}
                  <button onClick={() => toggleCity(c)}>✕</button>
                </span>
              ))}
            </div>
          </div>

          {/* BOTÓN */}
          <button className="mt-8 w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700">
            Publicar
          </button>
        </div>
      </section>
    </main>
  );
}