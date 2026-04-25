import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-xl font-semibold">Hello World</h1>
      <p className="mt-2 space-x-4">
        <Link href="/audio-setup" className="text-blue-600 underline dark:text-blue-400">
          Go to microphone setup
        </Link>
        <Link href="/speaker-test" className="text-blue-600 underline dark:text-blue-400">
          Go to speaker test
        </Link>
      </p>
    </main>
  );
}
