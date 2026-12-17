import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validate, example } from './server/domain.mjs'

test('No permite dos entradas con el mismo código QR', () => {
  const datos = {
    events: [{ ...example.events[0], capacity: 2 }],
    tickets: [
      { ...example.tickets[0] },
      { ...example.tickets[0], id: 't2' }
    ]
  }

  assert.equal(validate(datos), 'Hay entradas duplicadas.')
})