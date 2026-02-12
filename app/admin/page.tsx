"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("http://localhost:5000/api/user/me", {
          credentials: "include",
        });

        if (!res.ok) {
          router.push("/auth/login");
          return;
        }

        const data = await res.json();

        if (data.role !== "admin") {
          router.push("/dashboard"); // Non-admins go to student dashboard
          return;
        }

        setUser(data);
        setLoading(false);
      } catch {
        router.push("/auth/login");
      }
    }

    fetchUser();
  }, [router]);

  if (loading) return null;

  return (
    <main className="min-h-screen bg-green-950 text-white p-6">
      {/* HEADER */}
      <header className="mb-10 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-yellow-400">Admin Dashboard</h1>
        <button
          onClick={async () => {
            await fetch("http://localhost:5000/api/auth/logout", {
              method: "POST",
              credentials: "include",
            });
            router.push("/");
          }}
          className="text-sm text-green-300 hover:text-yellow-400"
        >
          Logout
        </button>
      </header>

      {/* ADMIN INFO */}
      <section className="mb-10 rounded-xl bg-green-900 p-6 shadow">
        <h2 className="text-xl font-semibold">Administrator Access</h2>
        <p className="mt-2 text-green-200">
          Manage users, approve access, and oversee concerns.
        </p>
      </section>

      {/* Placeholder for future admin actions */}
      <section className="rounded-xl bg-green-800 p-6 shadow">
        <h3 className="text-lg font-semibold text-yellow-400 mb-4">
          Admin Actions
        </h3>
        <p className="text-green-200">
          This section will include user management, reports, and approvals.
        </p>
      </section>
    </main>
  );
}
