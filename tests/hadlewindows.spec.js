import {test} from '@playwright/test'

test('handle windows', async({browser}) => {
const context= await browser.newContext()
const page= await context.newPage() // page-->first tab, main tab or parent
await page.goto('https://demoapps.qspiders.com/ui/browser?sublist=0')
const pagepromise= context.waitForEvent('page')  ///here is is waitting  for an event called opening a new tab & also catching the newtab
await page.getByRole('button', {name:'view more'}).first().click() //action is trigring the event
const newpage = await pagepromise // newpage--> chip window
await newpage.getByRole('button', {name:'Add to Cart'}).click()


const allpages= await context.pages()
console.log(allpages.length); //2

let parent = await allpages[0].title()
console.log(parent);
let child = await allpages[1].title()
console.log(child);

await allpages[0].bringToFront()

await allpages[1].close()

const allpages1= await context.pages()
console.log(allpages1.length); //1





});