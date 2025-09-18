// src/app/about/page.tsx

export default function About() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-3xl bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
          About Us
        </h1>
        <p className="text-gray-600 leading-relaxed mb-4">
          Welcome to our website! 👋  
          We are passionate about building modern and scalable web applications
          using the latest technologies like Next.js, React, and Tailwind CSS.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          Our mission is to deliver high-quality, user-friendly, and responsive
          web solutions that make life easier and businesses more successful.
        </p>
        <p className="text-gray-600 leading-relaxed">
          If you want to know more about our work or collaborate, feel free to
          connect with us through the contact page. 🚀
        </p>
      </div>
    </div>
  );
}
