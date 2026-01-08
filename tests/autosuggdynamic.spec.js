import{test} from '@playwright/test'

test('dynamic sugg dropdown', async({page}) => {

    await page.goto('https://www.amazon.in')
    await page.getByRole('searchbox',{name:'Search Amazon.in'}).fill('mobile')
    await page.locator('//div[@class="left-pane-results-container"]/div').last().waitFor() //waitFor({state:'visible'})
    let allelem= await page.locator('//div[@class="left-pane-results-container"]/div').all()

    console.log(allelem);
    
    for(let ele of allelem)
    {
        let text = await ele.textContent()
        console.log(text);
        
            if(text.includes('10000 5g phone'))
    
            {

                await ele.click()
                break
            }


    }
    await page.pause()
    
});