import {test} from '@playwright/test'

test('mouseaction @reg', async({page}) => {
    
    // await page.goto('https://demoapps.qspiders.com/ui/button?sublist=0')
    // await page.getByRole('button',{name:'Yes'}).click() //leftclick

    // //right click
    // await page.goto('https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1')
    // await page.getByRole('button',{name:'Right Click'}).click({button:'right'})

    // //double click
    // await page.goto('https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2')
    // await page.getByRole('button',{name:'Yes'}).dblclick() 
    // // await page.getByRole('button',{name:'Yes'}).click({clickCount:2})

    //disabled 

    // await page.goto('https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4')
    // // await page.locator('#submit').click({force:true})
    // await page.locator('#submit').dispatchEvent('click')


    // //mouse down, up
    // await page.goto('https://demoapps.qspiders.com/ui/clickHold?sublist=0')
    // await page.locator('#circle').hover()
    // await page.mouse.down()
    // await page.waitForTimeout(2000)
    // await page.mouse.up()

    //mouse hover

    // await page.goto('https://demoapps.qspiders.com/ui/mouseHover?sublist=0')
    // await page.locator('[class="w-5 h-5 mt-5 ml-3 cursor-pointer "]').hover()
    // await page.mouse.move(100,200)
    
    // await page.goto('https://demoapps.qspiders.com/ui/scroll/newTabVertical')
    // // await page.mouse.wheel(0,1000)

    // //scroll to particular element

    // await page.locator('[type="checkbox"]').scrollIntoViewIfNeeded()

    //drag & drop
    // await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2')
    // let source= await page.getByText('Mobile Charger')
    // let target= await page.locator("//div[text()='Mobile Accessories']/parent::div")
    // await source.dragTo(target)

    // await page.getByText('Mobile Charger').dragTo(page.locator("//div[text()='Mobile Accessories']/parent::div"))


    // drag & drop with mouse
    // await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2')
    // await page.getByText('Mobile Charger').hover()
    // await page.mouse.down()
    // await page.locator("//div[text()='Mobile Accessories']/parent::div").hover()
    // await page.mouse.up()


    // await page.pause()
    

    await page.goto('https://demoapps.qspiders.com/ui/dragDrop?sublist=0')
    await page.getByText('Drag Me').hover()
    await page.mouse.down()
    await page.mouse.move(100,200)
    await page.mouse.up()
});