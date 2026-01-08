import {test, expect} from '@playwright/test'
import path from 'path';
import fs1 from 'fs'


test('file dowload', async({page}) => {

    let dowloadpath = 'C:/Users/User/OneDrive/Desktop/projects/filedownload'
    let customfilename = 'aaaa.txt'

    let fullpath = path.join(dowloadpath, customfilename)

    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.getByPlaceholder('Enter text here').fill('playwright')

    const dowloadpromise= page.waitForEvent('download')
    await page.getByRole('button', {name:'Download'}).click()
    let downloadfile= await dowloadpromise

    await downloadfile.saveAs(fullpath)

    //ensure folder exists

    if(fs1.existsSync(fullpath))
    {
        console.log( ' file is saved');
        
    }
    else{

        console.log( 'file not saved');
        
    }


   let content = fs1.readFileSync(fullpath, 'utf-8')
   console.log(content);

   expect(content).toContain('playwright')
   







    
});