"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function StudentDashboard() {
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

        if (data.role === "admin") {
          router.push("/admin"); // Admins go to admin dashboard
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
        <h1 className="text-2xl font-bold text-yellow-400">Student Dashboard</h1>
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

      {/* WELCOME */}
      <section className="mb-10 rounded-xl bg-green-900 p-6 shadow">
        <h2 className="text-xl font-semibold">
          Welcome, <span className="text-yellow-400">{user.email}</span>
        </h2>
        <p className="mt-2 text-green-200">
          Access enrollment information, submit concerns, and view announcements.
        </p>
      </section>

      {/* STUDENT ACTIONS */}
      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl bg-green-800 p-6 shadow">
          <h3 className="text-lg font-semibold text-yellow-400">Enrollment Status</h3>
          <p className="mt-3 text-green-200">
            View your current enrollment status and requirements.
          </p>
        </div>

        <div className="rounded-xl bg-green-800 p-6 shadow">
          <h3 className="text-lg font-semibold text-yellow-400">Submit a Concern</h3>
          <p className="mt-3 text-green-200">
            Report enrollment, academic, or technical concerns.
          </p>
          <button
            onClick={() => router.push("/dashboard/concern")}
            className="mt-4 rounded-full bg-yellow-400 px-4 py-2 text-sm font-semibold text-green-900"
          >
            Go to Form
          </button>
        </div>

        <div className="rounded-xl bg-green-800 p-6 shadow">
          <h3 className="text-lg font-semibold text-yellow-400">Announcements</h3>
          <p className="mt-3 text-green-200">
            Stay updated with official school announcements.
          </p>
        </div>
      </section>
    </main>
  );
}
