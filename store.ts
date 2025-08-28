/**
 * Very basic in-memory store. This resets on server restart.
 * Replace with Supabase/Firebase for production.
 */
export type User = {
  id: string
  displayName?: string
  canTransfer: boolean
  transferExpireAt?: number // ms epoch
  transferQuotaDaily: number
  transferUsedToday: number
  lastTransferReset: string // yyyy-mm-dd
}

export type Card = {
  id: string
  serial: string
  rank: 'bronze'|'silver'|'gold'
  hops: number
  ownerUserId: string
  shareCount: number
  donationTier?: 'none'|'supporter'|'patron'|'angel'
}

export type Post = {
  id: string
  userId: string
  text: string
  photoUrl?: string
  geoHash?: string
  status: 'pending'|'approved'|'rejected'
  createdAt: number
}

export type Transfer = {
  id: string
  cardId: string
  fromUserId: string
  toUserId: string
  via: 'qr'
  locGeohash?: string
  createdAt: number
}

export type TransferToken = {
  id: string
  token: string
  cardId: string
  fromUserId: string
  expireAt: number
  used: boolean
  createdAt: number
}

const s = {
  users: new Map<string, User>(),
  cards: new Map<string, Card>(),
  posts: new Map<string, Post>(),
  transfers: new Map<string, Transfer>(),
  tokens: new Map<string, TransferToken>(),
}

export default s
