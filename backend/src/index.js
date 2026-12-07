import { createApp } from './app.js'
import { createBookingStore } from './bookingStore.js'
import { createBookingMailer } from './mailer.js'
import { randomBytes } from 'node:crypto'

const port = Number(process.env.PORT || 3001)
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be a valid TCP port.')

const databasePath = process.env.BOOKING_DB_PATH || './data/bookings.sqlite3'
const allowedOrigins = (process.env.FRONTEND_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

const store = createBookingStore(databasePath)
const mailer = createBookingMailer(process.env)
const hashSecret = process.env.BOOKING_HASH_SECRET || process.env.SMTP_PASS || randomBytes(32).toString('hex')
const app = createApp({ store, mailer, hashSecret, allowedOrigins })

app.listen({ hostname: '0.0.0.0', port })
console.log(`Hearth & Haven booking API listening on port ${port}. SMTP configured: ${mailer.isConfigured}.`)
