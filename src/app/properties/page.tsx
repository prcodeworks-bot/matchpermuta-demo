"use client";

import { useState } from "react";
import { PROPERTY_TYPES, CITIES } from "@/lib/constants";
import { Property } from "@/types/property";

export default function PropertiesPage() {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [city, setCity] = useState("");

  const [desiredTypes, setDesiredTypes] = useState<string[]>([]);
  const [desiredCities, setDesiredCities] = useState<string[]>([]);

  const [properties, setProperties] = useState<Property[]>([]);

  // 🔹 Toggle tipos deseados
  function toggleType(t: string) {
    if (desiredTypes.includes(t)) {
      setDesiredTypes(desiredTypes.filter((x) => x !== t));
    } else {
      setDesiredTypes([...desiredTypes, t]);
    }
  }

  // 🔹 Toggle ciudades (máx 3)
  function toggleCity(c: string) {
    if (desiredCities.includes(c)) {
      setDesiredCities(desiredCities.filter((x) => x !== c));
    } else {
      if (desiredCities.length >= 3) return;
      setDesiredCities([...desiredCities, c]);
    }
  }

  // 🔹 Guardar propiedad (mock)
  function handleSubmit() {
    if (!title || !type || !city) {
      alert("Completá todos los campos");
      return;
    }

    if (desiredTypes.length === 0) {
      alert("Seleccioná al menos un tipo de permuta");
      return;
    }

    if (desiredCities.length === 0) {
      alert("Debés indicar al menos una ciudad donde aceptar la permuta");
      return;
    }

    const newProperty: Property = {
      id: Date.now(),
      title,
      type,
      city,
      desired_types: desiredTypes,
      desired_cities: desiredCities,
    };

    setProperties([...properties, newProperty]);

    // reset
    setTitle("");
    setType("");
    setCity("");
    setDesiredTypes([]);
    setDesiredCities([]);
  }

  return (
    <div className="p-6 text-black">
      <h1 className="text-2xl font-bold mb-6">Propiedades</h1>

      {/* FORMULARIO */}
      <div className="bg-white p-6 rounded-2xl shadow mb-6">
        <h2 className="text-lg font-bold mb-4">Agregar propiedad</h2>

        <div className="grid grid-cols-2 gap-4">
          {/* Título */}
          <input
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded"
          />

          {/* Tipo */}
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Tipo</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>

          {/* Ciudad */}
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Ciudad</option>
            {CITIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* TIPOS DESEADOS */}
        <div className="mt-6">
          <p className="font-semibold mb-2">
            ¿Qué aceptarías como permuta?
          </p>

          <div className="flex gap-2 flex-wrap">
            {PROPERTY_TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => toggleType(t.value)}
                className={`px-3 py-1 rounded border ${
                  desiredTypes.includes(t.value)
                    ? "bg-blue-600 text-white"
                    : "bg-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* CIUDADES DESEADAS */}
        <div className="mt-6">
          <p className="font-semibold mb-2">
            ¿Dónde aceptarías la permuta? (máx 3)
          </p>

          {/* opciones */}
          <div className="flex gap-2 flex-wrap mb-3">
            {CITIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => toggleCity(c)}
                className={`px-3 py-1 rounded border ${
                  desiredCities.includes(c)
                    ? "bg-green-600 text-white"
                    : "bg-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* seleccionadas */}
          <div className="flex gap-2 flex-wrap">
            {desiredCities.map((c) => (
              <span
                key={c}
                className="bg-green-100 px-3 py-1 rounded text-sm flex items-center gap-2"
              >
                {c}
                <button
                  type="button"
                  onClick={() => toggleCity(c)}
                  className="text-red-500"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 bg-black text-white px-4 py-2 rounded"
        >
          Guardar
        </button>
      </div>

      {/* LISTADO */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-lg font-bold mb-4">Listado</h2>

        {properties.length === 0 && (
          <p className="text-gray-500">No hay propiedades aún</p>
        )}

        {properties.map((p) => (
          <div key={p.id} className="border-b py-3">
            <p>
              <b>{p.title}</b> - {p.type} - {p.city}
            </p>

            <p className="text-sm text-gray-600">
              Permuta por: {p.desired_types.join(", ")}
            </p>

            <p className="text-sm text-gray-600">
              Ciudades: {p.desired_cities.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}