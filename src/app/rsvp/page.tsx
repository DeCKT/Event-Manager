'use client'

import { useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { format } from 'date-fns'

export default function RSVPPage() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token')
  const [loading, setLoading] = useState(true)
  const [event, setEvent] = useState<any>(null)
  const [invitation, setInvitation] = useState<any>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (token) {
      fetchInvitation()
    }
  }, [token])

  // Fetch invitation details by token
  const fetchInvitation = async () => {
    try {
      const response = await fetch(`/api/invitations/${token}`)
      if (!response.ok) throw new Error('Invitation not found')
      
      const data = await response.json()
      setInvitation(data.invitation)
      setEvent(data.event)
    } catch (error) {
      setError('Invalid or expired invitation link')
    } finally {
      setLoading(false)
    }
  }

  // Handle RSVP response (accept/decline)
  const handleResponse = async (status: 'ACCEPTED' | 'DECLINED') => {
    setLoading(true)
    try {
      const response = await fetch(`/api/invitations/${token}/respond`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })

      if (!response.ok) throw new Error('Failed to update RSVP')
      
      setSuccess(`You have ${status.toLowerCase()} the invitation!`)
      setInvitation({ ...invitation, status })
    } catch (error) {
      setError('Failed to update your response')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading invitation...</p>
      </div>
    )
  }

  if (error || !event) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <a href="/" className="text-blue-600 hover:underline">
            Go to home page
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-4">You're Invited!</h1>
        
        <div className="space-y-4 mb-6">
          <h2 className="text-xl font-semibold">{event.title}</h2>
          {event.description && (
            <p className="text-gray-600">{event.description}</p>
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
          </div>
        </div>

        {success ? (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            {success}
          </div>
        ) : invitation.status === 'PENDING' ? (
          <div className="space-y-3">
            <p className="text-center text-gray-600 mb-4">
              Will you be attending?
            </p>
            <button
              onClick={() => handleResponse('ACCEPTED')}
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            >
              Yes, I'll be there!
            </button>
            <button
              onClick={() => handleResponse('DECLINED')}
              disabled={loading}
              className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
            >
              Sorry, can't make it
            </button>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-gray-600">
              You have already {invitation.status.toLowerCase()} this invitation.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
