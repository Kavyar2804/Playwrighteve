import {test} from '@playwright/test'

test('keyboard action', async({page}) => {

    await page.goto('https://demoapps.qspiders.com/ui/keyboard?sublist=0')
   await page.locator('[name="handleInput"]').click()
//    await page.keyboard.type('p')
//    await page.keyboard.type('laywright')
   await page.keyboard.press('Enter')
   await page.keyboard.press('Shift+A')

   await page.goto('https://www.amazon.in')

   for (let index = 0; index < 5; index++) {
    
     await page.keyboard.press('ArrowDown')
   }
 
    
});