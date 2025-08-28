export const now = () => Date.now()
export const todayKey = () => new Date().toISOString().slice(0,10)
export const uuid = () => crypto.randomUUID()
export const randToken = (len=32) => Buffer.from(crypto.getRandomValues(new Uint8Array(len))).toString('base64url')
export const geohashStub = () => undefined // Implement if needed

export function thresholdRank(hops:number): 'bronze'|'silver'|'gold' {
  if (hops >= 25) return 'gold'
  if (hops >= 10) return 'silver'
  return 'bronze'
}
