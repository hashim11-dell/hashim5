// src/app/page.tsx
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Welcome to My Home Page
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Ye mera Next.js 15 ka simple home page hai 🚀
      </p>
      <img
        src="/pic.jpg"
        alt="Sample Picture"
        className="w-64 h-64 rounded-xl shadow-lg"
      />
    </main>
  );
}
