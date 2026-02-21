import Link from 'next/link';
import { Plane, Wallet, Users, TrendingUp } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-orange-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            TravelSplit 🌍
          </h1>
          <p className="text-2xl text-gray-700 mb-8">
            Track expenses, manage assets, split costs with travel partners
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-4 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition"
            >
              Get Started Free
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 bg-white text-teal-600 border-2 border-teal-600 rounded-lg font-semibold hover:bg-teal-50 transition"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <FeatureCard
            icon={<Wallet className="w-12 h-12 text-teal-600" />}
            title="Asset Management"
            description="Track all your money in one place - bank accounts, crypto, cash. Auto-sync with Monobank."
          />
          <FeatureCard
            icon={<TrendingUp className="w-12 h-12 text-orange-600" />}
            title="Smart Expenses"
            description="Auto-import transactions or add manually. Categorize, attach receipts, see spending by country."
          />
          <FeatureCard
            icon={<Users className="w-12 h-12 text-purple-600" />}
            title="Shared Trips"
            description="Travel with friends? Split costs easily. Email invites, flexible splitting, smart settlements."
          />
        </div>

        {/* Use Case */}
        <div className="mt-20 bg-white rounded-2xl p-10 shadow-lg">
          <div className="flex items-start gap-6">
            <Plane className="w-16 h-16 text-teal-600 flex-shrink-0" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Perfect for Travelers
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                Heading to Thailand, Bali, or Europe with your partner or friends?
                TravelSplit helps you:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-teal-600">✓</span>
                  <span>See all your expenses in one timeline (by country, category, date)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600">✓</span>
                  <span>Auto-import from Monobank (Ukraine) - no manual entry</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600">✓</span>
                  <span>Add shared expenses to trips - split equally or custom amounts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600">✓</span>
                  <span>Settle up with optimized suggestions (fewer transactions)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-600">✓</span>
                  <span>Multi-currency support (UAH, USD, EUR, THB, etc.)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">No credit card required • Free to start</p>
          <Link
            href="/signup"
            className="inline-block px-10 py-5 bg-gradient-to-r from-teal-600 to-orange-600 text-white rounded-lg font-bold text-lg hover:shadow-xl transition"
          >
            Start Tracking Now →
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>Built with ❤️ for travelers by Petrulio</p>
          <p className="mt-2 text-sm">
            <a href="https://github.com/nt-petrulio/travelsplit" className="hover:text-teal-600">
              GitHub
            </a>
            {' • '}
            <Link href="/privacy" className="hover:text-teal-600">Privacy</Link>
            {' • '}
            <Link href="/terms" className="hover:text-teal-600">Terms</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
