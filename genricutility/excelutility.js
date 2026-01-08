import excel from 'exceljs'

export async function readdatafromexcel(excelpath, sheetname,rownum,cellnum) {

    let book = new excel.Workbook()
    await book.xlsx.readFile(excelpath)
        let sheet = await book.getWorksheet(sheetname)
       let data= await sheet.getRow(rownum).getCell(cellnum).toString()
       return data
      
    
}