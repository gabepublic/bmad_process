"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

// Dynamically import MicrophoneSetup with SSR disabled to prevent hydration issues
const MicrophoneSetup = dynamic(
  () => import("@/components/audio-setup/MicrophoneSetup").then((mod) => ({ default: mod.MicrophoneSetup })),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Microphone setup</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">Loading...</p>
      </div>
    ),
  }
);

/**
 * Story 2.1: Audio setup step — mic permission and level.
 */
export default function AudioSetupPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-6 dark:bg-slate-950">
      <div className="mx-auto max-w-md">
        <MicrophoneSetup />
        <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="underline hover:no-underline">
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
