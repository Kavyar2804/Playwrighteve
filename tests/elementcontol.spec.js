import{test} from '@playwright/test'

test('Element contol', async({page}) => {

    // //button
    // await page.goto('https://demoapps.qspiders.com/ui/button?sublist=0')
    // await page.getByRole('button', {name:'Yes'}).click()

    // //by using text content returing the visible text of single elemnrt
    // let confirmationtext = await page.getByText('You selected "Yes"').textContent()
    // console.log(confirmationtext);

    // //link
    // await page.goto('https://demoapps.qspiders.com/ui/link?sublist=0&scenario=1')
    // await page.getByRole('link',{name:'Women'}).click()
    // 

    //checkbox
    // await page.goto('https://demoapps.qspiders.com/ui/checkbox?sublist=0')
    // await page.locator('#domain_a').check()
    //  //in css # indicates id to locate in xpath use //input[@id="domain_a"]
    //  await page.locator('#domain_a').uncheck()
    // 

    // //radio buttons

    // await page.goto('https://demoapps.qspiders.com/ui/radio?sublist=0')
    // await page.locator('#attended').check()
    // await page.pause()

    // //toggle

    // await page.goto('https://demoapps.qspiders.com/ui/toggle?sublist=0')
    // await page.locator('//input[@id="togg"]/parent::span').click()
    // await page.pause()

    // //dropdown
    // await page.goto('https://demoapps.qspiders.com/ui/dropdown?sublist=0')
    // await page.locator('#country_code').selectOption('+44')
    // await page.locator('#country_code').selectOption({label:'+92'})
    // await page.locator('#country_code').selectOption({index:0})

    // // let alloption= await page.locator('//select[@id="select3"]/child::option').allTextContents()
    // // console.log(alloption);

    // await page.locator('//select[@id="select3"]').click()
    
    //  let alloptionlocators= await page.locator('//select[@id="select3"]/child::option').all()
  

    // for(let option of alloptionlocators)
    // {
    //     let text= await option.textContent()
    //     console.log(text);
        

    //     if(await text.includes('India'))
    //     {
        
    //        await option.click()
    //        break
    //     }
         

    // }

    // await page.goto('https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1')
    // await page.locator('#select-multiple-native').selectOption(['Fjallraven - Foldsac...','Mens Casual Premium ...','Mens Cotton Jacket...'])
    // await page.getByRole('button',{name:'Add'}).click()


    //web table

    await page.goto('https://demoapps.qspiders.com/ui/table?scenario=1')
    await page.waitForTimeout(2000)
  let alltext=  await page.locator('//tbody/tr/th').allTextContents()
  console.log(alltext);
  

    
    
});

