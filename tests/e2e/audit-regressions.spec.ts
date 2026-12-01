import {test,expect} from '@playwright/test'
import {caseLessons} from '../../src/content'

test('case headings and payment columns change with the selected language',async({page})=>{
 await page.goto('./#/payment-system')
 const expected={
  ru:['1 · Функциональные требования','7 · Узкие места и масштабирование','Списание Δ','Зачисление Δ'],
  lv:['1 · Funkcionālās prasības','7 · Ierobežojumi un mērogošana','Debets Δ','Kredīts Δ']
 }
 for(const lang of ['ru','lv'] as const){
  await page.locator('#locale').selectOption(lang)
  for(const id of caseLessons){
   await page.goto('./#/'+id)
   await expect(page.locator('.prose-section h3').first()).toHaveText(expected[lang][0])
   await expect(page.locator('.prose-section h3').last()).toHaveText(expected[lang][1])
  }
  await expect(page.locator('.experiment-table th').nth(2)).toHaveText(expected[lang][2])
  await expect(page.locator('.experiment-table th').nth(3)).toHaveText(expected[lang][3])
 }
})

test('capacity traffic results are visible with their controls at 1250x712',async({page})=>{
 await page.setViewportSize({width:1250,height:712})
 await page.goto('./#/capacity')
 await expect(page.getByTestId('average')).toBeInViewport({ratio:1})
 await expect(page.getByTestId('capacity-peak')).toBeInViewport({ratio:1})
 const dau=page.getByRole('slider',{name:'Daily active users (DAU)'})
 await expect(dau).toBeInViewport({ratio:1})
 await dau.fill('200000')
 await expect(page.getByTestId('average')).toContainText('23.15')
 await expect(page.getByTestId('capacity-peak')).toContainText('231.48')
 await page.screenshot({path:'test-results/capacity-1250.png'})
})

test('capacity controls and their results stay grouped on mobile',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('./#/capacity')
 const blocks=page.locator('.capacity-block')
 await expect(blocks).toHaveCount(3)
 for(const [i,id] of ['average','capacity-storage','capacity-downtime'].entries()){
  const block=blocks.nth(i)
  await expect(block.getByTestId(id)).toBeVisible()
  expect(await block.locator('.capacity-controls').count()).toBe(1)
 }
 await page.getByRole('slider',{name:'Daily active users (DAU)'}).fill('200000')
 await expect(page.getByTestId('average')).toContainText('23.15')
 await page.getByTestId('average').scrollIntoViewIfNeeded()
 await page.screenshot({path:'test-results/capacity-mobile.png'})
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
})

test('payment ledger keeps words intact and scrolls inside the lab on narrow screens',async({page})=>{
 test.setTimeout(60000)
 await page.goto('./#/payment-system')
 const wrap=page.locator('.experiment-table-wrap')
 const balance=page.getByRole('slider').first()
 for(const width of [320,390,768,1440]){
  await page.setViewportSize({width,height:844})
  for(const lang of ['en','ru','lv']){
   await page.locator('#locale').selectOption(lang)
   for(const theme of ['light','dark']){
    if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-button').click()
    for(const amount of ['100','20']){
     await balance.fill(amount)
     const layout=await wrap.evaluate(el=>{
      const table=el.querySelector('table')!
      const brokenWords:string[]=[]
      for(const cell of table.querySelectorAll('th,td')){
       const walker=document.createTreeWalker(cell,NodeFilter.SHOW_TEXT)
       while(walker.nextNode()){
        const node=walker.currentNode
        for(const match of (node.textContent??'').matchAll(/\S+/gu)){
         const range=document.createRange()
         range.setStart(node,match.index!)
         range.setEnd(node,match.index!+match[0].length)
         if(new Set(Array.from(range.getClientRects(),r=>Math.round(r.top))).size>1)brokenWords.push(match[0])
        }
       }
      }
      el.scrollLeft=el.scrollWidth
      const edge=table.querySelector('thead th:last-child')!.getBoundingClientRect()
      const box=el.getBoundingClientRect()
      const result={
       brokenWords,
       documentWidth:document.documentElement.scrollWidth,
       internalScroll:el.scrollLeft,
       lastColumnReachable:edge.right<=box.right+1&&edge.left>=box.left-1,
       fontSize:parseFloat(getComputedStyle(table.querySelector('th')!).fontSize)
      }
      el.scrollLeft=0
      return result
     })
     expect(layout.brokenWords).toEqual([])
     expect(layout.documentWidth).toBeLessThanOrEqual(width)
     expect(layout.lastColumnReachable).toBe(true)
     expect(layout.fontSize).toBeGreaterThanOrEqual(13)
     if(width<=390)expect(layout.internalScroll).toBeGreaterThan(0)
     if(width===1440)expect(layout.internalScroll).toBe(0)
    }
   }
  }
 }
 await page.setViewportSize({width:390,height:844})
 await page.locator('#locale').selectOption('lv')
 if(await page.locator('html').getAttribute('data-theme')!=='light')await page.locator('.theme-button').click()
 await page.locator('.experiment-header button').click()
 await wrap.screenshot({path:'test-results/payment-mobile-lv.png'})
 await wrap.evaluate(el=>{el.scrollLeft=el.scrollWidth})
 await wrap.screenshot({path:'test-results/payment-mobile-lv-end.png'})
})
