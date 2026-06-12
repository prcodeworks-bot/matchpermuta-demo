"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  async function handleLogin() {
    const success = await login(
      email,
      password
    );

    if (!success) {
      alert("Usuario incorrecto");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-8">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Permutando
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full border rounded-xl px-4 py-3 mb-4"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full border rounded-xl px-4 py-3 mb-4"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-emerald-600 text-white py-3 rounded-xl"
        >
          Ingresar
        </button>

        <div className="mt-6 text-sm text-center text-slate-500">
          Demo:
          <br />
          admin@permutando.com
          <br />
          123456
        </div>
      </div>
    </main>
  );
}