"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import VideoCard from "@/components/VideoCard";

export default function Home() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#07090e] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Hero Section: before -> after city street as background */}
      <section
        className="nn-hero relative overflow-hidden pt-16 pb-24 md:pt-28 md:pb-40 bg-slate-900 bg-cover bg-center"
        style={{ backgroundImage: "url(/hero-bg.webp)" }}
      >
        <video
          className="nn-herovid absolute inset-0 h-full w-full object-cover"
          src="/hero-bg.mp4"
          poster="/hero-bg.webp"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Dark overlay keeps white text readable on both the gloomy and the sunny side */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/55 to-slate-950/85" />
        {/* Left = problems (red tint), right = solved (green tint) */}
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-rose-900/35 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-emerald-700/25 to-transparent pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="nn-rise inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-semibold text-white mb-8">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            The city&apos;s eyes, powered by citizens
          </div>

          <h1 className="nn-rise-2 text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-5xl mx-auto leading-[1.15] drop-shadow-[0_4px_14px_rgba(0,0,0,0.6)]">
            <span className="text-rose-300">Spot the problem.</span>{" "}
            <span className="text-emerald-300">See it solved.</span>
          </h1>

          <p className="nn-rise-3 mt-6 text-lg sm:text-xl text-slate-100 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
            Report a pothole, garbage or a broken light in 30 seconds. We find the category, send it to the right officer, and you track it until it is fixed.
          </p>

          <div className="nn-rise-3 mt-10 flex flex-wrap items-center justify-center gap-4">
            {!user ? (
              <>
                <Link href="/register" className="nn-pulse rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-3.5 shadow-lg hover:-translate-y-0.5 transition duration-200 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                  Report an Issue
                </Link>
                <Link href="/login" className="rounded-xl border border-white/60 bg-white/15 backdrop-blur-md hover:bg-white/25 text-white font-semibold px-8 py-3.5 hover:-translate-y-0.5 transition duration-200">
                  Login
                </Link>
              </>
            ) : (
              <>
                <Link href={user.role === "citizen" ? "/complaints/new" : "/dashboard"} className="nn-pulse rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-3.5 shadow-lg hover:-translate-y-0.5 transition duration-200 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                  {user.role === "citizen" ? "Report New Issue" : "Open Control Center"}
                </Link>
                <Link href="/dashboard" className="rounded-xl border border-white/60 bg-white/15 backdrop-blur-md hover:bg-white/25 text-white font-semibold px-8 py-3.5 hover:-translate-y-0.5 transition duration-200">
                  Go to Dashboard
                </Link>
              </>
            )}
          </div>

          {/* How it works: 3 simple steps */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto text-left">
            {[
              ["1", "Report", "Add a photo and location"],
              ["2", "Dispatch", "Sent to the right officer automatically"],
              ["3", "Resolved", "Track the status and get notified"],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-2xl border border-white/25 bg-slate-900/50 backdrop-blur-md p-5 hover:bg-slate-900/65 hover:-translate-y-1 transition duration-200">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 font-bold">{n}</span>
                  <span className="text-lg font-bold text-white">{t}</span>
                </div>
                <p className="mt-2 text-sm text-slate-200">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="py-20 border-t border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest font-bold text-sky-600 dark:text-sky-400">Intelligent Architecture</h2>
            <p className="mt-3 text-3xl sm:text-4xl font-extrabold">Next-Gen Civic Infrastructure</p>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Designed for city councils, civic engineers, and active citizens working together.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-8 shadow-sm hover:border-sky-500/50 hover:shadow-md transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400 mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">AI Complaint Classification</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                Advanced AI inspects titles, descriptions, and uploaded photos to automatically categorize issues, evaluate hazard severity, and flag duplicate submissions.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-8 shadow-sm hover:border-indigo-500/50 hover:shadow-md transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Precision Geo-Spatial Map</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                Integrated OpenStreetMap & Leaflet geolocation pinpoints civic issues on interactive ward maps, enabling field officers to reach sites rapidly.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-8 shadow-sm hover:border-amber-500/50 hover:shadow-md transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 mb-6">
                <span className="text-2xl">🗄️</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Built-in Database</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                Embedded SQLite database with secure hashed passwords and role-based access for citizens, officers and admins — runs offline with zero cloud setup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories: one looping before/after video per problem */}
      <section className="py-20 border-t border-slate-200 dark:border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold">Problems we help you fix</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm">Every report goes straight to the right department. Here is what &quot;solved&quot; looks like.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Potholes & Road Damage", file: "pothole", dept: "Roads Department" },
              { name: "Garbage", file: "garbage", dept: "Sanitation Department" },
              { name: "Streetlights", file: "streetlight", dept: "Electrical Department" },
              { name: "Water Leakage", file: "water-leakage", dept: "Water Department" },
              { name: "Drainage", file: "drainage", dept: "Drainage Department" },
              { name: "Traffic Signals", file: "traffic-signal", dept: "Traffic Department" },
            ].map((c) => (
              <VideoCard key={c.file} {...c} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-10 bg-white/70 dark:bg-slate-950/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            © {new Date().getFullYear()} NagarNetra. Built with Next.js, SQLite and Tailwind CSS.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-slate-900 dark:hover:text-white transition">Citizen Portal</Link>
            <Link href="/admin/dashboard" className="hover:text-slate-900 dark:hover:text-white transition">Municipal Admin</Link>
            <Link href="/admin/analytics" className="hover:text-slate-900 dark:hover:text-white transition">City Analytics</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}