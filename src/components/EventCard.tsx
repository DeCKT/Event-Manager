'use client'

import Link from 'next/link'
import { format } from 'date-fns'

interface EventCardProps {
  event: any
  invitation?: any
  isCreator: boolean
}

export default function EventCard({ event, invitation, isCreator }: EventCardProps) {
  // Calculate RSVP statistics for creator view
  const getStats = () => {
    if (!isCreator || !event.invitations) return null

    const accepted = event.invitations.filter((inv: any) => inv.status === 'ACCEPTED').length
    const declined = event.invitations.filter((inv: any) => inv.status === 'DECLINED').length
    const pending = event.invitations.filter((inv: any) => inv.status === 'PENDING').length

    return { accepted, declined, pending, total: event.invitations.length }
  }

  const stats = getStats()

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
      <p className="text-sm text-gray-600 mb-2">
        {format(new Date(event.date), 'PPP p')}
      </p>
      {event.location && (
        <p className="text-sm text-gray-600 mb-2">{event.location}</p>
      )}

      {/* Show stats for creator */}
      {isCreator && stats && (
        <div className="flex gap-4 text-sm mb-3">
          <span className="text-green-600">✓ {stats.accepted}</span>
          <span className="text-red-600">✗ {stats.declined}</span>
          <span className="text-yellow-600">? {stats.pending}</span>
        </div>
      )}

      {/* Show RSVP status for invitee */}
      {!isCreator && invitation && (
        <div className="mb-3">
          <span className={`text-sm px-2 py-1 rounded ${
            invitation.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' :
            invitation.status === 'DECLINED' ? 'bg-red-100 text-red-800' :
            'bg-yellow-100 text-yellow-800'
          }`}>
            {invitation.status}
          </span>
        </div>
      )}

      <Link 
        href={isCreator ? `/events/${event.id}` : `/rsvp?token=${invitation?.token}`}
        className="text-blue-600 hover:underline text-sm"
      >
        {isCreator ? 'Manage Event' : 'View Details'}
      </Link>
    </div>
  )
}
