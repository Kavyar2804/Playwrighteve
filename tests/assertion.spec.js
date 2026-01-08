import{test,expect} from '@playwright/test'


test('assertion', async({page}) => {

    await page.goto('/ui?scenario=1')
    // await expect(page).toHaveTitle('DemoApps | Qspiders ')
    //     //actual titlte vs expected title 

        await expect.soft(page,'should match url').toHaveURL('https://demoapps.qspiders.com')

    //     await expect(page.locator('//input[@type="email"]')).toBeEditable()
    //     await expect(page.locator('//input[@type="email"]')).toBeEmpty()

        await page.locator('//input[@id="password"]').fill('abc@123')
        await expect(page.locator('//input[@id="password"]')).toHaveValue('abc@123')
        
    // await expect(page.locator('[for="password"]')).toContainText('Password')
    //  await expect(page.locator('[for="password"]')).toContainClass('block mb-2 text-sm font-medium text-gray-900 ')
    //      //checkbox
    // await page.goto('https://demoapps.qspiders.com/ui/checkbox?sublist=0')
    // await page.locator('#domain_a').check()
    // await expect(page.locator('#domain_a')).toBeChecked()
    // await expect(page.locator('#domain_a')).toHaveAttribute('type', 'checkbox')
    
    // await page.goto('https://demoapps.qspiders.com/ui/table?scenario=1')

    // await expect(page.locator('//tbody//tr//th')).toHaveCount(4)
    // await  expect(page.locator('//tbody//tr//th')).toContainText(['Levis Shirt', 'SAMSUNG Galaxy'])
    //     await  expect(page.locator('//tbody//tr//th')).toHaveText( ["Levis Shirt","SAMSUNG Galaxy","APPLEIPhone","HP Envy"])


await page.goto('https://demoapps.qspiders.com/ui/button?sublist=0')
await page.getByRole('button',{name:'Yes'}).click()

await expect(page.getByRole('button',{name:'Yes'}),'should have css attribute').toHaveCSS('background-color', 'rgb(134, 239, 172)')

//tohaveis to verify the id attribute of  an elemnt

let arr = ["Levis Shirt","SAMSUNG Galaxy","APPLEIPhone","HP Envy"]

expect(arr,'shoulnt not contain').not.toContain('Levis Shirt')
expect(arr).toHaveLength(4)
expect(arr).toContainEqual('Levis Shirt')



});


