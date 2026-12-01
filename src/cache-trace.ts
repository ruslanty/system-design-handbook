import { cache } from './models'
export const sequences = {
 miss: ['request','lookup','miss','query','fetched','fill','response'],
 hit: ['request','lookup','hit','response'],
} as const
export type TraceMode = keyof typeof sequences
export type TraceEvent = typeof sequences[TraceMode][number]
export function traceState(mode:TraceMode, completed:number) {
 const events:readonly TraceEvent[]=sequences[mode]
 const count=Math.max(0,Math.min(events.length,Math.trunc(completed)))
 const visible=events.slice(0,count)
 const event=visible.at(-1)
 const cached=mode==='hit' || visible.includes('fill')
 const dbQueries=visible.includes('query') ? 1 : 0
 return {event,visible,cached,dbQueries,done:count===events.length,total:events.length}
}
export function burstState(count:number,expired:boolean,coalesce:boolean) {
 const result=cache({rps:count,hitPercent:100,enabled:true,expired,hotPercent:100,coalesce,dbCapacity:100})
 return {queries:result.db,waiting:result.waiting,hits:result.hits,over:result.excess>0}
}
