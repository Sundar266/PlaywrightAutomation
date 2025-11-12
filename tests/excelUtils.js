const ExcelJS = require('exceljs');
const filePath = "C:/Users/Goodday/OneDrive/PW_Data_S1.xlsx";
const sheetName = "Sheet1";
const search_Text = 'Apple';
let workbook;
let coords = {row_num: 0, col_num: 0};

async function setUp() {
    workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
}

async function Readdata() {
    const sheet = await workbook.getWorksheet(sheetName);
    if (!sheet) {
        console.error(`Sheet ${sheetName} not found`);
        return;
    }
    sheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === search_Text) {
                coords.row_num = rowNumber;
                coords.col_num = colNumber;
            }
        });
    });
     console.log(coords);
}

// Define the order of exceution here
(async () => {
    await setUp();
    await Readdata();
})();
