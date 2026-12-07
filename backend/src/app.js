import { createHmac, randomUUID } from 'node:crypto'
import { cors } from '@elysiajs/cors'
import { Elysia, t } from 'elysia'
import { getApartmentById } from '../../shared/apartments.js'
import { getResidenceDate } from '../../shared/residenceDate.js'

const emailPattern = /^[A-Za-z0-9.!#$%&'*+=?^_`{|}~-]+(?:\.[A-Za-z0-9.!#$%&'*+=?^_`{|}~-]+)*@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,63}$/
const phonePattern = /^[+]?[0-9\s().-]{7,24}$/
const idempotencyPattern = /^[A-Za-z0-9._:-]{16,128}$/
const allowedTimes = new Set(['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'])

function oneLine(value) {
  return Array.from(value, (character) => {
    const code = character.charCodeAt(0)
    return code < 32 || (code >= 127 && code <= 159) ? ' ' : character
  }).join('').replace(/\s+/g, ' ').trim()
}

function validateBooking(body) {
  const booking = {
    fullName: oneLine(body.fullName),
    email: oneLine(body.email).toLowerCase(),
    phone: oneLine(body.phone),
    preferredDate: body.preferredDate,
    preferredTime: body.preferredTime,
    apartmentId: oneLine(body.apartmentId).toUpperCase(),
    message: Array.from(body.message, (character) => {
      const code = character.charCodeAt(0)
      return (code < 32 && code !== 9 && code !== 10 && code !== 13) || (code >= 127 && code <= 159) ? '' : character
    }).join('').trim(),
  }

  if (!booking.fullName || booking.fullName.length > 100) return { error: 'Enter a name between 1 and 100 characters.' }
  if (booking.email.length > 254 || !emailPattern.test(booking.email)) return { error: 'Enter a valid email address.' }
  const phoneDigits = booking.phone.replace(/\D/g, '')
  if (!phonePattern.test(booking.phone) || phoneDigits.length < 7 || phoneDigits.length > 15) return { error: 'Enter a valid phone number.' }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(booking.preferredDate)) return { error: 'Choose a valid preferred date.' }
  const date = new Date(`${booking.preferredDate}T00:00:00.000Z`)
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== booking.preferredDate) return { error: 'Choose a valid preferred date.' }
  if (booking.preferredDate < getResidenceDate()) return { error: 'The preferred date cannot be in the past.' }
  if (!allowedTimes.has(booking.preferredTime)) return { error: 'Choose one of the available viewing times.' }
  if (!booking.message || booking.message.length > 2000) return { error: 'Enter a message between 1 and 2,000 characters.' }

  const apartment = getApartmentById(booking.apartmentId)
  if (!apartment) return { error: 'Choose a valid apartment.' }
  if (apartment.status !== 'Available') return { unavailable: true, error: 'This apartment is currently reserved. Please choose another residence.' }

  return { booking }
}

export function createApp({ store, mailer, hashSecret, allowedOrigins = ['http://localhost:5173'] }) {
  if (!store || !mailer || !hashSecret) throw new Error('A booking store, mailer, and hash secret are required.')

  return new Elysia()
    .use(cors({
      origin: allowedOrigins,
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Idempotency-Key'],
    }))
    .get('/health', () => ({ status: 'ok', smtpConfigured: mailer.isConfigured }))
    .post('/api/bookings', async ({ body, headers, set }) => {
      if (!mailer.isConfigured) {
        set.status = 503
        return { error: 'Booking email is not configured on the server.' }
      }

      const idempotencyKey = headers['idempotency-key']
      if (typeof idempotencyKey !== 'string' || !idempotencyPattern.test(idempotencyKey)) {
        set.status = 400
        return { error: 'A valid Idempotency-Key header is required.' }
      }

      const validation = validateBooking(body)
      if (validation.error) {
        set.status = validation.unavailable ? 409 : 400
        return { error: validation.error }
      }

      const payloadHash = createHmac('sha256', hashSecret).update(JSON.stringify(validation.booking)).digest('hex')
      const reservation = store.reserve(idempotencyKey, payloadHash)
      if (reservation.payload_hash !== payloadHash) {
        set.status = 409
        return { error: 'This request key was already used for different booking details. Please submit again.' }
      }
      if (reservation.status === 'completed') {
        return { message: 'Your viewing request was sent successfully.', requestId: idempotencyKey, replayed: true }
      }
      if (!reservation.isNew) {
        set.status = 409
        return { error: 'This viewing request is already being processed. Please wait before trying again.' }
      }

      try {
        await mailer.sendBooking(validation.booking)
        store.complete(idempotencyKey)
      } catch (error) {
        store.release(idempotencyKey)
        const code = error && typeof error === 'object' && 'code' in error ? error.code : 'delivery-failed'
        console.error('Booking email delivery failed.', code)
        set.status = 502
        return { error: 'We could not deliver your viewing request by email. Please try again later.' }
      }

      set.status = 201
      return { message: 'Your viewing request was sent successfully.', requestId: randomUUID(), replayed: false }
    }, {
      body: t.Object({
        fullName: t.String({ minLength: 1, maxLength: 100 }),
        email: t.String({ minLength: 3, maxLength: 254 }),
        phone: t.String({ minLength: 7, maxLength: 24 }),
        preferredDate: t.String({ minLength: 10, maxLength: 10, pattern: '^\\d{4}-\\d{2}-\\d{2}$' }),
        preferredTime: t.String({ minLength: 5, maxLength: 5, pattern: '^\\d{2}:\\d{2}$' }),
        apartmentId: t.String({ minLength: 7, maxLength: 8 }),
        message: t.String({ minLength: 1, maxLength: 2000 }),
      }),
    })
}
