import { NextRequest, NextResponse } from 'next/server'
import s from '@/lib/store'
import { getOrCreateDemoUser } from '@/lib/auth'
import { uuid, now, todayKey } from '@/lib/util'

export async function POST(req: NextRequest){
  const me = await getOrCreateDemoUser()
  const body = await req.json()
  const text = String(body?.text||'').trim()
  if (!text) return NextResponse.json({ error: 'text is required' }, { status: 400 })
  const postId = uuid()
  s.posts.set(postId, { id: postId, userId: me.id, text, photoUrl: body?.photoUrl, geoHash: undefined, status: 'approved', createdAt: now() })
  // grant transfer permission (24h)
  const expire = Date.now() + 24*60*60*1000
  const dailyMax = me.transferQuotaDaily || 3
  s.users.set(me.id, { ...me, canTransfer: true, transferExpireAt: expire, transferQuotaDaily: dailyMax })
  return NextResponse.json({ postId, canTransfer: true, transferExpireAt: expire, transferQuotaLeft: Math.max(0, (dailyMax-(me.transferUsedToday||0))) })
}
