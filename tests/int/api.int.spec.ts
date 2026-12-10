// @vitest-environment node

import { getPayload, Payload } from 'payload'
import config from '@/payload.config'

import { describe, it, beforeAll, afterAll, expect } from 'vitest'
import type { User } from '../../src/payload-types'
import { testUser } from '../helpers/seedUser'

let payload: Payload
let user: User

describe('API', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
    const result = await payload.login({ collection: 'users', data: testUser })

    if (!result.user) {
      throw new Error('Expected the test user to authenticate successfully')
    }

    user = result.user
  })

  afterAll(async () => {
    await payload?.destroy()
  })

  it('fetches users', async () => {
    const users = await payload.find({
      collection: 'users',
      user,
    })
    expect(users).toBeDefined()
  })
})
