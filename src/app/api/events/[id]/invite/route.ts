import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { sendInvitationEmail } from '@/lib/email'

interface RouteParams {
  params: { id: string }
}

// Send invitations for an event
export async function POST(request: Request, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { emails } = await request.json()
    const eventId = params.id

    // Verify event exists and user is creator
    const event = await prisma.event.findFirst({
      where: {
        id: eventId,
        creator: {
          email: session.user.email
        }
      }
    })

    if (!event) {
      return NextResponse.json(
        { message: 'Event not found or unauthorized' },
        { status: 404 }
      )
    }

    // Create invitations for each email
    const invitations = await Promise.all(
      emails.map(async (email: string) => {
        // Check if invitation already exists
        const existing = await prisma.invitation.findUnique({
          where: {
            eventId_email: {
              eventId,
              email
            }
          }
        })

        if (existing) return existing

        // Create new invitation
        const invitation = await prisma.invitation.create({
          data: {
            eventId,
            email,
          }
        })

        // Send invitation email (async, don't await)
        sendInvitationEmail(email, event, invitation.token)

        return invitation
      })
    )

    return NextResponse.json({ invitations })
  } catch (error) {
    console.error('Send invitations error:', error)
    return NextResponse.json(
      { message: 'Failed to send invitations' },
      { status: 500 }
    )
  }
}
