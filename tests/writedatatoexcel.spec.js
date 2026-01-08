import{test} from '@playwright/test'
import excel from 'exceljs'

test('write data to excel', async({page}) => {

    let book= new excel.Workbook()
    await book.xlsx.readFile('C:/Users/User/OneDrive/Desktop/PWbatch999/testdata/exceldata.xlsx')
    //let sheet= book.getWorksheet('Sheet1') //write to the existing work sheet
let sheet = book.addWorksheet('newsheet') //add new worksheet to the excel & write to it()
sheet.getRow(5).getCell(5).value='playwright'
await book.xlsx.writeFile('C:/Users/User/OneDrive/Desktop/PWbatch999/testdata/exceldata.xlsx')



});