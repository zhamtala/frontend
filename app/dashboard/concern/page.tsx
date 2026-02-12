"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SubmitConcern() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: any) {
    e.preventDefault();

    const concerns = JSON.parse(
      localStorage.getItem("concerns") || "[]"
    );

    concerns.push({
      id: crypto.randomUUID(),
      title,
      message,
      status: "Pending",
      date: new Date().toISOString(),
    });

    localStorage.setItem("concerns", JSON.stringify(concerns));
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-green-950 text-white p-6">
      <h1 className="text-2xl font-bold text-yellow-400 mb-6">
        Submit a Concern
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl space-y-4 rounded-xl bg-green-900 p-6 shadow"
      >
        <input
          placeholder="Concern Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full rounded bg-green-800 px-4 py-2 text-white outline-none"
        />

        <textarea
          placeholder="Describe your concern..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={5}
          className="w-full rounded bg-green-800 px-4 py-2 text-white outline-none"
        />

        <button className="rounded-full bg-yellow-400 px-6 py-2 font-semibold text-green-900 hover:bg-yellow-300">
          Submit
        </button>
      </form>
    </main>
  );
}
