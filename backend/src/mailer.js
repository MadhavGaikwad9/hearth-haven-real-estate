import nodemailer from 'nodemailer'

export function createBookingMailer(environment) {
  const host = environment.SMTP_HOST || 'smtp.gmail.com'
  const port = Number(environment.SMTP_PORT || 587)
  const secure = environment.SMTP_SECURE === 'true' || port === 465
  const user = environment.SMTP_USER?.trim()
  const password = environment.SMTP_PASS?.replace(/\s+/g, '')
  const recipient = environment.BOOKING_TO_EMAIL?.trim() || user
  const configured = Boolean(user && password && recipient && Number.isInteger(port) && port > 0 && port < 65536)

  const transporter = configured ? nodemailer.createTransport({
    host,
    port,
    secure,
    connectionTimeout: 30_000,
    greetingTimeout: 30_000,
    socketTimeout: 120_000,
    disableFileAccess: true,
    disableUrlAccess: true,
    auth: { user, pass: password },
  }) : null

  return {
    isConfigured: configured,
    async sendBooking(booking) {
      if (!transporter) throw new Error('Booking email is not configured.')

      const details = [
        `Name: ${booking.fullName}`,
        `Email: ${booking.email}`,
        `Phone: ${booking.phone}`,
        `Apartment: ${booking.apartmentId}`,
        `Preferred date: ${booking.preferredDate}`,
        `Preferred time: ${booking.preferredTime} (America/Los_Angeles)`,
        '',
        'Message:',
        booking.message,
      ].join('\n')

      await transporter.sendMail({
        from: `Hearth & Haven <${user}>`,
        to: recipient,
        replyTo: booking.email,
        subject: `Viewing request — ${booking.apartmentId}`,
        text: details,
      })

      await transporter.sendMail({
        from: `Hearth & Haven <${user}>`,
        to: booking.email,
        subject: 'We received your Hearth & Haven viewing request',
        text: [
          `Hello ${booking.fullName},`,
          '',
          `We received your request to view ${booking.apartmentId} on ${booking.preferredDate} at ${booking.preferredTime} Pacific Time.`,
          'Our team will contact you to confirm the appointment. This message is a request receipt, not a confirmed appointment.',
          '',
          'Warmly,',
          'Hearth & Haven',
        ].join('\n'),
      })
    },
  }
}
