import{test} from '@playwright/test'

test('First script',async({browser})=>{     
//Fixtures are setup helpers provided by Playwright to avoid repeating code.
// Fixtures in Playwright are predefined helpers like page and browser that are automatically created before a test 
// and cleaned after the test.”
const context = await browser.newContext() //creating one empty browser context without any histroy or cookies like incagnito browser
let page = await context.newPage()
await page.setViewportSize({width:1000, height:700})
 await page.goto('https://www.amazon.in')
 let title= await page.title() //returns the title of the page
 console.log(title);
 let url= await page.url() //returns the url of the page
 console.log(url);
 let size= await page.viewportSize()
 console.log(size);
 await page.goBack() //go back to the page in history
 await page.goForward() //go forward to the page in history
 await page.reload() //refresh
 await page.screenshot({path:'./screenshot/screen2.png',fullPage:true})
 let page2 = await context.newPage()
 await page2.goto('https://www.flipkart.com')
 let title2 = await page2.title()
 console.log(title2);
 let url2 = await page2.url()
 console.log(url2);

 let context1= await context.pages()
 console.log(context1.length);
 
 await page2.close()

 let context2= await context.pages()
 console.log(context2.length);
 
 await page.pause()






}) 



// test('open google', async ({ page }) => {

    // here we did NOT create the browser, we did NOT open the page but Playwright did it

//   await page.goto('https://google.com');
// });


























