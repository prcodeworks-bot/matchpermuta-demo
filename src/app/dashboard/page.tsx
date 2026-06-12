"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-slate-100 p-10">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow p-6">

            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">
                  Dashboard
                </h1>

                <p className="mt-2 text-slate-600">
                  Bienvenido {user?.name}
                </p>
              </div>

              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg"
              >
                Cerrar sesión
              </button>
            </div>

          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}