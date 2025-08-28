import { cookies } from 'next/headers'
import s from './store'
import { uuid, todayKey, now } from './util'

export async function getOrCreateDemoUser() {
  const jar = await cookies()
  let uid = jar.get('uid')?.value
  if (!uid) {
    uid = uuid()
    jar.set('uid', uid, { httpOnly: false, sameSite: 'lax', path: '/' })
  }
  let user = s.users.get(uid)
  if (!user) {
    user = {
      id: uid,
      canTransfer: false,
      transferExpireAt: undefined,
      transferQuotaDaily: 3,
      transferUsedToday: 0,
      lastTransferReset: todayKey(),
    }
    s.users.set(uid, user)
    // give user a starter card
    const cardId = uuid()
    s.cards.set(cardId, {
      id: cardId, serial: Math.random().toString(36).slice(2,8).toUpperCase(),
      rank: 'bronze', hops: 0, ownerUserId: uid, shareCount: 0, donationTier: 'none'
    })
  } else {
    // daily reset
    if (user.lastTransferReset !== todayKey()) {
      user.transferUsedToday = 0
      user.lastTransferReset = todayKey()
      s.users.set(uid, user)
    }
  }
  return user
}
