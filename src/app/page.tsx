import Link from 'next/link'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export default async function HomePage() {
  const session = await getServerSession(authOptions)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="max-w-md w-full space-y-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Event RSVP Manager
        </h1>
        <p className="text-lg text-gray-600">
          Create events and manage RSVPs with ease
        </p>
        
        <div className="space-y-4">
          {session ? (
            <>
              <Link href="/dashboard" className="btn-primary block">
                Go to Dashboard
              </Link>
              <Link href="/events/create" className="btn-secondary block">
                Create New Event
              </Link>
            </>
          ) : (
            <>
              <Link href="/auth/signin" className="btn-primary block">
                Sign In
              </Link>
              <Link href="/auth/signup" className="btn-secondary block">
                Create Account
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
