import {test,expect} from '@playwright/test'
test('navigates, switches locale, remembers progress and reloads a deep link',async({page})=>{
 await page.goto('./')
 await expect(page.getByRole('heading',{level:1})).toContainText('System Design Handbook')
 await page.getByRole('link',{name:/Design Framework/}).click()
 await expect(page.getByRole('heading',{level:1})).toHaveText('Design Framework')
 await page.getByRole('button',{name:'Mark as completed'}).click()
 await page.getByLabel('Language',{exact:true}).selectOption('lv')
 await expect(page.locator('html')).toHaveAttribute('lang','lv')
 await expect(page.getByRole('button',{name:'Noņemt atzīmi'})).toBeVisible()
 await page.reload()
 await expect(page.getByRole('button',{name:'Noņemt atzīmi'})).toBeVisible()
 await expect(page.locator('html')).toHaveAttribute('lang','lv')
 await page.getByLabel('Valoda',{exact:true}).selectOption('ru')
 await expect(page.getByRole('heading',{name:'Проверь себя'})).toBeVisible()
})
test('changes cache load, triggers stampede and coalesces',async({page})=>{
 await page.goto('./#/cache')
 await page.getByRole('button',{name:/Traffic model/}).click()
 await expect(page.getByTestId('db-queries')).toContainText('1,000')
 await page.getByLabel('Expire a hot key',{exact:true}).check()
 await expect(page.getByTestId('db-queries')).toContainText('4,000')
 await page.getByLabel('Coalesce concurrent refills',{exact:true}).check()
 await expect(page.getByTestId('db-queries')).toContainText('1,001')
 await page.getByLabel('Enable cache',{exact:true}).uncheck()
 await expect(page.getByTestId('db-queries')).toContainText('10,000')
})
test('shows replication only at the fourth architecture stage',async({page})=>{
 await page.goto('./#/shortener')
 await expect(page.getByTestId('replica-load')).toHaveCount(0)
 await page.getByRole('button',{name:'Read replica'}).click()
 await expect(page.getByTestId('replica-load')).toContainText('108 / 1,000')
 await expect(page.getByTestId('primary-load')).toContainText('120 / 1,000')
})
test('capacity estimates update and mobile layout fits viewport',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 const errors:string[]=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.goto('./#/capacity')
 await expect(page.getByTestId('average')).toContainText('11.57')
 await page.getByRole('slider',{name:'Daily active users (DAU)'}).focus()
 await page.keyboard.press('End')
 await expect(page.getByTestId('average')).toContainText('115.74')
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
 expect(errors).toEqual([])
})

test('cache miss, hit, stampede and keyboard focus',async({page})=>{
 await page.goto('./#/cache')
 const step=page.getByTestId('step')
 await expect(page.getByTestId('cache-value')).toContainText('—')
 await step.focus()
 for(let i=0;i<7;i++)await page.keyboard.press('Enter')
 await expect(page.getByTestId('trace-progress')).toHaveText('7 / 7')
 await expect(page.getByTestId('cache-value')).toContainText('a7 → /docs')
 await expect(step).toBeFocused()
 await page.locator('.stages button').nth(1).click()
 for(let i=0;i<4;i++)await step.click()
 await expect(page.getByTestId('trace-progress')).toHaveText('4 / 4')
 await expect(page.getByRole('img')).toContainText('0 × SELECT')
 await page.locator('.stages button').nth(2).click()
 await page.getByLabel('Expire a hot key',{exact:true}).check()
 await expect(page.getByTestId('burst-queries')).toHaveText('500')
 await page.getByLabel('Coalesce concurrent refills',{exact:true}).check()
 await expect(page.getByTestId('burst-queries')).toHaveText('1')
 await expect(page.getByTestId('burst-waiting')).toHaveText('499')
 await page.locator('.stages button').nth(0).click()
 await page.getByTestId('send').click()
 const answer=page.locator('.quiz-options button').first()
 await answer.focus()
 await page.waitForTimeout(1100)
 await expect(answer).toBeFocused()
 await page.keyboard.press('Enter')
 await expect(answer).toBeFocused()
})
test('capture desktop and mobile layouts; check each locale and theme',async({page})=>{
 const errors:string[]=[]
 page.on('pageerror',e=>errors.push(e.message))
 for(const width of [320,390,768,1024,1440]){
  await page.setViewportSize({width,height:width<600?844:900})
  for(const lang of ['en','ru','lv']){
   await page.goto('./#/cache')
   await page.locator('#locale').selectOption(lang)
   for(const theme of ['light','dark']){
    if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-button').click()
    for(const stage of [0,1,2,3]){
     await page.locator('.stages button').nth(stage).click()
     expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
     if(stage<3){
      const size=await page.locator('.board svg').evaluate(e=>{
       const svg=e as SVGSVGElement
       return Math.min(...Array.from(svg.querySelectorAll('text')).map(t=>parseFloat(getComputedStyle(t).fontSize)*svg.clientWidth/svg.viewBox.baseVal.width))
      })
      expect(size).toBeGreaterThanOrEqual(10)
     }
    }
   }
  }
 }
 expect(errors).toEqual([])
 await page.setViewportSize({width:1440,height:900});await page.goto('./#/cache');await page.locator('#locale').selectOption('en')
 if(await page.locator('html').getAttribute('data-theme')!=='light')await page.locator('.theme-button').click()
 await page.screenshot({path:'test-results/cache-desktop.png',fullPage:true})
 await page.setViewportSize({width:390,height:844});await page.locator('#locale').selectOption('lv')
 await page.screenshot({path:'test-results/cache-mobile.png',fullPage:true})
 await page.setViewportSize({width:1440,height:900});await page.locator('#locale').selectOption('ru');await page.locator('.theme-button').click()
 await page.locator('.stages button').nth(2).click()
 await page.locator('.burst-controls input').first().check()
 await page.locator('.burst-controls input').nth(1).check()
 await page.screenshot({path:'test-results/cache-stampede-dark.png',fullPage:true})
})
