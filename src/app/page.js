import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-3xl w-full space-y-12 text-center">
        
        <div className="space-y-4">
          <h1 className="text-4xl font-playfair font-bold text-gray-900">Crystal Seer Design Concepts</h1>
          <p className="text-gray-600 font-inter">Please select a concept below to view the interactive prototype.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 text-left">
          {/* Concept V1 */}
          <Link href="/v1" className="block group">
            <div className="bg-white p-8 rounded-2xl border-2 border-soft-purple-100 hover:border-soft-purple-400 transition-all shadow-sm hover:shadow-xl group-hover:-translate-y-1">
              <h2 className="text-2xl font-playfair font-bold text-soft-purple-800 mb-2">Version 1 Evolution</h2>
              <p className="text-sm font-inter text-gray-600 mb-6">Soft light purple, ethereal celestial theme. Features Playfair Display & Inter typography.</p>
              <span className="inline-block px-4 py-2 bg-soft-purple-50 text-soft-purple-700 font-inter text-sm font-medium rounded-lg group-hover:bg-soft-purple-100 transition-colors">
                View Concept →
              </span>
            </div>
          </Link>

          {/* Concept V3 */}
          <Link href="/v3" className="block group">
            <div className="bg-white p-8 rounded-sm border-2 border-ocean-blue-100 hover:border-ocean-blue-600 transition-all shadow-sm hover:shadow-xl group-hover:-translate-y-1">
              <h2 className="text-2xl font-cormorant font-bold text-ocean-blue-900 mb-2">Version 3 Evolution</h2>
              <p className="text-sm font-lato text-gray-600 mb-6">Rich ocean blue, structured minimal theme. Features Cormorant Garamond & Lato typography.</p>
              <span className="inline-block px-4 py-2 bg-ocean-blue-50 text-ocean-blue-800 font-lato uppercase tracking-wider text-xs font-bold rounded-sm group-hover:bg-ocean-blue-100 transition-colors">
                View Concept →
              </span>
            </div>
          </Link>
        </div>

      </div>
    </div>
  );
}
