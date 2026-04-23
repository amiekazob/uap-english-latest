import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-7xl font-bold text-blue-900 opacity-20">404</h1>
        <h2 className="mt-4 text-3xl font-bold text-gray-900">Page Not Found</h2>
        <p className="mt-3 text-gray-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link href="/" className="rounded-md bg-blue-900 px-5 py-2 text-white hover:bg-blue-800">
            Go Home
          </Link>
          <Link href="/faculty" className="rounded-md border border-blue-900 px-5 py-2 text-blue-900 hover:bg-blue-50">
            Browse Faculty
          </Link>
        </div>
      </div>
    </div>
  )
}
