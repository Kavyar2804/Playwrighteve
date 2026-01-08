import{test} from '@playwright/test'

test('Register the user',async({page})=>{

    await page.goto('https://demo.nopcommerce.com/')
    

    await page.locator('//input[@id="name"]').fill('abc')
    // await page.locator('//input[@type="email"]').fill('abc@gmail.com')
    // await page.locator('//input[@id="password"]').fill('abc@123')
    // await page.locator("//button[text()='Register']").click()
    // await page.pause()

    //built in locators

//     //getByPlaceholder textfields
//     await page.getByPlaceholder('Enter your name').fill('abc')
    
//    //getbylabel forms or textfeilds
//    await page.getByLabel('Email Id').fill('123')

//    //getbytext 
//    await page.getByText('Without placeholder').click()


   //getbytitle

//    await page.getByTitle('Show products in category Electronics').nth(1).click()

   //getbyalttext images

   //await page.getByAltText('Picture for category Electronics').click()

   //getbyrole

   //await page.getByRole('button',{name:'Register'}).click()

   await page.getByRole('button',{name:'Search'}).click()

   await page.getByRole('textbox')

   await page.goto('https://www.saucedemo.com/')
   await page.getByTestId('username').fill('adc123')
   





})



test('notication',{tag:['@smoke', '@reg']} ,async({browser}) => {

    const context = await browser.newContext(
        {permissions:[]}
    )
    const page = await context.newPage()
    await page.goto('https://demoapps.qspiders.com/ui/browserNot?sublist=0')
    await page.getByRole('button', {name:'Notification'}).click()

    //page.evaluate is a method, which runs javascript code inside the browser


    //verifying the permission

   let result= await page.evaluate(()=>Notification.permission)
   console.log(result);

   expect(result).toBe('granted')
   



    await page.pause()

});