import {describe,it,expect} from 'vitest'
import {traceState,burstState} from '../src/cache-trace'
describe('cache workbench',()=>{
 it('starts empty and queries the database before filling',()=>{
  expect(traceState('miss',0)).toMatchObject({cached:false,dbQueries:0,done:false})
  expect(traceState('miss',4)).toMatchObject({cached:false,dbQueries:1})
  expect(traceState('miss',6)).toMatchObject({cached:true,dbQueries:1})
  expect(traceState('miss',7)).toMatchObject({cached:true,done:true,event:'response'})
 })
 it('a prewarmed cache never reads the database',()=>{for(let i=0;i<=4;i++)expect(traceState('hit',i)).toMatchObject({cached:true,dbQueries:0})})
 it('bounds the timeline',()=>{expect(traceState('miss',-1).visible).toHaveLength(0);expect(traceState('hit',20).visible).toHaveLength(4)})
 it('models simultaneous refills and coalescing',()=>{
  expect(burstState(500,false,false)).toEqual({queries:0,waiting:0,hits:500,over:false})
  expect(burstState(500,true,false)).toEqual({queries:500,waiting:0,hits:0,over:true})
  expect(burstState(500,true,true)).toEqual({queries:1,waiting:499,hits:0,over:false})
 })
})
