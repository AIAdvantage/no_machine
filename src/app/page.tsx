import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-3xl mx-auto text-center space-y-16">
        {/* Hero Section */}
        <div className="space-y-6">
          <h1 className="text-5xl font-light text-gray-900 tracking-tight">
            No_Machine
          </h1>
          <p className="text-lg text-gray-600">
            From reformed people-pleaser to boundary expert
          </p>
          <p className="text-base text-gray-500 max-w-xl mx-auto">
            AI-powered tool that helps you set professional boundaries with confidence and clarity.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-12 py-8">
          <div className="space-y-3">
            <div className="text-2xl">🟢</div>
            <h3 className="text-sm font-medium">The Soft No</h3>
            <p className="text-sm text-gray-500">Relationship-preserving boundaries</p>
          </div>

          <div className="space-y-3">
            <div className="text-2xl">🟡</div>
            <h3 className="text-sm font-medium">The Clear No</h3>
            <p className="text-sm text-gray-500">Professional and direct responses</p>
          </div>

          <div className="space-y-3">
            <div className="text-2xl">🔴</div>
            <h3 className="text-sm font-medium">The Wall</h3>
            <p className="text-sm text-gray-500">Non-negotiable boundaries</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="border-t pt-12 space-y-6">
          <h2 className="text-xl font-light text-gray-900">
            Ready to stop apologizing to automatic doors?
          </h2>

          <Link
            href="/login"
            className="inline-block border border-gray-900 text-gray-900 px-8 py-2 text-sm hover:bg-gray-900 hover:text-white transition-colors"
          >
            Start Setting Boundaries
          </Link>

          <p className="text-xs text-gray-400 max-w-md mx-auto">
            The discomfort of saying no lasts 5 minutes. The resentment from saying yes lasts weeks.
          </p>
        </div>
      </div>
    </div>
  );
}
