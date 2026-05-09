"use client";

import { useEffect } from "react";
import { useUser, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

const FEATURES = [
  {
    icon: "📁",
    title: "Project Management",
    description:
      "Create and organize projects. Keep all your work structured and under control in one place.",
  },
  {
    icon: "✅",
    title: "Task Tracking",
    description:
      "Break projects into tasks. Move them from Todo → In Progress → Done with a single click.",
  },
  {
    icon: "🔐",
    title: "Role-Based Access",
    description:
      "Admins create and manage. Members view and stay informed. Clear boundaries, zero confusion.",
  },
];

export default function HomePage() {
  const { isSignedIn, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push("/dashboard");
    }
  }, [isLoaded, isSignedIn, router]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 max-w-7xl mx-auto w-full">
        <span className="text-xl font-bold tracking-tight">TaskFlow</span>

        <div>
          {isLoaded && isSignedIn ? (
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/dashboard")}
                className="bg-white text-black px-4 py-2 rounded-xl text-sm font-semibold hover:bg-neutral-200 transition"
              >
                Dashboard
              </button>
              <UserButton />
            </div>
          ) : (
            <SignInButton forceRedirectUrl="/dashboard">
              <button className="border border-neutral-700 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-neutral-800 transition">
                Sign In
              </button>
            </SignInButton>
          )}
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24">
        <div className="inline-flex items-center gap-2 bg-neutral-900 border border-neutral-700 text-neutral-400 text-xs px-3 py-1.5 rounded-full mb-8 tracking-wide uppercase">
          <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
          Minimal Project Management
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight max-w-4xl italic ">
          Manage projects and tasks{" "}
          <span className="text-neutral-400">with clarity.</span>
        </h1>

              <p className="text-neutral-400 text-lg max-w-xl mb-10 italic ">
            A minimal workspace for managing projects, tasks, and team access with clarity.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <SignUpButton forceRedirectUrl="/dashboard">
            <button className="bg-white text-black px-8 py-3 rounded-xl font-semibold text-sm hover:bg-neutral-200 transition">
              Get Started →
            </button>
          </SignUpButton>
        </div>
      </main>

      {/* Features */}
      <section className="max-w-7xl mx-auto w-full px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-600 transition"
            >
              <span className="text-3xl mb-4 block">{feature.icon}</span>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800 py-6 text-center text-neutral-600 text-sm">
        © {new Date().getFullYear()} TaskFlow — Built with Next.js & Clerk
      </footer>

    </div>
  );
}