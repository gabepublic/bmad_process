"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { SpeakerTest } from "@/components/audio-setup/SpeakerTest";

/**
 * Story 2.2: Speaker / volume test.
 * Play test clip, adjust volume, replay, then continue (Quick Start → config; MyQueue → scenario/settings per 2.3/2.4).
 */
export default function SpeakerTestPage() {
  const router = useRouter();

  const handleConfirm = () => {
    // Quick Start → brief config; MyQueue → scenario/settings (routing per Story 2.3 / 2.4)
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6 dark:bg-slate-950">
      <div className="mx-auto max-w-md">
        <SpeakerTest onConfirm={handleConfirm} confirmLabel="Continue" />
        <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
          <Link href="/audio-setup" className="underline hover:no-underline">
            Back to microphone setup
          </Link>
        </p>
      </div>
    </main>
  );
}
