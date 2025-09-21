export default function Contact() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 space-y-4 bg-gray-100">
      <h1 className="text-3xl md:text-4xl font-bold text-blue-600">Contact Me</h1>
      <p className="text-gray-700">You can reach me via email:</p>
      <a
        href="mailto:mubasharhassan@example.com"
        className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
      >
        Send Email
      </a>
    </main>
  );
}
