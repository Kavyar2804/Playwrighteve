import{test} from '@playwright/test'



test('handle iframe', async({page}) => {
 
    await page.goto('https://demoapps.qspiders.com/ui/frames?sublist=0')
    let frame= await page.frameLocator('//iframe[@class="w-full h-96"]')
    await frame.getByLabel('Username:').fill('abc')
    await frame.getByLabel('Password:').fill('abc@123')
    await frame.getByRole('button', {name:'Login'}).click()
    

});

test('nested frame', async({page}) => {

    await page.goto('https://demoapps.qspiders.com/ui/frames/nested?sublist=1')

    let parentframe= await page.locator('//iframe[@class="w-full h-96"]').contentFrame()
    let childframe= await parentframe.locator('iframe').contentFrame()
    // let parentframe= await page.frameLocator('//iframe[@class="w-full h-96"]')
    // let childframe= await parentframe.frameLocator('iframe')
    await childframe.getByLabel('Email:').fill('abc@gmail.com')
    await childframe.getByLabel('Password:',{exact:true}).fill('abc@123')
    await childframe.getByLabel('Confirm Password:').fill('abc@123')
    await childframe.getByRole('button',{name:'Sign Up'}).click()
    
})