import {test} from '@playwright/test'


test('waits', async({page}) => {

    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')

    await page.waitForURL('https://demoapps.qspiders.com/ui/download?sublist=0', {timeout:20000})

    await page.waitForSelector('#downloadButton' ,{timeout:2000})

    await page.waitForLoadState('networkidle')

    await page.waitForEvent('')

    await page.waitForTimeout(2000)// hard wait 
   
    await page.getByRole('button',{name: 'Download'}).waitFor({state:'attached'})
    
    
});