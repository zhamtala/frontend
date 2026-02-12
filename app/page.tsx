"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-green-950 text-white">

      {/* HERO */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl text-4xl md:text-5xl font-extrabold leading-tight"
        >
          San Pablo Colleges
          <span className="block text-yellow-400 mt-2">
            Digital Support & Student Portal
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 max-w-2xl text-lg text-green-200"
        >
          A centralized platform designed to support enrollment, communication,
          and digital services for students, parents, personnel, and future SPCians.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/auth/login"
            className="rounded-full bg-yellow-400 px-8 py-3 font-semibold text-green-900 hover:bg-yellow-300 transition"
          >
            Login to Portal
          </Link>

          <Link
            href="/auth/register"
            className="rounded-full border border-yellow-400 px-8 py-3 font-semibold text-yellow-400 hover:bg-yellow-400 hover:text-green-900 transition"
          >
            Register
          </Link>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="bg-green-900 py-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="text-3xl font-bold text-yellow-400">
            About the Portal
          </h2>
          <p className="mt-6 text-green-200 text-lg">
            This project serves as a digital support system for San Pablo Colleges,
            aiming to streamline school concerns such as enrollment inquiries,
            announcements, and communication between the institution and its community.
          </p>
        </motion.div>
      </section>

      {/* ADMISSIONS */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-3">
          {[
            {
              title: "Enrollment Assistance",
              desc: "Guidance for new and returning students regarding enrollment requirements and procedures.",
            },
            {
              title: "Parent & Student Verification",
              desc: "Secure access using student identification to ensure proper information visibility.",
            },
            {
              title: "Administrative Oversight",
              desc: "Role-based access for personnel and administrators to manage concerns efficiently.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="rounded-xl bg-green-800 p-8 shadow-lg"
            >
              <h3 className="text-xl font-semibold text-yellow-400">
                {item.title}
              </h3>
              <p className="mt-4 text-green-200">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-green-900 py-24 px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold text-yellow-400">
            Contact & Support
          </h2>
          <p className="mt-6 text-green-200 text-lg">
            For enrollment concerns, technical support, or general inquiries,
            this portal will serve as a primary communication channel between
            San Pablo Colleges and its community.
          </p>
          <p className="mt-4 text-green-300 text-sm">
            Office hours and contact forms will be integrated in future updates.
          </p>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-green-800 py-6 text-center text-sm text-green-300">
        © {new Date().getFullYear()} San Pablo Colleges · Digital Support Portal
      </footer>
    </main>
  );
}
