import {test, expect} from '@playwright/test'
import path from 'path';


test('fileupload', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
   // await page.locator('#singleFileInput').setInputFiles('C:/Users/User/OneDrive/Desktop/PWbatch999/xpath.txt')

    console.log(__dirname);

    console.log(path.join(__dirname,'../xpath.txt'))
    await page.locator('#singleFileInput').scrollIntoViewIfNeeded()
    await page.locator('#singleFileInput').setInputFiles(path.join(__dirname,'../xpath.txt'))
    await page.getByRole('button',{name:'Upload Single File'}).click()
    let msg= await page.locator('#singleFileStatus').textContent()
    console.log(msg);
    
    expect(msg).toContain('xpath.txt')

    await page.pause()


});


test('fileupload multiple files', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
   // await page.locator('#singleFileInput').setInputFiles('C:/Users/User/OneDrive/Desktop/PWbatch999/xpath.txt')

    console.log(__dirname);

    console.log(path.join(__dirname,'../xpath.txt'))
    await page.locator('#multipleFilesInput').scrollIntoViewIfNeeded()
    await page.locator('#multipleFilesInput').setInputFiles([path.join(__dirname,'../xpath.txt'), path.join(__dirname, '../newfile.txt')])
    await page.getByRole('button',{name:'Upload Multiple Files'}).click()
    let msg= await page.locator('#multipleFilesStatus').textContent()
    console.log(msg);
    
    expect(msg).toContain('xpath.txt','newfile.txt')
    await page.pause()


});