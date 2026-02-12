"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        credentials: "include", // IMPORTANT for cookies
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("LOGIN RESPONSE:", data);

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Redirect based on role
      if (data.role === "admin") {
        console.log("Redirecting to admin...");
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f2e1c]">
      <form
        onSubmit={handleLogin}
        className="bg-[#163f27] p-8 rounded-xl shadow-lg w-96 border border-[#d4af37]/20"
      >
        <h1 className="text-3xl font-bold text-[#d4af37] mb-6 text-center">
          SPC Portal Login
        </h1>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
        )}

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-md bg-[#0f2e1c] text-white border border-[#d4af37]/30 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full p-3 mb-6 rounded-md bg-[#0f2e1c] text-white border border-[#d4af37]/30 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
        />

        <button
          disabled={loading}
          className="w-full bg-[#d4af37] text-black font-semibold p-3 rounded-md hover:bg-yellow-400 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
