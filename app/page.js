// import { Main } from "next/document";
import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-purple-100">
     <section className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to URL Shortener</h1>
          <p className="text-lg text-gray-600 mb-8">
            Shorten your long URLs with ease and share them with the world.
          </p>
          <div className="flex gap-3 justify-center">
            <a
            href="/genrate"
            className="bg-purple-500 text-white px-6 py-3 rounded-md font-bold hover:bg-purple-600 transition duration-300"
          >
            Get Started
          </a>
          <a
            href={process.env.NEXT_PUBLIC_GITHUB_URL}
            className="bg-purple-500 text-white px-6 py-3 rounded-md font-bold hover:bg-purple-600 transition duration-300"
           target="_blank" rel="noopener noreferrer"
          >
           Github
          </a>
          </div>
        </div>
      </section>  
    </main>
  );
}
