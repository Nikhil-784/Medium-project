import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

export function getPrisma(connectionString: string) {
  const isLocalAiven = connectionString.includes('aivencloud.com')
  const cleanUrl = connectionString.split('?')[0]

  const pool = new Pool({
    connectionString: cleanUrl,
    ...(isLocalAiven ? { ssl: { rejectUnauthorized: false } } : {}),
  })

  const adapter = new PrismaPg(pool)
  return new PrismaClient({ adapter })
}
