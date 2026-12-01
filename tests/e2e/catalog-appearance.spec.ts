import {test,expect} from '@playwright/test'

test('catalog has breathing room, an aligned header and no unlabeled progress bar',async({page})=>{
 for(const width of [320,390,768,1024,1440,1920]){
  await page.setViewportSize({width,height:900})
  await page.goto('./')
  const h1=await page.getByRole('heading',{level:1}).boundingBox()
  const header=await page.locator('.topbar').boundingBox()
  const brand=await page.locator('.brand').boundingBox()
  expect(h1!.y-(header!.y+header!.height)).toBeGreaterThanOrEqual(width<=900?28:40)
  expect(Math.abs(h1!.x-brand!.x)).toBeLessThanOrEqual(1)
  await expect(page.locator('.catalog-tools progress')).toHaveCount(0)
  await expect(page.locator('.contents-meta')).toContainText('0 / 28')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
 }
})

test('theme colors cover the whole app even against a different host background',async({page})=>{
 await page.emulateMedia({colorScheme:'dark'})
 await page.goto('./')
 for(const theme of ['light','dark']){
  if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('.theme-button').click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme',theme)
  const expected=theme==='light'?'rgb(255, 253, 249)':'rgb(22, 30, 45)'
  const ink=theme==='light'?'rgb(23, 36, 58)':'rgb(238, 243, 255)'
  const colors=await page.evaluate(()=>({root:getComputedStyle(document.documentElement).backgroundColor,body:getComputedStyle(document.body).backgroundColor,app:getComputedStyle(document.querySelector('#app')!).backgroundColor,heading:getComputedStyle(document.querySelector('h1')!).color,scheme:getComputedStyle(document.documentElement).colorScheme}))
  expect(colors).toEqual({root:expected,body:expected,app:expected,heading:ink,scheme:theme})
  await page.addStyleTag({content:'html { background-color: #0e0e0e !important; }'})
  for(const width of [1440,390]){
   await page.setViewportSize({width,height:900})
   await page.screenshot({path:'test-results/catalog-'+theme+'-'+width+'.png'})
  }
  await page.goto('./#/cache')
  await expect(page.getByRole('heading',{level:1})).toHaveText('Caching: Cache-aside')
  expect(await page.locator('#app').evaluate(el=>getComputedStyle(el).backgroundColor)).toBe(expected)
  await page.goto('./')
 }
})
