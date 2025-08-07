'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface InviteFormProps {
  eventId: string
}

export default function InviteForm({ eventId }: InviteFormProps) {
  const router = useRouter()
  const [emails, setEmails] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  // Send invitations to multiple emails
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    // Parse emails (comma or newline separated)
    const emailList = emails
      .split(/[,\n]/)
      .map(email => email.trim())
      .filter(email => email.length > 0)

    try {
      const response = await fetch(`/api/events/${eventId}/invite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emails: emailList }),
      })

      if (!response.ok) throw new Error('Failed to send invitations')
      
      setMessage(`Invitations sent to ${emailList.length} email(s)`)
      setEmails('')
      router.refresh()
    } catch (error) {
      setMessage('Failed to send invitations')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="emails" className="block text-sm font-medium mb-1">
          Email addresses (comma or newline separated)
        </label>
        <textarea
          id="emails"
          value={emails}
          onChange={(e) => setEmails(e.target.value)}
          rows={3}
          className="w-full rounded-md border border-gray-300 px-3 py-2"
          placeholder="john@example.com, jane@example.com"
        />
      </div>

      {message && (
        <div className={`mb-4 p-2 rounded ${
          message.includes('Failed') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
        }`}>
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={loading || !emails.trim()}
        className="btn-primary"
      >
        {loading ? 'Sending...' : 'Send Invitations'}
      </button>
    </form>
  )
}
