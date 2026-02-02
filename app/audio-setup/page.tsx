"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { MicrophoneSetup } from "@/components/audio-setup/MicrophoneSetup";

/**
 * Story 2.1: Audio setup step — mic permission and level.
 * Proceed goes to speaker test (Story 2.2).
 */
export default function AudioSetupPage() {
  const router = useRouter();

  const handleProceed = () => {
    router.push("/audio-setup/speaker-test");
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6 dark:bg-slate-950">
      <div className="mx-auto max-w-md">
        <MicrophoneSetup
          onProceed={handleProceed}
          proceedLabel="Continue to speaker test"
          allowProceedWithoutMic
        />
        <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="underline hover:no-underline">
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
