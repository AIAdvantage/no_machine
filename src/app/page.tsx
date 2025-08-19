import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            No_Machine
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            From reformed people-pleaser to boundary expert
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            AI-powered tool that helps you set professional boundaries with confidence, humor, 
            and three different scripts you can actually use.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-4xl mb-4">🟢</div>
            <h3 className="text-lg font-semibold mb-2">The Soft No</h3>
            <p className="text-gray-600">Relationship-preserving boundaries that maintain connections while protecting your time.</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-4xl mb-4">🟡</div>
            <h3 className="text-lg font-semibold mb-2">The Clear No</h3>
            <p className="text-gray-600">Professional and direct responses for when you need to be crystal clear.</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-4xl mb-4">🔴</div>
            <h3 className="text-lg font-semibold mb-2">The Wall</h3>
            <p className="text-gray-600">Non-negotiable boundaries for when enough is enough.</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900">
            Ready to stop apologizing to automatic doors?
          </h2>
          <p className="text-gray-600 mb-6">
            Get personalized boundary scripts with humor that dissolves anxiety.
          </p>
          
          <div className="space-y-4">
            <Link 
              href="/login"
              className="w-full bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors inline-block"
            >
              Start Setting Boundaries
            </Link>
            
            <p className="text-sm text-gray-500">
              From a former &apos;yes-aholic&apos;: The discomfort of saying no lasts 5 minutes. The resentment from saying yes lasts weeks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
