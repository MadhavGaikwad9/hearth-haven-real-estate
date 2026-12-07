import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { Database } from 'bun:sqlite'

export function createBookingStore(databasePath) {
  if (databasePath !== ':memory:') {
    mkdirSync(dirname(resolve(databasePath)), { recursive: true })
  }

  const database = new Database(databasePath, { create: true })
  database.exec(`
    CREATE TABLE IF NOT EXISTS booking_requests (
      idempotency_key TEXT PRIMARY KEY,
      payload_hash TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('pending', 'completed')),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `)

  const findRequest = database.query(
    'SELECT payload_hash, status, created_at FROM booking_requests WHERE idempotency_key = ?',
  )
  const insertRequest = database.query(
    'INSERT INTO booking_requests (idempotency_key, payload_hash, status) VALUES (?, ?, ?)',
  )
  const deletePending = database.query(
    "DELETE FROM booking_requests WHERE idempotency_key = ? AND status = 'pending'",
  )
  const completeRequest = database.query(
    "UPDATE booking_requests SET status = 'completed' WHERE idempotency_key = ? AND status = 'pending'",
  )

  const reserveRequest = database.transaction((idempotencyKey, payloadHash) => {
    const existing = findRequest.get(idempotencyKey)
    if (existing) {
      const createdAt = Date.parse(`${existing.created_at.replace(' ', 'T')}Z`)
      const isStale = existing.status === 'pending' && Number.isFinite(createdAt) && Date.now() - createdAt > 300_000
      if (!isStale) return { ...existing, isNew: false }
      deletePending.run(idempotencyKey)
    }
    insertRequest.run(idempotencyKey, payloadHash, 'pending')
    return { payload_hash: payloadHash, status: 'pending', isNew: true }
  })

  return {
    reserve: (idempotencyKey, payloadHash) => reserveRequest(idempotencyKey, payloadHash),
    complete: (idempotencyKey) => completeRequest.run(idempotencyKey),
    release: (idempotencyKey) => deletePending.run(idempotencyKey),
    close: () => database.close(),
  }
}
