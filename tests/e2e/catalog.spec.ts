import {test,expect} from '@playwright/test'
import {lessons,locales,messages} from '../../src/content'
import {isExtra} from '../../src/extra-labs'
for(const language of locales){
 test('complete catalog and responsive lessons: '+language,async({page})=>{
  test.setTimeout(120000)
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message))
  await page.setViewportSize({width:390,height:844})
  await page.goto('./');await page.locator('#locale').selectOption(language)
  await expect(page.locator('.chapter-entry')).toHaveCount(28)
  await page.locator('#lesson-search').fill('replication');await expect(page.locator('.chapter-entry:visible')).toHaveCount(1)
  await page.locator('#lesson-search').fill('');await expect(page.locator('.chapter-entry:visible')).toHaveCount(28)
  for(const id of lessons){
   await page.goto('./#/'+id)
   await expect(page.getByRole('heading',{level:1})).toHaveText(id==='cache'?messages[language].chapterTitle:messages[language][id])
   await expect(page.locator('.question')).toHaveCount(2)
   expect(await page.locator('.references li').count()).toBeGreaterThan(0)
   if(isExtra(id)){
    const output=page.getByTestId('experiment-output');await expect(output).toBeVisible()
    const before=await output.innerText()
    const control=page.locator('.experiment-controls input[type=range],.experiment-controls select').first()
    if(await control.evaluate(e=>e.tagName)==='SELECT'){
     const options=await control.locator('option').evaluateAll(options=>options.map(o=>(o as HTMLOptionElement).value));const current=await control.inputValue()
     await control.selectOption(options.find(value=>value!==current)!)
    }else{
     const current=await control.inputValue();const min=await control.getAttribute('min');const max=await control.getAttribute('max');await control.fill(current===min?max!:min!)
    }
    await expect.poll(()=>output.innerText()).not.toBe(before)
    await page.locator('.experiment-header button').click()
    await expect.poll(()=>output.innerText()).toBe(before)
   }
   for(const theme of ['light','dark']){
    if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-button').click()
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
   }
  }
  expect(errors).toEqual([])
 })
}
test('desktop captures from the complete handbook',async({page})=>{
 await page.setViewportSize({width:1440,height:900})
 await page.goto('./');await page.screenshot({path:'test-results/contents.png'})
 for(const id of ['consistent-hashing','message-queues','ride-hailing','payment-system']){
  await page.goto('./#/'+id);await expect(page.getByTestId('experiment-output')).toBeVisible();await page.screenshot({path:'test-results/'+id+'.png'})
 }
})

test('readable diagrams and compact learning layout',async({page})=>{
 for(const width of [390,768,1440]){
  await page.setViewportSize({width,height:900})
  for(const lang of locales){
   await page.goto('./#/shortener')
   await page.locator('#locale').selectOption(lang)
   for(let stage=0;stage<4;stage++){
    await page.locator('.stage-tabs button').nth(stage).click()
    const size=await page.locator('.diagram-responsive svg:visible').evaluate(el=>{
     const svg=el as SVGSVGElement
     return Math.min(...Array.from(svg.querySelectorAll('text')).filter(t=>t.getBoundingClientRect().width>0).map(t=>parseFloat(getComputedStyle(t).fontSize)*Math.abs(t.getScreenCTM()!.a)))
    })
    expect(size).toBeGreaterThanOrEqual(12)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
   }
   await page.goto('./#/cache')
   await page.locator('.stages button').nth(3).click()
   const font=await page.locator('.diagram-responsive svg:visible').evaluate(el=>Math.min(...Array.from(el.querySelectorAll('text')).filter(t=>t.getBoundingClientRect().width>0).map(t=>parseFloat(getComputedStyle(t).fontSize)*Math.abs(t.getScreenCTM()!.a))))
   expect(font).toBeGreaterThanOrEqual(12)
   await page.goto('./#/payment-system')
   const read=await page.locator('.prose-section p').first().evaluate(e=>({font:parseFloat(getComputedStyle(e).fontSize),height:parseFloat(getComputedStyle(e).lineHeight),width:e.getBoundingClientRect().width}))
   expect(read.font).toBeGreaterThanOrEqual(16)
   expect(read.height/read.font).toBeGreaterThanOrEqual(1.6)
   if(width===1440){
    expect(read.width).toBeLessThan(800)
    expect(await page.locator('.experiment-assumptions p').evaluate(e=>e.getBoundingClientRect().width)).toBeLessThan(750)
   }
   const metrics=await page.locator('.experiment-metrics').boundingBox()
   const table=await page.locator('.experiment-table-wrap').boundingBox()
   expect(metrics!.y).toBeLessThan(table!.y)
  }
 }
})
