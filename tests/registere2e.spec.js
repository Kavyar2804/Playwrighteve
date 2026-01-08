import{test, expect} from '@playwright/test'
import { Registerpage } from '../pageobjects/registerpage';
import tdata from '../testdata/registerdata.json'
import { readdatafromexcel } from '../genricutility/excelutility';


test('register a user', async({page}) => 
{
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
   await expect(page).toHaveTitle('DemoApps | Qspiders | Text Box')
    let rpage = new Registerpage(page)
  let excelpath = 'C:/Users/User/OneDrive/Desktop/PWbatch999/testdata/exceldata.xlsx'
 let name= await readdatafromexcel(excelpath, 'Sheet1',1 ,1)
 let email = await readdatafromexcel(excelpath, 'Sheet1',2 ,1)
 let pwd= await readdatafromexcel(excelpath, 'Sheet1',3 ,1)
   console.log(name, email , pwd);
    await rpage.registeraction(name, email,pwd)
    //await rpage.registeraction(tdata.name,tdata.email,tdata.pwd)
  await expect(rpage.sucessmsg).toHaveText('Registered successfully')


});