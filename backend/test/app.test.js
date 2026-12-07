import { describe, expect, test } from 'bun:test'
import { createApp } from '../src/app.js'
import { createBookingStore } from '../src/bookingStore.js'

function createTestDependencies({ isConfigured = true, sendBooking = async () => {} } = {}) {
  const entries = new Map()
  const store = {
    reserve(key, hash) {
      const existing = entries.get(key)
      if (existing) return { ...existing, isNew: false }
      const reservation = { payload_hash: hash, status: 'pending', isNew: true }
      entries.set(key, reservation)
      return reservation
    },
    complete(key) {
      entries.get(key).status = 'completed'
    },
    release(key) {
      entries.delete(key)
    },
  }
  const mailer = { isConfigured, sendBooking }
  return { store, mailer, hashSecret: 'test-only-idempotency-key' }
}

function validPayload(overrides = {}) {
  const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)
  return {
    fullName: 'Alex Morgan',
    email: 'alex@example.com',
    phone: '+1 (323) 555-0148',
    preferredDate: tomorrow,
    preferredTime: '10:00',
    apartmentId: 'H-01-01',
    message: 'I would like to see the apartment.',
    ...overrides,
  }
}

function bookingRequest(payload, key = 'request-key-000001') {
  return new Request('http://localhost/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify(payload),
  })
}

describe('booking API', () => {
  test('sends a valid booking through the mailer and returns a receipt', async () => {
    const sent = []
    const app = createApp({ ...createTestDependencies({ sendBooking: async (booking) => sent.push(booking) }) })
    const response = await app.handle(bookingRequest(validPayload()))
    const result = await response.json()

    expect(response.status).toBe(201)
    expect(result.replayed).toBe(false)
    expect(sent).toHaveLength(1)
    expect(sent[0].email).toBe('alex@example.com')
  })

  test('replays completed idempotency keys without sending duplicate email', async () => {
    let sendCount = 0
    const app = createApp({ ...createTestDependencies({ sendBooking: async () => { sendCount += 1 } }) })
    const request = bookingRequest(validPayload())
    const first = await app.handle(request)
    const second = await app.handle(bookingRequest(validPayload()))

    expect(first.status).toBe(201)
    expect(second.status).toBe(200)
    expect((await second.json()).replayed).toBe(true)
    expect(sendCount).toBe(1)
  })

  test('rejects reusing a request key for different booking details', async () => {
    let sendCount = 0
    const app = createApp({ ...createTestDependencies({ sendBooking: async () => { sendCount += 1 } }) })
    await app.handle(bookingRequest(validPayload()))
    const response = await app.handle(bookingRequest(validPayload({ email: 'different@example.com' })))

    expect(response.status).toBe(409)
    expect(sendCount).toBe(1)
  })

  test('rejects invalid dates, reserved apartments, and unconfigured email', async () => {
    const app = createApp({ ...createTestDependencies() })
    const pastDate = await app.handle(bookingRequest(validPayload({ preferredDate: '2000-01-01' }), 'request-key-date-001'))
    const reservedApartment = await app.handle(bookingRequest(validPayload({ apartmentId: 'H-05-02' }), 'request-key-unit-001'))
    const invalidEmail = await app.handle(bookingRequest(validPayload({ email: '<alex>@example.com' }), 'request-key-email-001'))
    const unconfiguredApp = createApp({ ...createTestDependencies({ isConfigured: false }) })
    const unavailableMail = await unconfiguredApp.handle(bookingRequest(validPayload(), 'request-key-mail-0001'))

    expect(pastDate.status).toBe(400)
    expect(reservedApartment.status).toBe(409)
    expect(invalidEmail.status).toBe(400)
    expect(unavailableMail.status).toBe(503)
  })
})

test('SQLite booking store retains completed idempotency keys', () => {
  const store = createBookingStore(':memory:')
  try {
    const first = store.reserve('sqlite-test-key-0001', 'payload-hash')
    store.complete('sqlite-test-key-0001')
    const replay = store.reserve('sqlite-test-key-0001', 'payload-hash')

    expect(first.isNew).toBe(true)
    expect(replay.isNew).toBe(false)
    expect(replay.status).toBe('completed')
  } finally {
    store.close()
  }
})
