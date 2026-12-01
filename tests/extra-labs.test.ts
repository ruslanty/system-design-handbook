import {describe,it,expect} from 'vitest'
import {extraIds,labDefinitions,defaults,evaluateLab} from '../src/extra-labs'
import {handbook} from '../src/handbook'
import {lessons,locales,messages,caseLessons,fundamentalLessons} from '../src/content'
describe('complete handbook',()=>{
 it('has 20 fundamentals and 8 case studies with every locale',()=>{
  expect(fundamentalLessons).toHaveLength(20);expect(caseLessons).toHaveLength(8);expect(new Set(lessons).size).toBe(28)
  for(const locale of locales){
   expect(Object.keys(handbook[locale]).sort()).toEqual([...lessons].sort())
   expect(Object.keys(messages[locale]).sort()).toEqual(Object.keys(messages.en).sort())
   for(const id of lessons){const lesson=handbook[locale][id];expect(lesson.subtitle.trim()).not.toBe('');expect(lesson.intro.trim()).not.toBe('');expect(lesson.sections.length).toBeGreaterThanOrEqual(3);expect(lesson.quizzes).toHaveLength(2);expect(lesson.refs.length).toBeGreaterThan(0);for(const q of lesson.quizzes){expect(q.correct).toBeGreaterThanOrEqual(0);expect(q.correct).toBeLessThan(q.options.length);expect(q.explanation.trim()).not.toBe('')}}
   for(const id of caseLessons)expect(handbook[locale][id].sections.length).toBeGreaterThanOrEqual(7)
  }
 })
 it.each(extraIds)('%s produces finite results at default and control extremes',(id)=>{
  const initial=defaults(id);const variants=[initial]
  for(const control of labDefinitions[id].inputs){for(const value of control.options?.map(o=>o.value)??[control.min!,control.max!])variants.push({...initial,[control.key]:value})}
  for(const p of variants){const r=evaluateLab(id,p);expect(r.rows.length).toBeGreaterThan(0);expect(r.metrics.length).toBeGreaterThan(0);for(const row of r.rows){expect(row.cells.length).toBe(r.columns.length);for(const v of row.cells)if(typeof v==='number')expect(Number.isFinite(v)).toBe(true)}for(const m of r.metrics)if(typeof m.value==='number')expect(Number.isFinite(m.value)).toBe(true)}
 })
 it('conserves queue work',()=>{const p=defaults('message-queues'),r=evaluateLab('message-queues',p);expect(Number(r.metrics[0].value)+Number(r.metrics[1].value)+Number(r.metrics[2].value)).toBe(10*p.in)})
 it('honors shared rate limits',()=>{const p=defaults('rate-limiter-case');expect(evaluateLab('rate-limiter-case',{...p,policy:1}).metrics[0].value).toBe(p.limit);expect(evaluateLab('rate-limiter-case',{...p,policy:0}).metrics[0].value).toBe(p.n)})
 it('preserves funds and deduplicates a payment',()=>{const p=defaults('payment-system');for(const dedupe of [0,1])expect(evaluateLab('payment-system',{...p,dedupe}).metrics[1].value).toBe(0);expect(evaluateLab('payment-system',{...p,dedupe:1}).metrics[0].value).toBe(1)})
 it('avoids conflicting assignments with atomic reservation',()=>{const p=defaults('ride-hailing');expect(evaluateLab('ride-hailing',{...p,atomic:1}).metrics[1].value).toBe(0);expect(evaluateLab('ride-hailing',{...p,atomic:0}).metrics[1].value).toBe(1)})
 it('replays ordered messages without visible duplicates',()=>{const p=defaults('messenger');const r=evaluateLab('messenger',{...p,ordered:1});expect(r.metrics[0].value).toBe('1 → 2 → 3 → 4');expect(r.metrics[1].value).toBe(0)})
 it('isolated replica cannot acknowledge a majority write',()=>{const r=evaluateLab('distributed-systems',{partition:1,w:2,route:1});expect(r.rows.every(x=>x.cells[2]==='v1')).toBe(true)})
 it('ring counts every key',()=>{const r=evaluateLab('consistent-hashing',defaults('consistent-hashing'));expect(r.rows.reduce((n,row)=>n+(row.bar??0),0)).toBe(1000)})
})

describe('case-study localization',()=>{
 const expected={
  ru:['Функциональные требования','Нефункциональные требования','Оценка нагрузки','API и модель данных','Высокоуровневая архитектура','Детальная проработка','Узкие места и масштабирование'],
  lv:['Funkcionālās prasības','Nefunkcionālās prasības','Slodzes novērtēšana','API un datu modelis','Augsta līmeņa arhitektūra','Padziļināta analīze','Ierobežojumi un mērogošana']
 }
 it.each(['ru','lv'] as const)('uses translated headings in all eight %s cases',lang=>{
  for(const id of caseLessons){
   const sections=handbook[lang][id].sections
   expect(sections).toHaveLength(7)
   sections.forEach((s,i)=>{
    const prefix=(i+1)+' · '+expected[lang][i]
    expect(s.title===prefix||(id==='shortener'&&i===5&&s.title.startsWith(prefix+': '))).toBe(true)
   })
  }
 })
 it('translates payment ledger column labels',()=>{
  const columns=evaluateLab('payment-system',defaults('payment-system')).columns
  expect(columns[2]).toEqual(['Debit Δ','Списание Δ','Debets Δ'])
  expect(columns[3]).toEqual(['Credit Δ','Зачисление Δ','Kredīts Δ'])
 })
})
