import { describe, expect, it } from 'vitest'
import { capacity, cache, shortener } from '../src/models'
const c={dau:86400,requests:10,peakFactor:3,readPercent:90,recordKB:2,days:30,copies:2,payloadKB:5,availability:99.9}
const k={rps:10000,hitPercent:90,enabled:true,expired:false,hotPercent:30,coalesce:false,dbCapacity:2000}
const s={rps:1200,readPercent:90,hitPercent:90,stage:3}
describe('capacity',()=>{
 it('computes average, peak and read/write traffic',()=>{ const r=capacity(c); expect(r.average).toBe(10); expect(r.peak).toBe(30); expect(r.readPeak).toBeCloseTo(27); expect(r.writePeak).toBeCloseTo(3) })
 it('uses decimal storage and total payload',()=>{ const r=capacity(c); expect(r.storage).toBeCloseTo(10.368); expect(r.bandwidth).toBeCloseTo(1.2) })
 it('uses a time-based downtime budget',()=>expect(capacity(c).downtime).toBeCloseTo(43.2))
 it('supports zero traffic and 100% availability',()=>{ const r=capacity({...c,dau:0,availability:100}); expect(r.storage).toBe(0); expect(r.downtime).toBe(0) })
})
describe('cache',()=>{
 it('conserves requests under normal traffic',()=>{ const r=cache(k); expect(r.hits+r.misses).toBe(k.rps); expect(r.db).toBe(1000) })
 it('shows a stampede and overload',()=>{ const r=cache({...k,expired:true}); expect(r.db).toBe(4000); expect(r.excess).toBe(2000) })
 it('coalesces requests for one hot key',()=>{ const r=cache({...k,expired:true,coalesce:true}); expect(r.db).toBe(1001); expect(r.waiting).toBe(2999); expect(r.hits+r.misses).toBe(k.rps) })
 it('ignores expiry when disabled',()=>expect(cache({...k,enabled:false,expired:true,coalesce:true}).db).toBe(10000))
 it('does not refill when there are no hits',()=>expect(cache({...k,hitPercent:0,expired:true,coalesce:true}).waiting).toBe(0))
})
describe('shortener',()=>{
 it('starts with one application and primary',()=>{ const r=shortener({...s,stage:0}); expect(r.primary).toBe(1200); expect(r.nodes).toBe(1) })
 it('routes read misses to a replica, writes to primary',()=>{ const r=shortener(s); expect(r.primary).toBe(120); expect(r.replica).toBe(108); expect(r.hits+r.primary+r.replica).toBe(s.rps) })
 it('never sends writes to the cache or replica',()=>{ const r=shortener({...s,readPercent:0}); expect(r.hits).toBe(0); expect(r.replica).toBe(0); expect(r.primary).toBe(s.rps) })
})
