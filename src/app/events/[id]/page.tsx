import { notFound, redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import InviteForm from '@/components/InviteForm'
import GuestList from '@/components/GuestList'
import { format } from 'date-fns'

interface EventPageProps {
  params: { id: string }
}

export default async function EventPage({ params }: EventPageProps) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.email) {
    redirect('/auth/signin')
  }

  // Fetch event with invitations
  const event = await prisma.event.findUnique({
    where: { id: params.id },
    include: {
      creator: true,
      invitations: {
        include: {
          user: true
        }
      }
    }
  })

  if (!event) {
    notFound()
  }

  // Check if current user is the event creator
  const isCreator = event.creator.email === session.user.email

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
        {event.description && (
          <p className="text-gray-600 mb-4">{event.description}</p>
        )}
        
        <div className="space-y-2 text-sm">
          <p>
            <span className="font-medium">Date:</span>{' '}
            {format(new Date(event.date), 'PPP p')}
          </p>
          {event.location && (
            <p>
              <span className="font-medium">Location:</span> {event.location}
            </p>
          )}
          <p>
            <span className="font-medium">Host:</span> {event.creator.name || event.creator.email}
          </p>
        </div>
      </div>

      {isCreator && (
        <>
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Invite Guests</h2>
            <InviteForm eventId={event.id} />
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Guest List</h2>
            <GuestList invitations={event.invitations} />
          </div>
        </>
      )}
    </div>
  )
}
