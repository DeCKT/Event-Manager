import nodemailer from 'nodemailer'

// Create email transporter (configure with your email service)
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST,
  port: Number(process.env.EMAIL_SERVER_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
})

// Send invitation email
export async function sendInvitationEmail(
  to: string,
  event: any,
  token: string
) {
  const rsvpUrl = `${process.env.NEXTAUTH_URL}/rsvp?token=${token}`

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    subject: `You're invited to ${event.title}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #333;">You're Invited!</h1>
        <h2 style="color: #555;">${event.title}</h2>
        
        ${event.description ? `<p>${event.description}</p>` : ''}
        
        <p><strong>Date:</strong> ${new Date(event.date).toLocaleString()}</p>
        ${event.location ? `<p><strong>Location:</strong> ${event.location}</p>` : ''}
        
        <div style="margin: 30px 0;">
          <a href="${rsvpUrl}" style="background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
            RSVP Now
          </a>
        </div>
        
        <p style="color: #666; font-size: 14px;">
          Or copy this link: ${rsvpUrl}
        </p>
      </div>
    `,
  }

  try {
    await transporter.sendMail(mailOptions)
    console.log('Invitation email sent to:', to)
  } catch (error) {
    console.error('Failed to send email:', error)
    // Don't throw error to prevent blocking invitation creation
  }
}
