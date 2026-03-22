import type { SimulatorState } from '@/types'

function utf8ToBase64Url(json: string): string {
  const bytes = new TextEncoder().encode(json)
  let bin = ''
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]!)
  const b64 =
    typeof btoa !== 'undefined'
      ? btoa(bin)
      : Buffer.from(bytes).toString('base64')
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function base64UrlToUtf8(b64url: string): string {
  let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/')
  while (b64.length % 4) b64 += '='
  if (typeof atob !== 'undefined') {
    const bin = atob(b64)
    const bytes = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)!
    return new TextDecoder().decode(bytes)
  }
  return Buffer.from(b64, 'base64').toString('utf8')
}

export function encodeSimulatorState(state: SimulatorState): string {
  return utf8ToBase64Url(JSON.stringify(state))
}

export function decodeSimulatorState(slug: string): SimulatorState | null {
  if (!slug || slug.length > 8000) return null
  try {
    const raw = base64UrlToUtf8(slug)
    const o = JSON.parse(raw) as SimulatorState
    if (!o || typeof o.productName !== 'string' || typeof o.priceUSD !== 'number') return null
    if (o.priceUSD < 0 || o.priceUSD > 50000) return null
    return o
  } catch {
    return null
  }
}
