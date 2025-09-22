// src/app/page.tsx

import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-2xl font-bold mb-4">Welcome to Authors and Create page</h1>
      <button className="px-4 py-2 bg-blue-500 text-black rounded hover:bg-blue-600 mb-4">
        <Link href="/authors" className="text-blue-500 underline mb-2">Authors</Link>
      </button>
      <button className="px-4 py-2 bg-blue-500 text-black rounded hover:bg-blue-600 mb-4">
        <Link href="/create" className="text-blue-500 underline">Create</Link>
      </button>
    </main>
  );
}
