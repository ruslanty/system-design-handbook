// Deterministic teaching models. Units and assumptions are documented in the lessons.
export interface CapacityInput { dau:number; requests:number; peakFactor:number; readPercent:number; recordKB:number; days:number; copies:number; payloadKB:number; availability:number }
export interface CacheInput { rps:number; hitPercent:number; enabled:boolean; expired:boolean; hotPercent:number; coalesce:boolean; dbCapacity:number }
export interface ShortenerInput { rps:number; readPercent:number; hitPercent:number; stage:number }
export function capacity(x: CapacityInput) {
 const daily=x.dau*x.requests;
 const average=daily/86400;
 const peak=average*x.peakFactor;
 const writeRatio=1-x.readPercent/100;
 return {daily,average,peak,readPeak:peak*(1-writeRatio),writePeak:peak*writeRatio,storage:daily*writeRatio*x.recordKB*1000*x.days*x.copies/1e9,bandwidth:peak*x.payloadKB*1000*8/1e6,downtime:x.days*86400*(100-x.availability)/100/60};
}
export function cache(x: CacheInput) {
 const hits=x.enabled?Math.round(x.rps*x.hitPercent/100):0;
 const hot=x.enabled&&x.expired?Math.min(hits,Math.round(x.rps*x.hotPercent/100)):0;
 const refill=hot?(x.coalesce?1:hot):0;
 const db=x.rps-hits+refill;
 return {hits:hits-hot,misses:x.rps-hits+hot,waiting:hot-refill,db,load:db/x.dbCapacity,excess:Math.max(0,db-x.dbCapacity)};
}
export function shortener(x: ShortenerInput) {
 const reads=Math.round(x.rps*x.readPercent/100),writes=x.rps-reads;
 const hits=x.stage>=1?Math.round(reads*x.hitPercent/100):0;
 const misses=reads-hits;
 const nodes=x.stage>=2?3:1;
 return {reads,writes,hits,misses,nodes,apiLoad:x.rps/(nodes*500),primary:x.stage===3?writes:writes+misses,replica:x.stage===3?misses:0};
}
