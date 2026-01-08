import{test, expect} from '@playwright/test'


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