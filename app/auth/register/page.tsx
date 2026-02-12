"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Registration failed");

      router.push("/auth/login");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f2e1c]">
      <form
        onSubmit={handleSubmit}
        className="bg-[#163f27] p-8 rounded-xl shadow-lg w-96 border border-[#d4af37]/20"
      >
        <h1 className="text-3xl font-bold text-[#d4af37] mb-6 text-center">
          SPC Portal Register
        </h1>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
        )}

        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-md bg-[#0f2e1c] text-white border border-[#d4af37]/30"
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-md bg-[#0f2e1c] text-white border border-[#d4af37]/30"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-md bg-[#0f2e1c] text-white border border-[#d4af37]/30"
        />

        <select
          name="role"
          onChange={handleChange}
          className="w-full p-3 mb-6 rounded-md bg-[#0f2e1c] text-white border border-[#d4af37]/30"
        >
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <button
          disabled={loading}
          className="w-full bg-[#d4af37] text-black font-semibold p-3 rounded-md hover:bg-yellow-400 transition"
        >
          {loading ? "Creating..." : "Register"}
        </button>
      </form>
    </div>
  );
}
