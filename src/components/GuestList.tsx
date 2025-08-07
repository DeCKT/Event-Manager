'use client'

interface GuestListProps {
  invitations: any[]
}

export default function GuestList({ invitations }: GuestListProps) {
  // Group invitations by status
  const groupedInvitations = {
    ACCEPTED: invitations.filter(inv => inv.status === 'ACCEPTED'),
    DECLINED: invitations.filter(inv => inv.status === 'DECLINED'),
    PENDING: invitations.filter(inv => inv.status === 'PENDING'),
  }

  return (
    <div className="space-y-6">
      {/* Accepted */}
      <div>
        <h3 className="font-medium text-green-700 mb-2">
          Attending ({groupedInvitations.ACCEPTED.length})
        </h3>
        {groupedInvitations.ACCEPTED.length === 0 ? (
          <p className="text-gray-500 text-sm">No confirmations yet</p>
        ) : (
          <ul className="space-y-1">
            {groupedInvitations.ACCEPTED.map((inv) => (
              <li key={inv.id} className="text-sm">
                {inv.user?.name || inv.email}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Declined */}
      <div>
        <h3 className="font-medium text-red-700 mb-2">
          Not Attending ({groupedInvitations.DECLINED.length})
        </h3>
        {groupedInvitations.DECLINED.length === 0 ? (
          <p className="text-gray-500 text-sm">No declines</p>
        ) : (
          <ul className="space-y-1">
            {groupedInvitations.DECLINED.map((inv) => (
              <li key={inv.id} className="text-sm">
                {inv.user?.name || inv.email}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Pending */}
      <div>
        <h3 className="font-medium text-yellow-700 mb-2">
          Awaiting Response ({groupedInvitations.PENDING.length})
        </h3>
        {groupedInvitations.PENDING.length === 0 ? (
          <p className="text-gray-500 text-sm">Everyone has responded</p>
        ) : (
          <ul className="space-y-1">
            {groupedInvitations.PENDING.map((inv) => (
              <li key={inv.id} className="text-sm">
                {inv.user?.name || inv.email}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
