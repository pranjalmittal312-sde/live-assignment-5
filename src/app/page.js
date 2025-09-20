import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center p-6">
      
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
        RealEstatePro Showcase
      </h1>

      <p className="text-lg text-gray-600 mb-8 max-w-2xl text-center">
        A professional real estate landing page concept showcasing services like lead generation, 
        appointment setting, and off-plan projects. Designed with a modern and clean UI, optimized for mobile and desktop.
      </p>

      <div className="w-full max-w-3xl rounded-xl shadow-lg overflow-hidden mb-8">
        <Image
          src="/creative.png"
          alt="Creative Work Preview"
          width={1200}
          height={800}
          className="w-full h-auto"
        />
      </div>

      <a
        href="/creative.png"
        download
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        View / Download
      </a>
    </div>
  );
}
