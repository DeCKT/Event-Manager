import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

interface RouteParams {
  params: { token: string }
}

// Get invitation details by token
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const invitation = await prisma.invitation.findUnique({
      where: { token: params.token },
      include: {
        event: {
          include: {
            creator: true
          }
        }
      }
    })

    if (!invitation) {
      return NextResponse.json(
        { message: 'Invitation not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      invitation,
      event: invitation.event
    })
  } catch (error) {
    console.error('Get invitation error:', error)
    return NextResponse.json(
      { message: 'Failed to fetch invitation' },
      { status: 500 }
    )
  }
}
