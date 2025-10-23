import Link from 'next/link'
import { login, signup } from './actions'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>
}) {
  const params = await searchParams
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-12">
        <div className="text-center space-y-4">
          <Link href="/" className="text-2xl font-light text-gray-900 hover:text-gray-600 transition-colors">
            No_Machine
          </Link>
          <h2 className="mt-6 text-xl font-light text-gray-900">
            Ready to set some boundaries?
          </h2>
          <p className="text-sm text-gray-500">
            Sign in to start your boundary-setting journey
          </p>
        </div>

        <form className="space-y-6 border border-gray-200 p-8">
          {params?.message && (
            <div className="border-l-2 border-red-600 pl-3">
              <p className="text-red-600 text-xs">{params.message}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs text-gray-500 mb-2">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="block w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-gray-900"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs text-gray-500 mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="block w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-gray-900"
                placeholder="Your password"
              />
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              formAction={login}
              className="flex-1 border border-gray-900 text-gray-900 px-4 py-2 text-sm hover:bg-gray-900 hover:text-white transition-colors"
            >
              Log in
            </button>
            <button
              formAction={signup}
              className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 text-sm hover:border-gray-900 hover:text-gray-900 transition-colors"
            >
              Sign up
            </button>
          </div>

          <div className="text-center border-t pt-4">
            <p className="text-xs text-gray-400">
              New here? No worries! Just use the same form to create an account.
            </p>
          </div>
        </form>

        <div className="text-center text-xs text-gray-500">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}