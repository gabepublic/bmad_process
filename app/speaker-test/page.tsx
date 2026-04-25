"use client";

import Link from "next/link";
import { SpeakerTest } from "@/components/audio-setup/SpeakerTest";

/**
 * Story 2.2: Speaker / volume test.
 * Play test clip, adjust volume, replay (Quick Start → config; MyQueue → scenario/settings per 2.3/2.4).
 */
export default function SpeakerTestPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-6 dark:bg-slate-950">
      <div className="mx-auto max-w-md">
        <SpeakerTest />
        <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="underline hover:no-underline">
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
