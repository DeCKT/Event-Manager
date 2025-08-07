import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import EventCard from '@/components/EventCard'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.email) {
    redirect('/auth/signin')
  }

  // Fetch user's created events
  const events = await prisma.event.findMany({
    where: {
      creator: {
        email: session.user.email
      }
    },
    include: {
      invitations: true
    },
    orderBy: {
      date: 'asc'
    }
  })

  // Fetch user's invitations
  const invitations = await prisma.invitation.findMany({
    where: {
      email: session.user.email
    },
    include: {
      event: true
    }
  })

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Link href="/events/create" className="btn-primary">
          Create Event
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* My Events Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">My Events</h2>
          {events.length === 0 ? (
            <p className="text-gray-500">No events created yet</p>
          ) : (
            <div className="space-y-4">
              {events.map((event) => (
                <EventCard key={event.id} event={event} isCreator={true} />
              ))}
            </div>
          )}
        </div>

        {/* My Invitations Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">My Invitations</h2>
          {invitations.length === 0 ? (
            <p className="text-gray-500">No invitations received</p>
          ) : (
            <div className="space-y-4">
              {invitations.map((invitation) => (
                <EventCard 
                  key={invitation.id} 
                  event={invitation.event} 
                  invitation={invitation}
                  isCreator={false} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
