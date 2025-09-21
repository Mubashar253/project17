import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-600">
        Hi, I'm Malik Mubashar Hassan
      </h1>
      <p className="max-w-2xl text-lg text-gray-700 leading-relaxed">
        A passionate student of Artificial Intelligence and Web Development.
        I enjoy building modern, simple, and responsive websites using
        <span className="font-semibold"> Next.js 15, TypeScript,</span> and
        <span className="font-semibold"> Tailwind CSS</span>. My mission is to
        grow my skills and create impactful projects for the future.
      </p>

      <div className="flex gap-4">
        <Link
          href="/about"
          className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          About Me
        </Link>
        <Link
          href="/contact"
          className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
        >
          Contact
        </Link>
      </div>
    </main>
  );
}
